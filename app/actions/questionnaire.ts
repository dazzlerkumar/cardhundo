"use server";

import { db } from "@/lib/db";
import { userProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { QuestionnaireState, INITIAL_QUESTIONNAIRE_STATE } from "@/types/questionnaire";

/**
 * Saves or updates questionnaire progress based on the user's phone number.
 * Performs an upsert: updates name and preferences if the phone exists, 
 * otherwise creates a new record.
 */
export async function saveProgress(data: QuestionnaireState) {
  try {
    if (!data.phone) {
      throw new Error("Phone number is required to save progress.");
    }

    const { name, phone, ...preferences } = data;

    await db
      .insert(userProfiles)
      .values({
        name,
        phone,
        preferences,
      })
      .onConflictDoUpdate({
        target: userProfiles.phone,
        set: {
          name,
          preferences,
          updatedAt: new Date(),
        },
      });

    return { success: true };
  } catch (error) {
    console.error("Failed to save questionnaire progress:", error);
    return { success: false, error: "Failed to save progress." };
  }
}

/**
 * Retrieves the initial questionnaire state for a given phone number.
 */
export async function getInitialState(phone: string) {
  try {
    if (!phone) return null;

    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.phone, phone),
    });

    if (!profile) return null;

    const preferences = (profile.preferences || {}) as Partial<QuestionnaireState>;

    return {
      ...INITIAL_QUESTIONNAIRE_STATE,
      ...preferences,
      name: profile.name || preferences.name || "",
      phone: profile.phone || preferences.phone || "",
    } as QuestionnaireState;
  } catch (error) {
    console.error("Failed to fetch questionnaire state:", error);
    return null;
  }
}
