/**
 * useDeepResearch Hook
 * Manages API calls to Deep Research Agentic AI
 * Handles multi-turn conversations and state management
 */

import { useState, useCallback, useRef } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/research";

export const useDeepResearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [systemInfo, setSystemInfo] = useState(null);
  const [isServiceAvailable, setIsServiceAvailable] = useState(true);

  const abortControllerRef = useRef(null);

  /**
   * Get comprehensive career guidance
   */
  const getGuidance = useCallback(
    async (query, careerInterests = []) => {
      try {
        setIsLoading(true);
        setError(null);

        // Cancel previous request if still pending
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        const response = await axios.post(
          `${API_BASE}/guidance`,
          {
            query,
            careerInterests,
            conversationId,
          },
          {
            signal: abortControllerRef.current.signal,
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
            timeout: 130000, // 130 seconds to match server timeout
          }
        );

        const { data } = response;

        // Update conversation ID for multi-turn (always sync with backend)
        if (data.conversationId) {
          setConversationId(data.conversationId);
        }

        // Add to message history with all data
        setMessages((prev) => [
          ...prev,
          {
            role: "user",
            content: query,
            timestamp: new Date().toISOString(),
          },
          {
            role: "assistant",
            content: data.guidance || "I couldn't generate a response. Please try again.",
            sources: data.sources || [],
            followupNeeded: data.followupNeeded,
            followupQuestion: data.followupQuestion,
            processingTime: data.processingTime,
            timestamp: data.timestamp,
            isFromFallback: data.isFromFallback,
            systemMessage: data.systemMessage,
          },
        ]);

        setIsServiceAvailable(true);

        return {
          success: true,
          guidance: data.guidance,
          research: data.research,
          sources: data.sources || [],
          followupNeeded: data.followupNeeded,
          followupQuestion: data.followupQuestion,
          processingTime: data.processingTime,
          conversationId: data.conversationId,
          isFromFallback: data.isFromFallback,
        };
      } catch (err) {
        if (err.name === "CanceledError") {
          console.log("Request cancelled");
          return { success: false, cancelled: true };
        }

        // Prefer backend error/message over generic Axios message
        const errorMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Failed to get guidance. Please try again.";

        if (err.response?.status === 503) {
          setIsServiceAvailable(false);
        }

        setError(errorMessage);
        console.error("Guidance error:", errorMessage);

        return {
          success: false,
          error: errorMessage,
        };
      } finally {
        setIsLoading(false);
      }
    },
    [conversationId]
  );

  /**
   * Followup query in existing conversation
   */
  const sendFollowup = useCallback(
    async (query) => {
      if (!conversationId) {
        setError("No active conversation. Start a new guidance request first.");
        return { success: false, error: "No active conversation" };
      }

      return getGuidance(query);
    },
    [conversationId, getGuidance]
  );

  /**
   * Explore multiple career paths
   */
  const exploreCareerPaths = useCallback(async (careerPaths) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.post(`${API_BASE}/explore`, {
        careerPaths,
      }, { withCredentials: true });

      const { data } = response;

      return {
        success: true,
        explorations: data.explorations,
        timestamp: data.timestamp,
      };
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message;
      setError(errorMessage);
      console.error("Exploration error:", errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get conversation history
   */
  const getConversationHistory = useCallback(async (convId) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.get(`${API_BASE}/conversation/${convId}`, { withCredentials: true });
      const { data } = response;

      return {
        success: true,
        history: data.researchHistory,
        query: data.query,
      };
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get research history
   */
  const getResearchHistory = useCallback(async (limit = 10) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.get(`${API_BASE}/history`, {
        params: { limit },
        withCredentials: true,
      });

      const { data } = response;

      return {
        success: true,
        sessions: data.sessions,
        total: data.total,
        pagination: data.pagination,
      };
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Check service health
   */
  const checkHealth = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE}/health`, {
        timeout: 5000,
        withCredentials: true,
      });

      // Service is available in operational or fallback mode
      setIsServiceAvailable(response.data.success !== false);
      if (response.data.deepAI === "fallback_mode" || response.data.deepAI === "unreachable") {
        console.log("⚠️ Deep Research AI in fallback mode - using knowledge base");
      }
      return response.data;
    } catch (err) {
      // Even if health check fails, we can still function with fallback
      console.log("⚠️ Health check failed, but fallback mode is available");
      setIsServiceAvailable(true);
      return {
        success: true,
        deepAI: "fallback_mode",
        error: err.message,
      };
    }
  }, []);

  /**
   * Get system info
   */
  const getSystemInfo = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE}/system-info`, {
        timeout: 5000,
        withCredentials: true,
      });

      setSystemInfo(response.data);
      return response.data;
    } catch (err) {
      console.error("Failed to fetch system info:", err.message);
      return { success: false, error: err.message };
    }
  }, []);

  /**
   * Start new conversation
   */
  const startNewConversation = useCallback(() => {
    setConversationId(null);
    setMessages([]);
    setError(null);
  }, []);

  /**
   * Cancel ongoing request
   */
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return {
    // State
    isLoading,
    error,
    messages,
    conversationId,
    systemInfo,
    isServiceAvailable,

    // Methods
    getGuidance,
    sendFollowup,
    exploreCareerPaths,
    getConversationHistory,
    getResearchHistory,
    checkHealth,
    getSystemInfo,
    startNewConversation,
    cancelRequest,

    // Helpers
    addMessage: (role, content) => {
      setMessages((prev) => [
        ...prev,
        {
          role,
          content,
          timestamp: new Date().toISOString(),
        },
      ]);
    },
    clearError: () => setError(null),
  };
};

export default useDeepResearch;