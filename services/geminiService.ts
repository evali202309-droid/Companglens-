
import { GoogleGenAI, Type } from "@google/genai";
import { CompanyAnalysis } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const analyzeCompany = async (companyName: string): Promise<CompanyAnalysis> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure your environment.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `请分析公司：${companyName}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          company: { type: Type.STRING },
          thesis: { type: Type.STRING },
          revenue: { type: Type.STRING },
          growth: { type: Type.STRING },
          profit: { type: Type.STRING },
          cost: { type: Type.STRING },
          industry: { type: Type.STRING },
          risk: { type: Type.STRING },
          gap_report: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["company", "thesis", "revenue", "growth", "profit", "cost", "industry", "risk", "gap_report"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to get response from Gemini API.");
  }

  try {
    return JSON.parse(response.text.trim());
  } catch (err) {
    console.error("Failed to parse JSON response:", response.text);
    throw new Error("Invalid format received from AI.");
  }
};
