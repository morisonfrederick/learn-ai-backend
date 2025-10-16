import { GoogleGenAI } from "@google/genai";
import { json } from "stream/consumers";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function main(promt: string) {
  console.log("ai function called");
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash-001",
    contents: promt,
  });
  let aiResponse = response.text;
  const cleanResponse = aiResponse?.match(/{[\s\S]*}/)?.[0];
  if (cleanResponse) {
    const parsedResponse = JSON.parse(cleanResponse);
    console.log(parsedResponse);
    return parsedResponse;
  } else {
    console.log("no clean response");
  }
}
