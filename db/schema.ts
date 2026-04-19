import { pgTable, text, integer, bigint, jsonb, timestamp } from "drizzle-orm/pg-core";

export const cars = pgTable("cars", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  model: text("model").notNull(),
  brand: text("brand").notNull(),
  price: bigint("price", { mode: "number" }).notNull(), // INR
  fuelType: text("fuel_type").$type<"Petrol" | "Diesel" | "EV" | "Hybrid" | "CNG">().notNull(),
  transmission: text("transmission").$type<"Manual" | "Automatic">().notNull(),
  bodyStyle: text("body_style").$type<"SUV" | "Sedan" | "Hatchback" | "Crossover" | "MPV" | "Luxury">().notNull(),
  mileage: text("mileage"),
  engine: text("engine"),
  seatingCapacity: integer("seating_capacity"),
  specs: jsonb("specs").$type<{
    groundClearance?: string;
    ncapRating?: string;
    bootSpace?: string;
    colors?: string[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userProfiles = pgTable("user_profiles", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name"),
  email: text("email"),
  phone: text("phone").unique(),
  preferences: jsonb("preferences").$type<{
    budgetRange?: [number, number];
    usage?: "city" | "highway" | "mixed";
    bodyStyles?: ("SUV" | "Sedan" | "Hatchback" | "Crossover" | "MPV" | "Luxury")[];
    fuelPreferences?: ("Petrol" | "Diesel" | "EV" | "Hybrid" | "CNG")[];
    transmission?: ("Manual" | "Automatic")[];
    preferredBrands?: string[];
    seatingCapacity?: number[];
    priorities?: ("safety" | "mileage" | "performance" | "comfort" | "tech")[];
    currentStep?: number;
    [key: string]: any;
  }>(),
  savedFilters: jsonb("saved_filters").$type<any[]>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const shortlists = pgTable("shortlists", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id").references(() => userProfiles.id),
  carId: integer("car_id").references(() => cars.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const searchLogs = pgTable("search_logs", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id").references(() => userProfiles.id),
  query: text("query"),
  recommendations: jsonb("recommendations").$type<number[]>(), // Car IDs
  createdAt: timestamp("created_at").defaultNow(),
});
