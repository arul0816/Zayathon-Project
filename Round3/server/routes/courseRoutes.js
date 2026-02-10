import express from "express";
import {
  getCoursesByCareer,
  getCourseDetails,
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/by-career/:careerId", getCoursesByCareer);
router.get("/:id", getCourseDetails);

export default router;
