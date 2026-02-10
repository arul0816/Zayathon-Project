/**
 * Deep Research Service
 * Communicates with Deep-Research-Agentic-AI server
 * Integrates research results with career guidance data
 */

import fetch from "node-fetch";
import axios from "axios";

const DEEP_AI_URL = process.env.DEEP_AI_API_URL || "http://localhost:8000";
// Give Deep Research more time by default (90s),
// can be overridden via env var DEEP_AI_TIMEOUT (in ms)
const DEEP_AI_TIMEOUT = parseInt(process.env.DEEP_AI_TIMEOUT || "90000");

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

    // Return graceful error response
    if (error.code === "ECONNREFUSED") {
      throw new Error("Deep Research AI server is not running. Please start it first.");
    }
    if (error.code === "ECONNABORTED") {
      throw new Error(
        "Deep Research AI took too long to respond. Please try again, or reduce the scope of your query."
      );
    }

    throw new Error(
      error.response?.data?.error ||
        error.response?.data?.message ||
        `Deep Research failed: ${error.message}`
    );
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
