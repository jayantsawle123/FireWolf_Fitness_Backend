import ContactMessage from "../models/contactMessage.js";

export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !message) {
      return res.status(400).json({ message: "Name and message are required" });
    }

    const msg = new ContactMessage({ name, email, phone, message });
    await msg.save();

    res.status(201).json({ message: "Message received. We'll contact you soon." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
