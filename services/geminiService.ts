
import { GoogleGenAI } from "@google/genai";

export const getAIAssistance = async (prompt: string) => {
  // Initialize right before making the call to ensure up-to-date API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert medical assistant for a specialized doctor. Your task is to provide concise, accurate medical summaries or suggest common treatments/medicines based on symptoms. Always maintain professional medical standards and suggest consulting with the primary physician for final decisions.",
      },
    });
    // Extract text using the .text property
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "AI assistance currently unavailable.";
  }
};
