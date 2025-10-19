
import { GoogleGenAI, Modality } from "@google/genai";

// Helper to convert a File object to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // Remove the data URI prefix (e.g., "data:image/jpeg;base64,")
            resolve(result.split(',')[1]);
        };
        reader.onerror = error => reject(error);
    });
};

export const editImage = async (prompt: string, image: File): Promise<string | null> => {
    // Ensure API key is available
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API key is not configured. Please set the API_KEY environment variable.");
    }
    
    const ai = new GoogleGenAI({ apiKey });
    const base64Data = await fileToBase64(image);

    const imagePart = {
        inlineData: {
            data: base64Data,
            mimeType: image.type,
        },
    };

    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image', // 'nano banana' model
        contents: {
            parts: [imagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    // Find and return the image data from the response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    
    // Return null if no image part is found in the response
    return null;
};
