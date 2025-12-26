
import { GoogleGenAI } from "@google/genai";
import { GenerationParams } from "../types";

export const generateVideoContent = async (
  params: GenerationParams,
  onStatusUpdate: (status: string) => void
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const fullPrompt = `${params.description}. Style: ${params.style}`;
  
  try {
    onStatusUpdate("Initializing neural engine...");
    
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: fullPrompt,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: params.aspectRatio
      }
    });

    onStatusUpdate("Synthesizing cinematic frames...");

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000)); // Polling every 8 seconds
      operation = await ai.operations.getVideosOperation({ operation: operation });
      
      // Update with some variability or progress based on logic if available, 
      // but here we just cycle through reassuring messages in the UI component.
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
      throw new Error("Failed to retrieve video link from operation.");
    }

    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Video generation failed:", error);
    throw error;
  }
};
