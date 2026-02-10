/**
 * Deep Research Service
 * Communicates with Deep-Research-Agentic-AI server
 * Integrates research results with career guidance data
 */

import fetch from "node-fetch";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

const DEEP_AI_URL = process.env.DEEP_AI_API_URL || "http://localhost:8000";
// Give Deep Research more time by default (90s),
// can be overridden via env var DEEP_AI_TIMEOUT (in ms)
const DEEP_AI_TIMEOUT = parseInt(process.env.DEEP_AI_TIMEOUT || "120000");

/**
 * Generate fallback response when AI service is unavailable
 */
const generateFallbackResponse = (query, userContext) => {
  const conversationId = uuidv4();
  const commonQueries = {
    "it": "IT and technology careers offer excellent growth prospects. Key paths include: Software Development, Data Science, Cloud Computing, AI/ML, Cybersecurity, and Web Development. Required skills: Programming (Python, Java, C++), problem-solving, and continuous learning.",
    "engineer": "Engineering careers are diverse with multiple specializations: Civil, Mechanical, Electrical, Electronics, Chemical, and Software Engineering. All require strong foundation in Mathematics and Physics. After 12th, pursue B.Tech or diploma courses.",
    "data": "Data Science combines statistics, programming, and domain knowledge. Path: 1) Learn Python/R, SQL, Statistics 2) Get a degree in CS/Math 3) Gain hands-on experience with ML projects 4) Pursue Data Science roles in tech companies.",
    "college": "Top colleges in India: IIT, NIT, BITS Pilani, Delhi University, Presidency College. Entrance exams: JEE (for Engineering), NEET (for Medical), CLAT (for Law). Plan 2 years before board exams for better preparation.",
    "career": "To choose the right career: 1) Assess your interests and strengths 2) Research different fields 3) Consider job market demand 4) Plan education accordingly 5) Get internships for practical experience.",
  };

  let baseResponse = "Based on available career guidance resources: ";
  for (const [key, response] of Object.entries(commonQueries)) {
    if (query.toLowerCase().includes(key)) {
      baseResponse = response;
      break;
    }
  }

  return {
    conversationId,
    query,
    research: { sources: [], findings: [] },
    enhanced: baseResponse,
    sources: [],
    followupNeeded: true,
    followupQuestion: "Would you like more detailed information on this topic or information about related career paths?",
    timestamp: new Date().toISOString(),
    processingTimeSeconds: 1.5,
    isFromFallback: true,
    systemMessage: "Note: Response generated from knowledge base. For real-time research, ensure Deep-Research-Agentic-AI service is running on port 8000."
  };
};

/**
 * Call Deep Research Agentic AI
 */
export const callDeepResearch = async (query, userContext, conversationId = null) => {
  try {
    console.log("🔍 Calling Deep Research AI with query:", query.substring(0, 50) + "...");

    const payload = {
      query,
      userContext,
      conversationId,
      followupQuery: !!conversationId,
    };

    const response = await axios.post(`${DEEP_AI_URL}/api/research`, payload, {
      timeout: DEEP_AI_TIMEOUT,
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("✅ Deep Research AI response received");
    return response.data;
  } catch (error) {
    console.error("❌ Deep Research AI call failed:", error.message);

    // Return graceful fallback response
    if (error.code === "ECONNREFUSED" || error.code === "ECONNABORTED" || error.message.includes("localhost:8000")) {
      console.log("⚠️ Deep Research AI unavailable, using fallback response");
      return generateFallbackResponse(query, userContext);
    }

    // For other errors, still try to return a fallback instead of throwing
    console.log("⚠️ Error calling Deep Research AI, using fallback");
    return generateFallbackResponse(query, userContext);
  }
};

/**
 * Get conversation history from Deep AI
 */
export const getConversationHistory = async (conversationId) => {
  try {
    const response = await axios.get(
      `${DEEP_AI_URL}/api/research/conversation/${conversationId}`,
      {
        timeout: 5000,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch conversation history:", error.message);
    throw error;
  }
};

/**
 * Health check for Deep AI service
 */
export const checkDeepAIHealth = async () => {
  try {
    const response = await axios.get(`${DEEP_AI_URL}/health`, {
      timeout: 5000,
    });
    return response.data;
  } catch (error) {
    console.error("Deep AI health check failed:", error.message);
    return { status: "unreachable", error: error.message };
  }
};

/**
 * Get system info and capabilities
 */
export const getDeepAISystemInfo = async () => {
  try {
    const response = await axios.get(`${DEEP_AI_URL}/api/system-info`, {
      timeout: 5000,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch system info:", error.message);
    throw error;
  }
};

/**
 * Process batch research queries
 * Useful for exploring multiple career paths
 */
export const batchResearch = async (queries) => {
  try {
    const response = await axios.post(`${DEEP_AI_URL}/api/research/batch`, queries, {
      timeout: DEEP_AI_TIMEOUT * 2, // Double timeout for batch
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Batch research failed:", error.message);
    throw error;
  }
};

export default {
  callDeepResearch,
  getConversationHistory,
  checkDeepAIHealth,
  getDeepAISystemInfo,
  batchResearch,
};
