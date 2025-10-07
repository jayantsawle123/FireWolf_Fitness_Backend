import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  message: { type: String, required: true },
  receivedAt: { type: Date, default: Date.now },
});

export default mongoose.model("ContactMessage", contactSchema);
