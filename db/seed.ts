import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const carData = [
  // Tata Motors
  {
    brand: "Tata Motors",
    model: "Nexon",
    price: 815000,
    fuelType: "Petrol" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "17.01 kmpl",
    engine: "1199 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "208 mm", ncapRating: "5 Star", bootSpace: "350 liters" },
  },
  {
    brand: "Tata Motors",
    model: "Punch",
    price: 600000,
    fuelType: "Petrol" as const,
    transmission: "Manual" as const,
    bodyStyle: "SUV" as const,
    mileage: "18.8 kmpl",
    engine: "1199 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "187 mm", ncapRating: "5 Star", bootSpace: "366 liters" },
  },
  {
    brand: "Tata Motors",
    model: "Safari",
    price: 1619000,
    fuelType: "Diesel" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "14.08 kmpl",
    engine: "1956 cc",
    seatingCapacity: 7,
    specs: { groundClearance: "205 mm", ncapRating: "5 Star", bootSpace: "73 liters (all seats up)" },
  },
  // Mahindra
  {
    brand: "Mahindra",
    model: "XUV700",
    price: 1399000,
    fuelType: "Petrol" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "13.0 kmpl",
    engine: "1997 cc",
    seatingCapacity: 7,
    specs: { groundClearance: "200 mm", ncapRating: "5 Star", bootSpace: "220 liters" },
  },
  {
    brand: "Mahindra",
    model: "Thar",
    price: 1125000,
    fuelType: "Diesel" as const,
    transmission: "Manual" as const,
    bodyStyle: "SUV" as const,
    mileage: "15.0 kmpl",
    engine: "2184 cc",
    seatingCapacity: 4,
    specs: { groundClearance: "226 mm", ncapRating: "4 Star", bootSpace: "Practically none" },
  },
  {
    brand: "Mahindra",
    model: "Scorpio-N",
    price: 1360000,
    fuelType: "Diesel" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "14.0 kmpl",
    engine: "2184 cc",
    seatingCapacity: 7,
    specs: { groundClearance: "187 mm", ncapRating: "5 Star", bootSpace: "460 liters (3rd row folded)" },
  },
  // Maruti Suzuki
  {
    brand: "Maruti Suzuki",
    model: "Swift",
    price: 649000,
    fuelType: "Petrol" as const,
    transmission: "Manual" as const,
    bodyStyle: "Hatchback" as const,
    mileage: "24.8 kmpl",
    engine: "1197 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "163 mm", ncapRating: "1 Star", bootSpace: "265 liters" },
  },
  {
    brand: "Maruti Suzuki",
    model: "Brezza",
    price: 834000,
    fuelType: "Petrol" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "19.8 kmpl",
    engine: "1462 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "200 mm", ncapRating: "4 Star", bootSpace: "328 liters" },
  },
  {
    brand: "Maruti Suzuki",
    model: "Jimny",
    price: 1274000,
    fuelType: "Petrol" as const,
    transmission: "Manual" as const,
    bodyStyle: "SUV" as const,
    mileage: "16.94 kmpl",
    engine: "1462 cc",
    seatingCapacity: 4,
    specs: { groundClearance: "210 mm", ncapRating: "3 Star (Global NCAP)", bootSpace: "208 liters" },
  },
  // Hyundai
  {
    brand: "Hyundai",
    model: "Creta",
    price: 1099000,
    fuelType: "Petrol" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "17.4 kmpl",
    engine: "1497 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "190 mm", ncapRating: "3 Star", bootSpace: "433 liters" },
  },
  {
    brand: "Hyundai",
    model: "Verna",
    price: 1100000,
    fuelType: "Petrol" as const,
    transmission: "Manual" as const,
    bodyStyle: "Sedan" as const,
    mileage: "18.6 kmpl",
    engine: "1497 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "170 mm", ncapRating: "5 Star", bootSpace: "528 liters" },
  },
  // Kia
  {
    brand: "Kia",
    model: "Seltos",
    price: 1089000,
    fuelType: "Diesel" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "19.1 kmpl",
    engine: "1493 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "190 mm", ncapRating: "3 Star", bootSpace: "433 liters" },
  },
  // Toyota
  {
    brand: "Toyota",
    model: "Fortuner",
    price: 3343000,
    fuelType: "Diesel" as const,
    transmission: "Automatic" as const,
    bodyStyle: "SUV" as const,
    mileage: "10.0 kmpl",
    engine: "2755 cc",
    seatingCapacity: 7,
    specs: { groundClearance: "225 mm", ncapRating: "5 Star", bootSpace: "296 liters" },
  },
  // Volkswagen
  {
    brand: "Volkswagen",
    model: "Virtus",
    price: 1156000,
    fuelType: "Petrol" as const,
    transmission: "Automatic" as const,
    bodyStyle: "Sedan" as const,
    mileage: "19.4 kmpl",
    engine: "999 cc",
    seatingCapacity: 5,
    specs: { groundClearance: "179 mm", ncapRating: "5 Star", bootSpace: "521 liters" },
  },
];

async function seed() {
  console.log("🌱 Seeding database...");
  
  // Clear existing data
  await db.delete(schema.cars);
  console.log("Emptying 'cars' table...");

  for (const car of carData) {
    await db.insert(schema.cars).values(car);
    console.log(`Inserted ${car.brand} ${car.model}`);
  }

  console.log("✅ Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
