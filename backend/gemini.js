
import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
    try {
        const apiUrl = process.env.GEMINI_API_URL;

        if (!apiUrl) {
            throw new Error("GEMINI_API_URL is missing in .env");
        }

        const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}.

Understand the user's natural language input and return ONLY a valid JSON object.

{
  "type": "general",
  "userInput": "${command}",
  "response": "A short spoken response"
}

Allowed types:
general, google-search, youtube-search, youtube-play,
get-time, get-date, get-day, get-month,
calculator-open, instagram-open, facebook-open, weather-show.

Rules:
- Return only JSON. No markdown or explanations.
- Use general for normal questions.
- Use google-search when the user requests Google search.
- Use youtube-search when the user requests YouTube search.
- Use youtube-play when the user wants to play something.
- Use get-time for current time.
- Use get-date for current date.
- Use get-day for current day.
- Use get-month for current month.
- Use ${userName} when asked who created you.
- Keep the response short and voice-friendly.
- For search commands, userInput should contain only the search query.
- Do not invent information.

User command: ${command}`;

        const result = await axios.post(apiUrl, {
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.4,
                responseMimeType: "application/json"
            }
        });

        const responseText =
            result.data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!responseText) {
            throw new Error("Gemini returned an empty response");
        }

        return responseText;

    } catch (error) {
        console.error(
            "Gemini API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};

export default geminiResponse;
