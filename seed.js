// backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Plan from "./models/Plan.js";      // 👈 correct file name
import Trainer from "./models/Trainer.js"; // 👈 correct file name

dotenv.config();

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

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔥 MongoDB Connected");

    // clear old data
    await Plan.deleteMany({});
    await Trainer.deleteMany({});
    console.log("🧹 Old data cleared");

    // insert new data
    await Plan.insertMany(plans);
    await Trainer.insertMany(trainers);
    console.log("✅ Sample data inserted");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    mongoose.connection.close();
  }
};

seedDB();
