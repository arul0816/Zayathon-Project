import pool from "../config/mysql.js";

// GET courses by career ID
export const getCoursesByCareer = async (req, res) => {
  try {
    const { careerId } = req.params;

    const query = `
      SELECT *
      FROM courses
      WHERE career_id = ?
    `;

    const [rows] = await pool.execute(query, [careerId]);

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get Courses By Career Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch courses",
    });
  }
};

// GET single course full details
export const getCourseDetails = async (req, res) => {
  try {
    const { id } = req.params;

    
    const query = `
      SELECT 
        c.*,
        col.name AS college_name,
        cc.fees,
        cc.entrance_exam
      FROM courses c
      LEFT JOIN course_colleges cc ON c.id = cc.course_id
      LEFT JOIN colleges col ON cc.college_id = col.id
      WHERE c.id = ?
    `;

    const [rows] = await pool.execute(query, [id]);

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get Course Details Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch course details",
    });
  }
};
