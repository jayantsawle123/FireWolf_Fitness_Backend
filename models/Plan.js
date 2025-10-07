import mongoose from "mongoose";

const planSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: String, required: true }, // e.g. "Monthly", "Yearly"
  features: [String],
});

export default mongoose.model("Plan", planSchema);
