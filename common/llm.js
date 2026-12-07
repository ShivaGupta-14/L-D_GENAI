import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing in .env file");
}

// reusable langchain model, used in assignment 2 to 6
export function createLLM(temperature = 0.3) {
  return new ChatGoogleGenerativeAI({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: temperature,
    maxRetries: 2,
  });
}

// gets the text from an AI message (content can be string or array of parts)
export function getText(message) {
  if (!message) return "";
  if (typeof message.content === "string") return message.content.trim();
  if (Array.isArray(message.content)) {
    return message.content
      .filter((part) => part.type === "text" && part.text)
      .map((part) => part.text)
      .join("\n")
      .trim();
  }
  return "";
}

export function isValidText(value) {
  return typeof value === "string" && value.trim() !== "";
}
