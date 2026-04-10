import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import { mockCars } from "./src/data/mockCars";

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env");
  process.exit(1);
}

// Use the service_role key to bypass Row Level Security for seeding
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedDatabase() {
  console.log("Starting database seed...");

  for (const car of mockCars) {
    const { id, seller, ...carData } = car;

    const vehiclePayload = {
      make: carData.make,
      model: carData.model,
      year: carData.year,
      trim: carData.trim,
      price: carData.price,
      original_price: carData.originalPrice || null,
      mileage: carData.mileage,
      fuel_type: carData.fuelType,
      transmission: carData.transmission,
      body_type: carData.bodyType,
      seller_type: carData.sellerType,
      location: carData.location,
      images: carData.images,
      is_new_arrival: carData.isNewArrival || false,
      is_price_reduced: carData.isPriceReduced || false,
      features: carData.features,
      specs: carData.specs,
      // Note: seller_id is left null since we don't have user profiles established yet.
      // The frontend will gracefully failover to showing default text or we'll update this later.
    };

    const { error } = await supabase.from("vehicles").insert([vehiclePayload]);

    if (error) {
      console.error(`Failed to insert ${car.year} ${car.make} ${car.model}:`, error.message);
    } else {
      console.log(`Successfully inserted ${car.year} ${car.make} ${car.model}`);
    }
  }

  console.log("Database seed completed!");
}

seedDatabase();
