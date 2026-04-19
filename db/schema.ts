import { pgTable, serial, text, integer, bigint, jsonb, timestamp } from "drizzle-orm/pg-core";

export const cars = pgTable("cars", {
  id: serial("id").primaryKey(),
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
  id: text("id").primaryKey(), // Clerk ID
  name: text("name"),
  email: text("email"),
  preferences: jsonb("preferences").$type<{
    budgetRange?: [number, number];
    preferredBrands?: string[];
    usage?: "city" | "highway" | "mixed";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
  }>(),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  savedFilters: jsonb("saved_filters").$type<any[]>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const shortlists = pgTable("shortlists", {
  id: serial("id").primaryKey(),
  userId: text("user_id").references(() => userProfiles.id),
  carId: integer("car_id").references(() => cars.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const searchLogs = pgTable("search_logs", {
  id: serial("id").primaryKey(),
  userId: text("user_id").references(() => userProfiles.id),
  query: text("query"),
  recommendations: jsonb("recommendations").$type<number[]>(), // Car IDs
  createdAt: timestamp("created_at").defaultNow(),
});
