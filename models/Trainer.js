import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  experience: { type: String },
  image: { type: String }, // optional
});

export default mongoose.model("Trainer", trainerSchema);
