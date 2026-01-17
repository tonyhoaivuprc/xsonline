
import { GoogleGenAI } from "@google/genai";
import { Region } from "../types";

export const getLotteryAnalysis = async (region: Region, results: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Phân tích kết quả xổ số ${region} dựa trên dữ liệu sau: ${results}. Hãy đưa ra nhận xét về các đầu số xuất hiện nhiều, các bộ số 'gan' (lâu chưa về) và dự đoán vui 3 cặp số cho ngày mai. Phản hồi bằng tiếng Việt, ngắn gọn, súc tích, định dạng Markdown.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500
      }
    });
    return response.text || "Không thể lấy phân tích lúc này.";
  } catch (error) {
    console.error("AI Analysis error:", error);
    return "Hệ thống AI đang bận, vui lòng thử lại sau.";
  }
};
