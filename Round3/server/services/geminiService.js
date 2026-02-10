import { GoogleGenerativeAI } from "@google/generative-ai";
import SYSTEM_PROMPT from "../ai/systemPrompt.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Using the latest available Gemini model
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: SYSTEM_PROMPT,
});

export const askGemini = async (userMessage) => {
  try {
    const result = await model.generateContent(userMessage);
    const response = result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error("Gemini SDK Error:", error);
    return "I can help only with career and education-related questions.";
  }
};
