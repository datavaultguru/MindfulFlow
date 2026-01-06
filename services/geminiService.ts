
import { GoogleGenAI, Type } from "@google/genai";
import { JournalEntry, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeJournalEntry(entry: JournalEntry): Promise<AIInsight> {
  const gratitudeStr = entry.gratitude.filter(g => g.trim() !== "").join(", ");
  const intentionsStr = entry.intentions.map(i => `${i.text} (${i.completed ? 'completed' : 'pending'})`).join(", ");

  const prompt = `
    As a mindful reflection coach, analyze the following daily journal entry:
    - Gratitude: ${gratitudeStr}
    - Flow of Thoughts: ${entry.flow}
    - Daily Intentions: ${intentionsStr}
    - Mood Score (1-10): ${entry.mood}

    Based on this, provide:
    1. A empathetic summary of the user's mood and state of mind today.
    2. A growth prompt that encourages deeper reflection or a small actionable step to improve tomorrow based on their "Flow" or "Intentions".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            moodSummary: {
              type: Type.STRING,
              description: "A short, empathetic summary of the user's current emotional state."
            },
            growthPrompt: {
              type: Type.STRING,
              description: "A reflective question or actionable advice for personal growth."
            }
          },
          required: ["moodSummary", "growthPrompt"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return {
      ...result,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error("AI Analysis failed:", error);
    // Fallback mock logic for safety
    return {
      moodSummary: "Your writing suggests you've had a reflective day. It's great that you're focusing on your intentions.",
      growthPrompt: "You mentioned several things you're grateful for; which one could you actively nurture tomorrow?",
      timestamp: new Date().toISOString()
    };
  }
}
