import express from "express";
import { getCareerRecommendation } from "../controllers/careerController.js";

const router = express.Router();

router.post("/recommend", getCareerRecommendation);

export default router;
