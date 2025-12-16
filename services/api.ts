import { GoogleGenAI, Type } from "@google/genai";
import { Article, Category } from '../types';
import { ARTICLES } from './mockData';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const api = {
  getArticles: async (): Promise<Article[]> => {
    // Simulate network latency
    return new Promise((resolve) => {
      setTimeout(() => resolve(ARTICLES), 500);
    });
  },

  getArticleById: async (id: number): Promise<Article | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(ARTICLES.find(a => a.id === id)), 300);
    });
  },

  getArticlesByCategory: async (category: Category): Promise<Article[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(ARTICLES.filter(a => a.category === category)), 400);
    });
  },

  // New Automated Feature: AI-Generated World Briefing
  getDailyBriefing: async (): Promise<string[]> => {
    try {
      // Prompting Gemini for a daily briefing on GENERAL WORLD NEWS
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Actúa como un redactor jefe de un diario internacional. Genera 3 titulares breves, serios e impactantes sobre noticias mundiales actuales (Política, Economía, Conflictos o Ciencia). Responde SOLAMENTE con un array JSON de strings.',
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });

      const text = response.text;
      if (!text) return [];
      return JSON.parse(text);
    } catch (error) {
      console.warn("AI Automation fallback active due to error:", error);
      // Fallback headlines if API key is missing or fails
      return [
        "Mercados bursátiles cierran con alza histórica en Wall Street",
        "Nuevos avances en la fusión nuclear prometen energía limpia",
        "Cumbre de paz inicia negociaciones preliminares"
      ];
    }
  }
};