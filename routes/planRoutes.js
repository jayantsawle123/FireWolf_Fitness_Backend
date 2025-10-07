// plansRoutes.js
import express from "express";
import Plan from "../models/Plan.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
