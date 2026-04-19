export type BodyStyle = "SUV" | "Sedan" | "Hatchback" | "Crossover" | "MPV" | "Luxury";
export type FuelType = "Petrol" | "Diesel" | "EV" | "Hybrid" | "CNG";
export type Transmission = "Manual" | "Automatic";
export type Usage = "city" | "highway" | "mixed";
export type Priority = "safety" | "mileage" | "performance" | "comfort" | "tech";

export interface QuestionnaireState {
  // Lead Info
  name: string;
  phone: string;

  // Preferences
  budgetRange: [number, number];
  usage: Usage;
  bodyStyles: BodyStyle[];
  fuelPreferences: FuelType[];
  transmission: Transmission[];
  preferredBrands: string[];
  seatingCapacity: number[];
  priorities: Priority[];

  // Progress tracking
  currentStep: number;
}

export const INITIAL_QUESTIONNAIRE_STATE: QuestionnaireState = {
  name: "",
  phone: "",
  budgetRange: [500000, 5000000], // 5L to 50L default
  usage: "mixed",
  bodyStyles: [],
  fuelPreferences: [],
  transmission: [],
  preferredBrands: [],
  seatingCapacity: [5],
  priorities: [],
  currentStep: 0,
};
