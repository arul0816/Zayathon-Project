import React, { useState, useEffect, useRef } from "react";
import {
  fetchConversations,
  fetchConversation,
  createNewConversation,
  sendChatMessage,
  renameChat,
  deleteChat,
  deleteMessageFromChat,
} from "../services/geminiChatApi.js";
import "./GeminiChatbot.css";
import LoadingSpinner from "./LoadingSpinner";

export const GeminiChatbot = () => {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Load conversations on mount
  useEffect(() => {
    loadConversations();
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadConversations = async () => {
    try {
      setLoading(true);
      const data = await fetchConversations();
      setConversations(data.conversations || []);

      // If no conversation selected, select the most recent
      if (!currentConversation && data.conversations.length > 0) {
        await openConversation(data.conversations[0]._id);
      }
    } catch (err) {
      setError("Failed to load conversations");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openConversation = async (conversationId) => {
    try {
      setMessagesLoading(true);
      const data = await fetchConversation(conversationId);
      setCurrentConversation(data.conversation);
      setError(null);
    } catch (err) {
      setError("Failed to load conversation");
      console.error(err);
    } finally {
      setMessagesLoading(false);
    }
  };

  const createNewChat = async () => {
    try {
      setLoading(true);
      const data = await createNewConversation();
      setConversations([data.conversation, ...conversations]);
      setCurrentConversation(data.conversation);
      setInputMessage("");
      setError(null);
      setTimeout(() => inputRef.current?.focus(), 100);
    } catch (err) {
      setError("Failed to create conversation");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputMessage.trim()) {
      setError("Please enter a message");
      return;
    }

    if (!currentConversation) {
      setError("No conversation selected");
      return;
    }

    if (!currentConversation._id) {
      setError("Conversation ID is missing");
      return;
    }

    const messageToSend = inputMessage;
    setInputMessage("");

    try {
      setMessagesLoading(true);
      const data = await sendChatMessage(
        currentConversation._id,
        messageToSend
      );
      setCurrentConversation(data.conversation);

      // Update conversations list with new title if auto-generated
      setConversations((prev) =>
        prev.map((conv) =>
          conv._id === data.conversation._id ? data.conversation : conv
        )
      );
    } catch (err) {
      setError(`Failed to send message: ${err.response?.data?.message || err.message}`);
      console.error(err);
      setInputMessage(messageToSend); // Restore message on error
    } finally {
      setMessagesLoading(false);
    }
  };

  const handleRenameChat = async (conversationId, newTitle) => {
    if (!newTitle.trim()) {
      setEditingId(null);
      return;
    }

    try {
      const data = await renameChat(conversationId, newTitle);
      setConversations((prev) =>
        prev.map((conv) =>
          conv._id === conversationId ? data.conversation : conv
        )
      );
      if (currentConversation?._id === conversationId) {
        setCurrentConversation(data.conversation);
      }
      setEditingId(null);
      setEditingTitle("");
    } catch (err) {
      setError("Failed to rename chat");
      console.error(err);
    }
  };

  const handleDeleteChat = async (conversationId) => {
    if (!window.confirm("Delete this conversation?")) return;

    try {
      await deleteChat(conversationId);
      setConversations((prev) =>
        prev.filter((conv) => conv._id !== conversationId)
      );

      if (currentConversation?._id === conversationId) {
        const remainingConversations = conversations.filter(
          (conv) => conv._id !== conversationId
        );
        if (remainingConversations.length > 0) {
          await openConversation(remainingConversations[0]._id);
        } else {
          setCurrentConversation(null);
          await createNewChat();
        }
      }
    } catch (err) {
      setError("Failed to delete chat");
      console.error(err);
    }
  };

  const handleDeleteMessage = async (messageIndex) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      const data = await deleteMessageFromChat(
        currentConversation._id,
        messageIndex
      );
      setCurrentConversation(data.conversation);
    } catch (err) {
      setError("Failed to delete message");
      console.error(err);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="gemini-chatbot-container">
      {/* Sidebar */}
      <div className="chatbot-sidebar">
        <div className="sidebar-header">
          <button className="new-chat-btn" onClick={createNewChat}>
            + New Chat
          </button>
        </div>

        <div className="conversations-list">
          {loading && <LoadingSpinner />}
          {conversations.length === 0 && !loading && (
            <div className="no-conversations">No conversations yet</div>
          )}
          {conversations.map((conv) => (
            <div
              key={conv._id}
              className={`conversation-item ${
                currentConversation?._id === conv._id ? "active" : ""
              }`}
              onClick={() => openConversation(conv._id)}
            >
              {editingId === conv._id ? (
                <input
                  type="text"
                  className="edit-title-input"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  onBlur={() =>
                    handleRenameChat(conv._id, editingTitle)
                  }
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleRenameChat(conv._id, editingTitle);
                    }
                  }}
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <div className="conversation-content">
                  <div className="conversation-title">{conv.title}</div>
                  <div className="conversation-preview">{conv.preview}</div>
                </div>
              )}

              <div className="conversation-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  className="action-btn edit-btn"
                  onClick={() => {
                    setEditingId(conv._id);
                    setEditingTitle(conv.title);
                  }}
                  title="Rename"
                >
                  ✎
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={() => handleDeleteChat(conv._id)}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chatbot-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {!currentConversation ? (
          <div className="empty-state">
            <h2>Start a new conversation</h2>
            <button onClick={createNewChat} className="start-btn">
              New Chat
            </button>
          </div>
        ) : (
          <>
            <div className="messages-container">
              {messagesLoading && currentConversation.messages.length === 0 && (
                <LoadingSpinner />
              )}
              {currentConversation.messages.map((message, index) => (
                <div
                  key={index}
                  className={`message ${message.role === "user" ? "user-message" : "assistant-message"}`}
                >
                  <div className="message-content">
                    <div className="message-text">{message.content}</div>
                    <div className="message-actions">
                      <button
                        className="msg-action-btn copy-btn"
                        onClick={() => copyToClipboard(message.content)}
                        title="Copy"
                      >
                        📋
                      </button>
                      <button
                        className="msg-action-btn delete-btn"
                        onClick={() => handleDeleteMessage(index)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {messagesLoading && currentConversation.messages.length > 0 && (
                <div className="loading-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-area" onSubmit={handleSendMessage}>
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask me anything about careers and education..."
                disabled={messagesLoading}
                className="chat-input"
              />
              <button
                type="submit"
                disabled={messagesLoading || !inputMessage.trim()}
                className="send-btn"
              >
                {messagesLoading ? "..." : "Send"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default GeminiChatbot;
