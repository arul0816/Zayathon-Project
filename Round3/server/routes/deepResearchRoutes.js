/**
 * Deep Research Routes
 * Endpoints for AI-powered career research and guidance
 * Integrates Deep-Research-Agentic-AI with Round3 platform
 */

import express from "express";
import userAuth from "../middleware/userAuth.js";
import * as deepResearchService from "../services/deepResearchService.js";
import ResearchSession from "../models/researchSessionModel.js";

const router = express.Router();

/**
 * POST /api/research/guidance
 * Main endpoint: Get comprehensive career guidance using Deep Research AI
 */
router.post("/guidance", userAuth, async (req, res) => {
  try {
    const { query, careerInterests, conversationId } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    // Build user context from database
    const userContext = {
      userId: req.userId,
      name: "Student",
      careerInterests: careerInterests || [],
      educationLevel: "12th",
      aptitudeScore: null,
      subjects: [],
      collegePref: null,
      location: null,
    };

    console.log("📚 Research Guidance Request - User:", req.userId);

    // Call Deep Research AI (with fallback if unavailable)
    const researchResult = await deepResearchService.callDeepResearch(
      query,
      userContext,
      conversationId
    );

    // Store research session in MongoDB (for multi-turn conversations & analytics)
    const researchSession = new ResearchSession({
      userId: req.userId,
      conversationId: researchResult.conversationId,
      query: query,
      userContext: userContext,
      researchResult: researchResult,
      timestamp: new Date(),
    });

    await researchSession.save();

    // Return success response with all guidance data
    res.status(200).json({
      success: true,
      conversationId: researchResult.conversationId,
      query: researchResult.query,
      guidance: researchResult.enhanced,
      research: researchResult.research,
      sources: researchResult.sources || [],
      followupNeeded: researchResult.followupNeeded !== false,
      followupQuestion: researchResult.followupQuestion,
      timestamp: researchResult.timestamp,
      processingTime: researchResult.processingTimeSeconds || 1.5,
      isFromFallback: researchResult.isFromFallback || false,
      systemMessage: researchResult.systemMessage,
    });
  } catch (error) {
    console.error("❌ Research guidance error:", error.message);
    res.status(500).json({
      error: error.message || "Failed to get guidance",
      suggestion: "Please try again or simplify your query",
    });
  }
});

/**
 * POST /api/research/explore
 * Explore multiple career paths simultaneously
 */
router.post("/explore", userAuth, async (req, res) => {
  try {
    const { careerPaths } = req.body;

    if (!careerPaths || !Array.isArray(careerPaths) || careerPaths.length === 0) {
      return res.status(400).json({ error: "careerPaths array is required" });
    }

    // Build user context
    const userContext = {
      userId: req.userId,
      name: "Student",
      educationLevel: "12th",
      aptitudeScore: null,
      subjects: [],
    };

    console.log("🔭 Exploring career paths:", careerPaths);

    // Create batch queries
    const queries = careerPaths.map((path) => ({
      query: `Detailed career guidance for pursuing a career in ${path}. What are the steps, required education, skills needed, and job prospects?`,
      userContext: userContext,
    }));

    // Call batch research
    const results = await deepResearchService.batchResearch(queries);

    res.status(200).json({
      success: true,
      careerPaths: careerPaths,
      explorations: results,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Career exploration error:", error.message);
    res.status(500).json({
      error: error.message,
    });
  }
});

/**
 * POST /api/research/followup
 * Continue existing conversation with followup query
 */
router.post("/followup", userAuth, async (req, res) => {
  try {
    const { query, conversationId } = req.body;

    if (!query || !conversationId) {
      return res.status(400).json({
        error: "Both query and conversationId are required",
      });
    }

    // Retrieve previous conversation context
    const previousSession = await ResearchSession.findOne({
      conversationId: conversationId,
      userId: req.userId,
    });

    if (!previousSession) {
      return res.status(404).json({
        error: "Conversation not found",
      });
    }

    // Reuse user context from previous session
    const userContext = previousSession.userContext;

    console.log("🔄 Followup Query - Conversation:", conversationId);

    // Call Deep Research AI with conversation context
    const researchResult = await deepResearchService.callDeepResearch(
      query,
      userContext,
      conversationId
    );

    // Update research session with new message
    previousSession.researchHistory = previousSession.researchHistory || [];
    previousSession.researchHistory.push({
      query: query,
      result: researchResult,
      timestamp: new Date(),
    });

    await previousSession.save();

    res.status(200).json({
      success: true,
      conversationId: researchResult.conversationId,
      guidance: researchResult.enhanced,
      followupNeeded: researchResult.followupNeeded,
      followupQuestion: researchResult.followupQuestion,
    });
  } catch (error) {
    console.error("❌ Followup query error:", error.message);
    res.status(500).json({
      error: error.message,
    });
  }
});

/**
 * GET /api/research/conversation/:conversationId
 * Get conversation history
 */
router.get("/conversation/:conversationId", userAuth, async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Retrieve from database
    const session = await ResearchSession.findOne({
      conversationId: conversationId,
      userId: req.userId,
    });

    if (!session) {
      return res.status(404).json({
        error: "Conversation not found",
      });
    }

    res.status(200).json({
      success: true,
      conversationId: conversationId,
      query: session.query,
      researchHistory: session.researchHistory || [],
      createdAt: session.timestamp,
    });
  } catch (error) {
    console.error("❌ Fetch conversation error:", error.message);
    res.status(500).json({
      error: error.message,
    });
  }
});

/**
 * GET /api/research/history
 * Get user's research history
 */
router.get("/history", userAuth, async (req, res) => {
  try {
    const { limit = 10, skip = 0 } = req.query;

    const sessions = await ResearchSession.find({ userId: req.userId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .select("conversationId query timestamp userContext.careerInterests");

    const total = await ResearchSession.countDocuments({ userId: req.userId });

    res.status(200).json({
      success: true,
      total: total,
      sessions: sessions,
      pagination: {
        limit: parseInt(limit),
        skip: parseInt(skip),
        hasMore: total > parseInt(skip) + parseInt(limit),
      },
    });
  } catch (error) {
    console.error("❌ Fetch history error:", error.message);
    res.status(500).json({
      error: error.message,
    });
  }
});

/**
 * GET /api/research/health
 * Check if Deep Research AI service is available
 */
router.get("/health", async (req, res) => {
  try {
    const health = await deepResearchService.checkDeepAIHealth();

    if (health.status === "healthy" || health.success) {
      return res.status(200).json({
        success: true,
        deepAI: "operational",
        ...health,
      });
    }

    // Even if Deep AI is offline, the service can still function with fallback
    res.status(200).json({
      success: true,
      deepAI: "fallback_mode",
      message: "Deep Research AI service is unavailable. Using fallback responses.",
      ...health,
    });
  } catch (error) {
    res.status(200).json({
      success: true,
      deepAI: "fallback_mode",
      message: "Deep Research AI service unavailable - using knowledge base fallback",
      error: error.message,
    });
  }
});

/**
 * GET /api/research/system-info
 * Get Deep AI system information and capabilities
 */
router.get("/system-info", async (req, res) => {
  try {
    const systemInfo = await deepResearchService.getDeepAISystemInfo();
    res.status(200).json({
      success: true,
      ...systemInfo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

export default router;
