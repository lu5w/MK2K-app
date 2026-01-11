
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getMotivationalAdvice = async (userData: any): Promise<string> => {
  try {
    const ai = getAIClient();
    const prompt = `
      أنت مدرب انضباط شخصي متمكن. بناءً على بيانات المستخدم التالية في نظام "MK2K":
      - أيام الالتزام الكلية: ${userData.totalDays}
      - السلسلة الحالية (Streak): ${userData.streak}
      - العادات المنجزة لليوم: ${userData.habits}
      
      قدم نصيحة قصيرة ومحفزة جداً باللهجة العربية البيضاء القوية والمشجعة. ركز على أن الاستمرارية هي سر القوة. (لا تزيد عن جملتين).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "استمر يا بطل، MK2K هو طريقك للقمة!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "الانضباط هو الجسر بين الأهداف والإنجازات. استمر في طريقك مع MK2K!";
  }
};
