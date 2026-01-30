import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION, WEAPONS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateTacticalResponse = async (userPrompt: string): Promise<string> => {
  if (!apiKey) {
    return "SYSTEM ERROR: API KEY NOT DETECTED. COMMUNICATIONS OFFLINE.";
  }

  try {
    // Injecting local "curated" context about the app's specific weapon database
    const context = `
    CURRENT ARMORY INVENTORY CONTEXT:
    ${JSON.stringify(WEAPONS.map(w => `${w.name} (${w.type}): ${w.description}`))}
    
    USER QUERY: ${userPrompt}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: context,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "NO INTEL RECEIVED.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "CONNECTION INTERRUPTED. RETRY TRANSMISSION.";
  }
};
