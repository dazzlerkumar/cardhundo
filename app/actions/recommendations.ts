"use server";

import { db } from "@/lib/db";
import { cars, userProfiles, searchLogs } from "@/db/schema";
import { eq, and, gte, lte, inArray } from "drizzle-orm";
import { GoogleGenAI } from "@google/genai";
import { QuestionnaireState, INITIAL_QUESTIONNAIRE_STATE } from "@/types/questionnaire";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY || ""
});

/**
 * Deterministic selection: Fetches car candidates from the DB based on hard constraints.
 */
export async function fetchCarCandidates(prefs: QuestionnaireState) {
  const { budgetRange, bodyStyles, seatingCapacity } = prefs;

  const conditions = [
    gte(cars.price, budgetRange[0]),
    lte(cars.price, budgetRange[1]),
  ];

  if (bodyStyles && bodyStyles.length > 0) {
    conditions.push(inArray(cars.bodyStyle, bodyStyles));
  }

  // Seating capacity: matching any in the selected array
  if (seatingCapacity && seatingCapacity.length > 0) {
    conditions.push(inArray(cars.seatingCapacity, seatingCapacity));
  }

  const candidates = await db.query.cars.findMany({
    where: and(...conditions),
    limit: 15,
  });

  return candidates;
}

export type RecommendationsResult =
  | { success: true; recommendations: any[]; carDetails: any[]; source: string }
  | { success: false; error: string };

/**
 * AI Orchestration: Ranks candidates and generates reasoning using Gemini 3 Flash.
 * Falls back to SQL results if AI fails or takes too long.
 */
export async function generateAIRecommendations(phone: string): Promise<RecommendationsResult> {
  console.log("[Recommendations] Generating for phone:", phone);
  try {
    // 1. Fetch User Profile
    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.phone, phone),
    });

    if (!profile || !profile.preferences) {
      throw new Error("User profile or preferences not found.");
    }

    const storedPrefs = profile.preferences as Partial<QuestionnaireState>;
    const prefs: QuestionnaireState = {
      ...INITIAL_QUESTIONNAIRE_STATE,
      ...storedPrefs,
      name: profile.name || "",
      phone: profile.phone || "",
    };
    console.log("[Recommendations] Stored preferences:", JSON.stringify(prefs, null, 2));

    let candidates = await fetchCarCandidates(prefs);
    console.log("[Recommendations] Found candidates from SQL:", candidates.length);

    let source: "ai" | "sql" | "broadened" = "ai";

    if (candidates.length === 0) {
      console.log("[Recommendations] No direct matches found. Broadening search (+30% budget)...");
      const broaderPrefs: QuestionnaireState = {
        ...prefs,
        budgetRange: [prefs.budgetRange[0], Math.round(prefs.budgetRange[1] * 1.3)] as [number, number]
      };
      candidates = await fetchCarCandidates(broaderPrefs);

      if (candidates.length > 0) {
        source = "broadened";
        console.log("[Recommendations] Found candidates after broadening:", candidates.length);
      }
    }

    if (candidates.length === 0) {
      console.log("[Recommendations] No candidates found even after broadening.");
      return { success: true, recommendations: [], source: "sql", carDetails: [] };
    }

    // 2. AI Reasoning Layer
    const prompt = `
      You are an expert Indian car consultant for CarDekhoAI. 
      Your goal is to recommend the top 3-5 cars from the provided list based on the user's priorities.

      USER PRIORITIES: ${prefs.priorities.join(", ")}
      USAGE: ${prefs.usage}
      FUEL PREFERENCE: ${prefs.fuelPreferences.join(", ")}
      TRANSMISSION: ${prefs.transmission.join(", ")}
      ${source === "broadened" ? "NOTE: No exact matches were found for the user's budget. These candidates slightly exceed their budget, but are the closest matches. Acknowledge this gently in reasoning." : ""}

      CANDIDATE CARS:
      ${candidates.map(c => `
        - ID: ${c.id}
        - ${c.brand} ${c.model} (${c.bodyStyle})
        - Price: ₹${c.price.toLocaleString()}
        - Mileage: ${c.mileage}
        - NCAP Rating: ${c.specs?.ncapRating || "N/A"}
        - Specs: ${JSON.stringify(c.specs)}
      `).join("\n")}

      INSTRUCTIONS:
      - Rank the top 5 cars.
      - If "safety" is a priority, give high weight to cars with 4+ stars NCAP ratings.
      - For each car, provide a short, punchy "reasoning" on why it's a great match.
      - Return ONLY a JSON array of objects: [{"carId": number, "reasoning": string, "rank": number}]
    `;

    // 3. Execution with Timeout Fallback
    const aiPromise = (async () => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      
      const text = response.text;
      console.log("[Recommendations] AI Raw Response:", text);

      if (!text) {
        throw new Error("AI response text is undefined or empty");
      }

      // Extract JSON (Gemini sometimes wraps in markdown)
      const jsonMatch = text.match(/\[.*\]/s);
      if (!jsonMatch) throw new Error("Invalid AI response format");

      return JSON.parse(jsonMatch[0]);
    })();

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI Timeout")), 60000)
    );

    let recommendations;

    try {
      recommendations = await Promise.race([aiPromise, timeoutPromise]);
    } catch (error) {
      console.warn("Falling back to SQL due to AI error/timeout:", error);
      recommendations = candidates.slice(0, 5).map((c, i) => ({
        carId: c.id,
        reasoning: source === "broadened" 
          ? "A slightly higher budget option that fits all your other lifestyle needs perfectly."
          : "Based on your core requirements like budget and body style.",
        rank: i + 1,
      }));
      if (source !== "broadened") source = "sql";
    }

    console.log("[Recommendations] Recommendations:", recommendations);
    interface Recommendation {
      carId: number;
      reasoning: string;
      rank: number;
    }

    // 4. Persistence
    await db.insert(searchLogs).values({
      userId: profile.id,
      query: JSON.stringify(prefs),
      recommendations: (recommendations as Recommendation[]).map((r) => r.carId),
    });

    const result: RecommendationsResult = {
      success: true,
      recommendations,
      source,
      carDetails: candidates.filter(c =>
        (recommendations as Recommendation[]).map((r) => r.carId).includes(c.id)
      )
    };

    console.log("[Recommendations] Success! Source:", source, "Recommendations count:", (recommendations as Recommendation[]).length);
    return result;

  } catch (error) {
    console.error("Critical failure in generateAIRecommendations:", error);
    return { success: false, error: "Failed to generate recommendations." };
  }
}
