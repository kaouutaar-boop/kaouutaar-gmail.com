import { GoogleGenAI } from "@google/genai";
import { SYSTEM_ROLE, OUTPUT_INSTRUCTION, ANALYSIS_MODULES } from "../constants";
import { Language } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeScreenshot = async (
  base64Image: string,
  mimeType: string,
  context: string,
  selectedModuleIds: string[],
  language: Language
): Promise<string> => {
  const ai = getClient();
  
  // Clean base64 string if it contains metadata header
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

  // Build dynamic prompt based on selection
  let prompt = `${SYSTEM_ROLE}\n\nSTRUCTURE DE L'ANALYSE (Traite uniquement les points suivants) :\n\n`;
  
  // Verify at least one module is selected, otherwise fallback to all
  const modulesToUse = selectedModuleIds.length > 0 
    ? selectedModuleIds 
    : ANALYSIS_MODULES.map(m => m.id);

  modulesToUse.forEach((id) => {
    const module = ANALYSIS_MODULES.find(m => m.id === id);
    if (module) {
      prompt += `- ${module.prompt}\n\n`;
    }
  });

  // Determine output language instruction
  let langInstruction = "Rédige le rapport en Français.";
  if (language === 'en') langInstruction = "Write the report in English.";
  if (language === 'ar') langInstruction = "Write the report in Arabic (العربية).";

  prompt += `${OUTPUT_INSTRUCTION}\n\nIMPORTANT: ${langInstruction}\n\nContexte supplémentaire fourni par l'utilisateur: ${context || "Aucun contexte supplémentaire."}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    return response.text || "Erreur: Aucune réponse générée.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Une erreur est survenue lors de l'analyse de l'image.");
  }
};