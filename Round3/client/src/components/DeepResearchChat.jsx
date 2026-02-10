/**
 * DeepResearchChat Component
 * Main interface for AI-powered career research and guidance
 * Integrates with Deep-Research-Agentic-AI system
 */

import React, { useState, useEffect, useRef } from "react";
import useDeepResearch from "../hooks/useDeepResearch";
import "./DeepResearchchat.css";

const DeepResearchChat = ({ userProfile = {} }) => {
  const {
    isLoading,
    error,
    messages,
    conversationId,
    isServiceAvailable,
    getGuidance,
    sendFollowup,
    exploreCareerPaths,
    getResearchHistory,
    checkHealth,
    startNewConversation,
    cancelRequest,
    clearError,
  } = useDeepResearch();

  const [inputQuery, setInputQuery] = useState("");
  const [selectedCareerPaths, setSelectedCareerPaths] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [researchHistory, setResearchHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("chat"); // "chat", "explore", "history"
  const [explorationResults, setExplorationResults] = useState([]);
  const messagesEndRef = useRef(null);

  const commonCareerPaths = [
    "Software Engineering",
    "Data Science",
    "Web Development",
    "AI/Machine Learning",
    "Cybersecurity",
    "Cloud Engineering",
    "DevOps",
    "Mobile Development",
    "IoT",
    "Blockchain",
  ];

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Check service health on mount
  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  // Fetch history when switching to history tab
  useEffect(() => {
    if (activeTab === "history") {
      loadResearchHistory();
    }
  }, [activeTab]);

  const loadResearchHistory = async () => {
    const result = await getResearchHistory(10);
    if (result.success) {
      setResearchHistory(result.sessions);
    }
  };

  const handleSendQuery = async (e) => {
    e.preventDefault();

    if (!inputQuery.trim()) {
      return;
    }

    if (!isServiceAvailable) {
      clearError();
      alert(
        "Deep Research AI service is not available. Please check if it's running on port 8000."
      );
      return;
    }

    const query = inputQuery;
    setInputQuery("");

    // Get user context - safely handle null/undefined userProfile
    const userContext = userProfile?.careerInterests || [];

    const result = await getGuidance(query, userContext);

    if (!result.success && !result.cancelled) {
      clearError();
      alert(result.error || "Failed to get guidance");
    }
  };

  const handleFollowup = async () => {
    if (!inputQuery.trim()) {
      return;
    }

    const query = inputQuery;
    setInputQuery("");

    const result = await sendFollowup(query);
    if (!result.success && !result.cancelled) {
      alert(result.error || "Failed to send followup");
    }
  };

  const handleExploreCareerPaths = async () => {
    if (selectedCareerPaths.length === 0) {
      alert("Please select at least one career path");
      return;
    }

    const result = await exploreCareerPaths(selectedCareerPaths);
    if (result.success) {
      setExplorationResults(result.explorations);
      setActiveTab("results");
    } else {
      alert(result.error || "Failed to explore career paths");
    }
  };

  const toggleCareerPath = (path) => {
    setSelectedCareerPaths((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  const handleNewConversation = () => {
    startNewConversation();
    setInputQuery("");
  };

  return (
    <div className="deep-research-container">
      {/* Header */}
      <div className="research-header">
        <div className="header-content">
          <h1>🧠 Deep Research Career Guidance</h1>
          <p>
            AI-powered research for your career decisions powered by
            Multi-Agent Agentic System
          </p>

          {/* Service Status */}
          <div className={`service-status ${isServiceAvailable ? "online" : "offline"}`}>
            <span className="status-indicator"></span>
            {isServiceAvailable ? "Deep AI Service: Online" : "Deep AI Service: Offline"}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === "chat" ? "active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            💬 Chat
          </button>
          <button
            className={`tab-btn ${activeTab === "explore" ? "active" : ""}`}
            onClick={() => setActiveTab("explore")}
          >
            🔭 Explore Paths
          </button>
          <button
            className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            📚 History
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="research-content">
        {/* Chat Tab */}
        {activeTab === "chat" && (
          <div className="chat-tab active">
            <div className="messages-container">
              {messages.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🚀</div>
                  <h3>Start Your Career Research Journey</h3>
                  <p>
                    Ask anything about careers, education, skill requirements, or your
                    future path
                  </p>
                  <div className="suggested-queries">
                    <p className="suggestion-label">Suggested queries:</p>
                    <button
                      onClick={() =>
                        setInputQuery(
                          "What are the best career options after 12th for IT field?"
                        )
                      }
                      className="suggestion-btn"
                    >
                      IT Career Paths
                    </button>
                    <button
                      onClick={() =>
                        setInputQuery(
                          "How to become a Data Scientist? What skills are needed?"
                        )
                      }
                      className="suggestion-btn"
                    >
                      Data Science Guide
                    </button>
                    <button
                      onClick={() =>
                        setInputQuery(
                          "Best colleges for engineering in India and entrance exams to prepare"
                        )
                      }
                      className="suggestion-btn"
                    >
                      College Recommendations
                    </button>
                  </div>
                </div>
              ) : (
                <div className="messages-list">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`message message-${msg.role}`}>
                      <div className="message-avatar">
                        {msg.role === "user" ? "👤" : "🤖"}
                      </div>
                      <div className="message-content">
                        <div className="message-text">{msg.content}</div>

                        {/* Sources */}
                        {msg.sources && msg.sources.length > 0 && (
                          <div className="message-sources">
                            <details>
                              <summary>📚 Sources ({msg.sources.length})</summary>
                              {msg.sources.map((source, sidx) => (
                                <div key={sidx} className="source-item">
                                  <span className="source-name">{source.source}</span>
                                  <span className="source-relevance">
                                    {(source.relevance * 100).toFixed(0)}% relevant
                                  </span>
                                </div>
                              ))}
                            </details>
                          </div>
                        )}

                        {/* Followup Question */}
                        {msg.followupNeeded && msg.followupQuestion && (
                          <div className="followup-suggestion">
                            <strong>💡 Follow-up question:</strong> {msg.followupQuestion}
                          </div>
                        )}

                        {/* Processing Time */}
                        {msg.processingTime && (
                          <div className="message-meta">
                            ⏱️ Processed in {msg.processingTime.toFixed(2)}s
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {isLoading && (
                    <div className="message message-system">
                      <div className="loading-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <div className="message-text">AI is researching your query...</div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="input-area">
              {error && (
                <div className="error-banner">
                  <p>⚠️ {error}</p>
                  <button onClick={clearError}>✕</button>
                </div>
              )}

              <form onSubmit={conversationId ? handleFollowup : handleSendQuery}>
                <div className="input-wrapper">
                  <textarea
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Ask about careers, education, skills, future paths..."
                    disabled={isLoading}
                    rows="3"
                  />
                  <div className="input-actions">
                    <button
                      type="submit"
                      disabled={isLoading || !inputQuery.trim() || !isServiceAvailable}
                      className="send-btn"
                    >
                      {isLoading ? "🔄 Processing..." : "📤 Send"}
                    </button>
                    {isLoading && (
                      <button
                        type="button"
                        onClick={cancelRequest}
                        className="cancel-btn"
                      >
                        ❌ Cancel
                      </button>
                    )}
                    {conversationId && (
                      <button
                        type="button"
                        onClick={handleNewConversation}
                        className="new-btn"
                      >
                        ✨ New
                      </button>
                    )}
                  </div>
                </div>
              </form>

              {conversationId && (
                <div className="conversation-info">
                  Conversation ID: <code>{conversationId.slice(0, 15)}...</code>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Explore Paths Tab */}
        {activeTab === "explore" && (
          <div className="explore-tab active">
            <div className="explore-content">
              <h2>Explore Multiple Career Paths</h2>
              <p>Select career paths to explore and compare guidance</p>

              <div className="career-selection">
                {commonCareerPaths.map((path) => (
                  <label key={path} className="career-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedCareerPaths.includes(path)}
                      onChange={() => toggleCareerPath(path)}
                      disabled={isLoading}
                    />
                    <span className="checkbox-label">{path}</span>
                  </label>
                ))}
              </div>

              <button
                onClick={handleExploreCareerPaths}
                disabled={isLoading || selectedCareerPaths.length === 0}
                className="explore-btn"
              >
                {isLoading ? "🔄 Exploring..." : "🔍 Explore Selected Paths"}
              </button>

              {/* Results */}
              {explorationResults.length > 0 && (
                <div className="exploration-results">
                  <h3>Exploration Results</h3>
                  {explorationResults.map((result, idx) => (
                    <div key={idx} className="result-card">
                      <h4>{selectedCareerPaths[idx]}</h4>
                      <div className="result-content">{result.enhanced}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div className="history-tab active">
            <div className="history-content">
              <h2>Research History</h2>

              {researchHistory.length === 0 ? (
                <div className="empty-state">
                  <p>No research history yet. Start exploring!</p>
                </div>
              ) : (
                <div className="history-list">
                  {researchHistory.map((session) => (
                    <div key={session._id} className="history-item">
                      <div className="history-query">{session.query}</div>
                      <div className="history-meta">
                        <span className="history-date">
                          {new Date(session.timestamp).toLocaleDateString()}
                        </span>
                        {session.userContext?.careerInterests?.length > 0 && (
                          <span className="history-interests">
                            {session.userContext.careerInterests.join(", ")}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeepResearchChat;
