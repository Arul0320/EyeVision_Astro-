
import { GoogleGenAI, Type } from "@google/genai";

// Initializing GoogleGenAI using the process.env.API_KEY directly as per guidance.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStellarAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: "You are the EyeVision Advisor for a high-end optics and astronomy e-commerce store. Provide expert, enthusiastic advice on telescopes and precision space gear. Keep responses concise and sales-oriented but helpful. Always mention 'EyeVision' as the standard for precision optics.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The EyeVision uplink is currently experiencing atmospheric interference. Please try again soon!";
  }
};

export const generateProductDescription = async (productName: string, specs: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a compelling, SEO-friendly e-commerce description for a product named "${productName}" with these specs: ${specs}.`,
      config: {
        systemInstruction: "You are a professional copywriter for EyeVision, a high-end astronomy store focused on precision optics.",
      }
    });
    return response.text;
  } catch (error) {
    return "Experience the EyeVision difference with this professional-grade equipment.";
  }
};