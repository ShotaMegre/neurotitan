import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  // API Key must be provided via environment variable in the runtime
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateArchitectStrategy = async (
  problem: string,
  ladderSteps: string[]
): Promise<string> => {
  try {
    const ai = getAIClient();
    const prompt = `
      You are 'The Architect', a highly advanced strategic AI module for the NeuroTitan brain training protocol.
      
      The user is performing a "What If" ladder logic exercise to break linear thinking.
      
      Problem/Goal: "${problem}"
      
      Ladder Steps (What Ifs):
      ${ladderSteps.map((step, i) => `${i + 1}. ${step}`).join('\n')}
      
      Task: Synthesize these inputs into a high-impact "Strategy Card" manifesto. 
      - Style: Cyberpunk, direct, visionary, authoritative.
      - Structure: A 3-point actionable directives list followed by a philosophical closing statement about altering their reality.
      - Keep it under 150 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Error generating strategy. Neural link unstable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Neural link offline. Unable to compute strategy card.";
  }
};

export const generateTyperPrompt = async (): Promise<string> => {
  try {
    const ai = getAIClient();
    const prompt = "Generate a single, complex, philosophical sentence about cognitive enhancement, perception of time, or future technology. Max 20 words. No markdown.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text?.trim() || "The mind is not a vessel to be filled, but a fire to be kindled.";
  } catch (error) {
    return "The mind is not a vessel to be filled, but a fire to be kindled.";
  }
};
