
import { GoogleGenAI, Type } from "@google/genai";
import { FormData, TrainingAdvice } from "../types";

export const generateTrainingPlan = async (userData: FormData): Promise<TrainingAdvice> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Based on the following user data, provide a brief personalized fitness recommendation for M Fitness Gym.
  Name: ${userData.fullName}
  Gender: ${userData.gender}
  Height: ${userData.height}cm
  Weight: ${userData.weight}kg
  
  The gym offers: MMA, Boxing, Bodybuilding, and Cardio.
  Focus on identifying which program might suit them best and 3 specific tips.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "A short motivational summary of the recommendation."
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Exactly 3 specific training tips or program suggestions."
          }
        },
        required: ["summary", "recommendations"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim()) as TrainingAdvice;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return {
      summary: "Welcome to M Fitness! We recommend starting with a balanced approach of Strength and Cardio to build a solid foundation.",
      recommendations: [
        "Start with 2 sessions of Cardio per week",
        "Join our beginner Boxing class",
        "Focus on core stability exercises"
      ]
    };
  }
};
