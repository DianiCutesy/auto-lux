import { Router } from "express";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const router = Router();
const supabase = createClient(
  process.env.VITE_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || ""
);

// GET /api/cars
router.get("/", async (req, res) => {
  try {
    const { q, make, type, min_price, max_price, location, limit = 50 } = req.query;
    
    let query = supabase.from("vehicles").select("*, seller:profiles(display_name, avatar_url, role)");

    // Apply filters matching frontend expectations
    if (make) query = query.eq("make", make);
    if (type) query = query.eq("body_type", type);
    if (location) query = query.ilike("location", `%${location}%`);
    if (min_price) query = query.gte("price", Number(min_price));
    if (max_price) query = query.lte("price", Number(max_price));
    if (q) {
      // Basic text search on make, model, or trim
      query = query.or(`make.ilike.%${q}%,model.ilike.%${q}%,trim.ilike.%${q}%`);
    }

    const { data: cars, error } = await query.limit(Number(limit));

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(cars);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/cars/:id
router.get("/:id", async (req, res) => {
  try {
    const { data: car, error } = await supabase
      .from("vehicles")
      .select("*, seller:profiles(*)")
      .eq("id", req.params.id)
      .single();

    if (error) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    
    res.json(car);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
