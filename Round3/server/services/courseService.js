import pool from "../config/mysql.js";

/**
 * Get course by slug
 */
export const getCourseBySlug = async (slug) => {
  const [rows] = await pool.query(
    `
    SELECT 
      c.id,
      c.title,
      c.subtitle,
      c.duration,
      c.average_salary,
      c.job_growth,
      c.higher_studies
    FROM courses c
    WHERE c.slug = ?
    `,
    [slug]
  );

  return rows[0];
};

/**
 * Get course sections with items
 */
export const getCourseSections = async (courseId) => {
  const [rows] = await pool.query(
    `
    SELECT 
      cs.section_key,
      cs.section_title,
      cs.icon,
      csi.content,
      csi.display_order
    FROM course_sections cs
    JOIN course_section_items csi 
      ON cs.id = csi.section_id
    WHERE cs.course_id = ?
    ORDER BY cs.id, csi.display_order
    `,
    [courseId]
  );

  return rows;
};
