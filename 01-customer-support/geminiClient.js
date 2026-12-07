import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

// check key is there (dont print it)
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing in .env file");
}

// one client for the whole app, not inside the route
export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
