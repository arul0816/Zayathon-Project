// server/controllers/aiAptitudeController.js
import {
  processPhase1,
  identifyStream,
  getCourseRecommendations,
  buildAptitudeResult,
  getUserAptitudeHistory
} from '../services/aptitudeService.js';
import pool from '../config/mysql.js';


/**
 * POST /api/ai/aptitude/phase1
 * Submit Phase 1 (Interest Analysis) answers
 */
export const submitPhase1 = async (req, res) => {
  try {
    const { answers } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required'
      });
    }
    if (!answers || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Answers are required'
      });
    }

    // Process Phase 1
    const result = processPhase1(answers);

    // Store in session (could use Redis/session storage)
    // For now, we'll return and let frontend manage state

    return res.json({
      success: true,
      ...result,
      message: 'Phase 1 completed successfully'
    });

  } catch (error) {
    console.error('Phase 1 error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process Phase 1'
    });
  }
};

/**
 * POST /api/ai/aptitude/phase2
 * Submit Phase 2 (Stream Identification) answers
 */
export const submitPhase2 = async (req, res) => {
  try {
    const { interestProfile, answers } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required'
      });
    }

    if (!interestProfile || interestProfile.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Interest profile from Phase 1 is required'
      });
    }

    // Identify stream
    const result = identifyStream(interestProfile, answers);

    return res.json({
      success: true,
      ...result,
      message: 'Phase 2 completed successfully'
    });

  } catch (error) {
    console.error('Phase 2 error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process Phase 2'
    });
  }
};

/**
 * POST /api/ai/aptitude/phase3/submit
 * Final submission: Save result and get recommendations
 */
export const submitPhase3 = async (req, res) => {
  try {
    const { interestProfile, stream, confidence } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required'
      });
    }

    // Fetch all courses to match with stream
    let courses = [];
    try {
      const [result] = await pool.query(
        `SELECT id, title, level, stream, category 
         FROM courses 
         WHERE stream = ?
         LIMIT 10`,
        [stream]
      );
      courses = result || [];
    } catch (queryError) {
      console.error('Course query error:', queryError);
      // Continue without courses if query fails
      courses = [];
    }

    // Get recommendations
    const recommendations = getCourseRecommendations(stream, courses);

    // Build complete result
    const result = buildAptitudeResult(
      interestProfile,
      stream,
      confidence,
      recommendations.recommendedCourses || []
    );

    // Save to database
    const [insertResult] = await pool.query(
      `INSERT INTO aptitude_results 
       (user_id, interest_profile, identified_stream, confidence, recommended_courses, reasoning)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        userId,
        JSON.stringify(result.interest_profile),
        result.identified_stream,
        result.confidence,
        JSON.stringify(result.recommended_courses),
        result.reasoning
      ]
    );

    return res.json({
      success: true,
      resultId: insertResult.insertId,
      stream: result.identified_stream,
      confidence: Math.round(result.confidence * 100),
      interests: result.interest_profile,
      recommendedCourses: result.recommended_courses || [],
      reasoning: result.reasoning,
      message: 'Aptitude test completed successfully'
    });

  } catch (error) {
    console.error('Phase 3 error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to complete aptitude test',
      error: error.toString()
    });
  }
};

/**
 * GET /api/ai/aptitude/history
 * Get user's aptitude test history
 */
export const getAptitudeHistory = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required'
      });
    }

    const [results] = await pool.query(
      `SELECT id, interest_profile, identified_stream, confidence, 
              recommended_courses, reasoning, created_at
       FROM aptitude_results
       WHERE user_id = ?
       ORDER BY created_at DESC
       LIMIT 10`,
      [userId]
    );

    const history = results.map(result => ({
      id: result.id,
      stream: result.identified_stream,
      confidence: result.confidence,
      interests: JSON.parse(result.interest_profile),
      recommendedCourses: JSON.parse(result.recommended_courses),
      reasoning: result.reasoning,
      createdAt: result.created_at
    }));

    return res.json({
      success: true,
      history
    });

  } catch (error) {
    console.error('History error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve aptitude history'
    });
  }
};

/**
 * GET /api/ai/aptitude/:resultId
 * Get single aptitude result
 */
export const getAptitudeResult = async (req, res) => {
  try {
    const { resultId } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required'
      });
    }

    const [results] = await pool.query(
      `SELECT * FROM aptitude_results 
       WHERE id = ? AND user_id = ?`,
      [resultId, userId]
    );

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Result not found'
      });
    }

    const result = results[0];
    return res.json({
      success: true,
      result: {
        id: result.id,
        stream: result.identified_stream,
        confidence: result.confidence,
        interests: JSON.parse(result.interest_profile),
        recommendedCourses: JSON.parse(result.recommended_courses),
        reasoning: result.reasoning,
        createdAt: result.created_at
      }
    });

  } catch (error) {
    console.error('Get result error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve result'
    });
  }
};

export default {
  submitPhase1,
  submitPhase2,
  submitPhase3,
  getAptitudeHistory,
  getAptitudeResult
};
