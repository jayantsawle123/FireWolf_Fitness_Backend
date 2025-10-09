// backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Plan from "./models/Plan.js";
import Trainer from "./models/Trainer.js";

// ✅ Properly load .env file even if script runs from anywhere
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

// 🧠 Dummy data
const plans = [
  {
    name: "Basic",
    price: 1500,
    duration: "Monthly",
    features: ["Gym Access", "Group Classes"],
  },
  {
    name: "Standard",
    price: 2500,
    duration: "Monthly",
    features: ["Gym Access", "Group Classes", "Nutrition Guide"],
  },
  {
    name: "Premium",
    price: 4000,
    duration: "Monthly",
    features: ["All Access", "Personal Trainer", "Diet Plan"],
  },
];

const trainers = [
  { name: "Rahul Mehra", specialty: "Strength Coach", experience: "5 years" },
  { name: "Priya Singh", specialty: "Yoga & Flexibility", experience: "3 years" },
  { name: "Arjun Patel", specialty: "CrossFit & HIIT", experience: "4 years" },
  { name: "Sanya Kapoor", specialty: "Nutrition & Diet", experience: "6 years" },
];

// 🌱 Seed Function
const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔥 MongoDB Connected");
    console.log("Connected to:", mongoose.connection.name);

    // clear old data
    await Plan.deleteMany({});
    await Trainer.deleteMany({});
    console.log("🧹 Old data cleared");

    // insert new data
    await Plan.insertMany(plans);
    await Trainer.insertMany(trainers);
    console.log("✅ Sample data inserted");

    mongoose.connection.close();
    console.log("🔒 MongoDB connection closed");
  } catch (err) {
    console.error("❌ Seeding error:", err);
    mongoose.connection.close();
  }
};

seedDB();
