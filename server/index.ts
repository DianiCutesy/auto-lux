import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import carsRouter from "./routes/cars";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes will go here
app.use("/api/cars", carsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AutoLux Backend is running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
