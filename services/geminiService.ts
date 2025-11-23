import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

// NOTE: In a real production app, API calls should go through a backend to hide the Key.
// For this frontend-only demo generation, we assume process.env.API_KEY is available.

const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (history: { role: 'user' | 'model'; text: string }[], message: string) => {
  try {
    if (!apiKey) {
      return "Demo modu: API Anahtarı eksik. Lütfen ortam değişkenlerini kontrol edin.";
    }

    // Format history for Gemini 
    // Note: The SDK handles history via chat sessions nicely, but for a simple stateless-like 
    // request or reconstructing context, we can use generateContent with system instruction.
    // However, for a chat experience, creating a chat session is better.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Üzgünüm, şu anda bir bağlantı sorunu yaşıyorum. Lütfen daha sonra tekrar deneyin.";
  }
};
