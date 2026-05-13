import { GoogleGenAI, Type } from "@google/genai";
import { GachaResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateTravelGacha(budget: number): Promise<GachaResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `請為預算 ${budget} 台幣產生一個隨機旅遊轉蛋結果。
    目的地應該是一個城市或具體的有趣景點（可以是台灣境內或預算允許的鄰近國際地點）。
    包含一個「必吃美食」和一個「必做活動」。
    提供一段簡短且令人興奮的描述。
    所有內容請使用繁體中文。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          food: { type: Type.STRING },
          activity: { type: Type.STRING },
          description: { type: Type.STRING },
          imageUrl: { type: Type.STRING, description: "A high quality Unsplash URL related to the destination" },
        },
        required: ["destination", "food", "activity", "description", "imageUrl"],
      },
    },
  });

  const result = JSON.parse(response.text);
  
  return {
    id: Math.random().toString(36).substring(7),
    ...result,
    budget,
    unlockedAt: Date.now(),
    isCompleted: false,
    userId: "anonymous", // Will be updated with real UID
  };
}
