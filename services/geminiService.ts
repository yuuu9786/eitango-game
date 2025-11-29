import { GoogleGenAI, Type } from "@google/genai";
import { VocabPair } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchVocabulary = async (topic: string, count: number): Promise<VocabPair[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate ${count} distinct English-Japanese vocabulary pairs related to the topic: "${topic}". 
      Ensure the translations are natural and commonly used.
      The English word should be a single word or a short common phrase.
      The Japanese word should be the direct Hiragana/Katakana/Kanji equivalent.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              english: { type: Type.STRING },
              japanese: { type: Type.STRING }
            },
            required: ["english", "japanese"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No data returned from Gemini.");
    }

    const data = JSON.parse(text) as VocabPair[];
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};