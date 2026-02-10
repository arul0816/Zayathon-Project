import pool from "../config/mysql.js";
import { runDeepResearch } from "../services/researchService.js";

export const getCareers = async (req, res) => {
  try {
    const { entry } = req.query; // 10th or 12th

    let query = "SELECT * FROM careers";
    let params = [];

    if (entry) {
      query += " WHERE entry_level = ?";
      params.push(entry);
    }

    const [rows] = await pool.execute(query, params);

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get Careers Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch careers",
    });
  }
};




export const getCareerRecommendation = async (req, res) => {
  try {
    const { interest, education } = req.body;

    const researchResult = await runDeepResearch(
      `Career options for ${interest} after ${education}`,
      { interest, education }
    );

    res.json({
      success: true,
      recommendation: researchResult
    });

  } catch (err) {
    res.status(500).json({ error: "Research AI failed" });
  }
};

