import { Router } from "express";
import { calculateTargets } from "../utils/calculators.js";

const router = Router();

router.post("/", (req, res) => {
  const { age, sex, height, weight, activity, goal } = req.body;
  if (!age || !sex || !height || !weight || !activity || !goal) {
    return res.status(400).json({ error: "Missing fields" });
  }
  res.json(calculateTargets(req.body));
});

export default router;