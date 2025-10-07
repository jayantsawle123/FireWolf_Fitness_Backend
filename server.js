// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes.js";
import planRoutes from "./routes/planRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/plans", planRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/contact", contactRoutes);

// simple health route
app.get("/api/health", (req, res) => res.json({ status: "ok", app: "FireWolf backend" }));

// Connect and start
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("🔥 MongoDB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
