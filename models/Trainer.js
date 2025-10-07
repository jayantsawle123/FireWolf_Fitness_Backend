import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  experience: { type: String },
  image: { type: String }, // optional, for photo later
});

export default mongoose.model("Trainer", trainerSchema);
