
const { GoogleGenerativeAI } = require("@google/generative-ai");

require('dotenv').config();

const getGeminiResponse = async (prompt) => {
    if (!process.env.GEMINI_API_KEY) {
        console.warn("Can't get GEMINI_API_KEY");
        return "AI integration unavailable: Missing API Key";
    }

    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text.trim();
    } catch (error) {
        console.error("Error communicating with Gemini API:", error);
        return `Error fetching AI response: ${error.message}`;
    }
};

module.exports = { getGeminiResponse };
