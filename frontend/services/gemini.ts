
import { GoogleGenAI } from "@google/genai";
import { CropType } from "../types";
import { CROP_DISEASES } from "../constants";

// Always use { apiKey: process.env.API_KEY } for initialization
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function detectDisease(cropHint: CropType, base64Image: string): Promise<{
  detectedCrop: string;
  diseaseName: string;
  scientificName: string;
  confidence: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  symptoms: string[];
  environmentalTriggers: string;
  prevention: string;
  culturalControl: string;
  biologicalControl: string;
  recommendedPesticide: string;
}> {
  const ai = getAI();
  
  // Create a combined list of all diseases for the model to reference
  const allDiseasesContext = Object.entries(CROP_DISEASES)
    .map(([crop, diseases]) => `${crop.toUpperCase()}: ${diseases.join(", ")}`)
    .join("\n");
  
  const prompt = `You are an elite plant pathologist. Analyze this image.
  
  TASK:
  1. Identify the crop (Tomato, Pomegranate, Grapes, Chilli, Cotton, Rice, Wheat, or Potato). 
  2. The user has selected "${cropHint}" as a hint, but if the image clearly shows a different crop, IDENTIFY THE ACTUAL CROP and analyze its specific diseases.
  
  REFERENCE DISEASE LISTS:
  ${allDiseasesContext}
  
  Identify the condition. If healthy, state "Healthy".
  
  Provide an extremely detailed response in STRICT JSON format:
  {
    "detectedCrop": "The actual crop identified in the image",
    "diseaseName": "Common Name of the disease",
    "scientificName": "Latin Name",
    "confidence": "95%",
    "severity": "Low|Medium|High",
    "description": "Comprehensive overview of the pathology",
    "symptoms": ["Symptom 1", "Symptom 2", "Symptom 3"],
    "environmentalTriggers": "Climate conditions (temp/humidity) that favor this",
    "prevention": "Immediate chemical/mechanical steps",
    "culturalControl": "Long-term farming practices to avoid recurrence",
    "biologicalControl": "Natural predators or organic solutions",
    "recommendedPesticide": "Specific chemical or product name most effective for this"
  }`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { text: prompt },
          { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] } }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    return JSON.parse(text || "{}");
  } catch (error) {
    console.error("Gemini Detection Error:", error);
    throw error;
  }
}
