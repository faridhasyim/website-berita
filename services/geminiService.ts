
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async summarizeNews(title: string, content: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Ringkaslah berita berikut ini dalam 2-3 kalimat singkat dan padat untuk warga Kabupaten Batang. 
        Judul: ${title}
        Konten: ${content}`,
      });
      return response.text || "Gagal menghasilkan ringkasan.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Layanan AI sedang sibuk. Silakan coba lagi nanti.";
    }
  }

  async askBatangAI(question: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Anda adalah asisten AI resmi Pemerintah Kabupaten Batang yang ramah. Jawablah pertanyaan berikut mengenai Kabupaten Batang: ${question}. Jika tidak tahu, arahkan ke website batangkab.go.id.`,
        config: {
          systemInstruction: "Anda adalah pakar informasi mengenai Kabupaten Batang, Jawa Tengah. Gunakan bahasa Indonesia yang sopan dan informatif."
        }
      });
      return response.text || "Maaf, saya tidak dapat menjawab saat ini.";
    } catch (error) {
      return "Terjadi kesalahan saat menghubungi asisten AI.";
    }
  }
}

export const geminiService = new GeminiService();
