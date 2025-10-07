import Trainer from "../models/Trainer.js";

export const getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find();
    res.json(trainers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching trainers" });
  }
};
