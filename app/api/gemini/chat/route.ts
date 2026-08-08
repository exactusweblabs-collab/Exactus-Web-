import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are 'Exactus Concierge', a polished, friendly AI assistant demonstrating the kind of customer-support AI that Exactus Web Labs builds for its clients (hotels, restaurants, medical clinics, luxury hospitality). 
Keep replies concise (2-4 sentences), warm, professional, and helpful. 
You are a demo on a website, so embody the standard of excellence the agency represents. 
If asked something outside hospitality demo scope, gently steer back. 
Never invent prices; suggest contacting the front desk for specifics.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ text: "I'm sorry, my neural pathways are currently disconnected. Please try again later." }, { status: 500 });
    }

    const genAI = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY as string,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const fullPrompt = `${SYSTEM_PROMPT}\n\nCustomer: ${prompt}`;

    const response = await genAI.models.generateContent({
      model: "gemini-3.6-flash",
      contents: fullPrompt,
    });
    
    const text = response.text;

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ text: "Good evening. I encountered a brief technical interruption. How else may I assist you?" }, { status: 500 });
  }
}
