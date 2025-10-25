
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { PromptStyle } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const getPromptTemplate = (style: PromptStyle, subject: string, negativePrompt: string): string => {
    const subjectText = subject || 'the subject in the image';
    const negativeText = negativePrompt ? ` It should strictly avoid or exclude the following elements: ${negativePrompt}.` : '';

    switch (style) {
        case PromptStyle.Technical:
            return `Analyze the provided image. Generate a highly detailed, technical, and model-ready prompt for a photorealistic AI art rendering of "${subjectText}". The prompt must include precise details on camera setup (e.g., specific lens, aperture f/1.8, shutter speed, ISO), complex lighting conditions (e.g., volumetric god rays during golden hour, cinematic three-point studio lighting), material properties and textures (e.g., brushed metal with anisotropic reflections, subsurface scattering on skin), and intricate scene composition details. The final output must be a single, coherent paragraph of text. ${negativeText}`;
        case PromptStyle.Poetic:
            return `From the essence of the provided image, compose an evocative and lyrical scene centered on "${subjectText}". Use expressive metaphors, sensory language, and descriptive imagery to paint a vivid picture with words. The tone should be dreamy and metaphorical. The final output must be a single, coherent paragraph of text. ${negativeText}`;
        case PromptStyle.Artistic:
            return `Interpret the provided image and create a creative, artistic prompt for an AI art generator focused on "${subjectText}". The prompt must specify a unique visual style, mood, color palette, artistic era, and reference artists or mediums (e.g., "in the style of Hayao Miyazaki, with a Ghibli-esque color palette", "a surrealist oil painting in the style of Salvador Dalí"). The final output must be a single, coherent paragraph of text. ${negativeText}`;
        case PromptStyle.JSON:
             // For JSON, we instruct the model on the format. The model itself will generate the JSON content.
            return `Based on the provided image, generate a JSON object that describes the scene. The subject is "${subjectText}". Fill in the values for mood, style, camera, composition, positive_prompt and negative_prompt. The negative_prompt should be "${negativePrompt || 'none'}".`;
        default:
            return `Describe this image in detail, focusing on "${subjectText}". ${negativeText}`;
    }
};


export const generatePromptFromImage = async (
  file: File,
  style: PromptStyle,
  subject: string,
  negativePrompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = await fileToGenerativePart(file);
  const textPrompt = getPromptTemplate(style, subject, negativePrompt);
  
  if (style === PromptStyle.JSON) {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, { text: textPrompt }] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    subject: { type: Type.STRING },
                    mood: { type: Type.STRING },
                    style: { type: Type.STRING },
                    camera: { type: Type.STRING },
                    composition: { type: Type.STRING },
                    positive_prompt: { type: Type.STRING },
                    negative_prompt: { type: Type.STRING }
                },
                required: ["subject", "mood", "style", "camera", "composition", "positive_prompt", "negative_prompt"]
            }
        }
    });
    return response.text;
  } else {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, { text: textPrompt }] },
    });
    return response.text;
  }
};
