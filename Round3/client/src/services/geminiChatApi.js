import axios from "axios";

const API_BASE = "http://localhost:5000/api/gemini-chat";

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

// Get all conversations
export const fetchConversations = async () => {
  try {
    const response = await api.get("/conversations");
    return response.data;
  } catch (error) {
    console.error("Error fetching conversations:", error);
    throw error;
  }
};

// Get specific conversation
export const fetchConversation = async (conversationId) => {
  try {
    const response = await api.get(`/conversations/${conversationId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching conversation:", error);
    throw error;
  }
};

// Create new conversation
export const createNewConversation = async () => {
  try {
    const response = await api.post("/conversations");
    return response.data;
  } catch (error) {
    console.error("Error creating conversation:", error);
    throw error;
  }
};

// Send message to conversation
export const sendChatMessage = async (conversationId, message) => {
  try {
    if (!conversationId) {
      throw new Error("Conversation ID is required");
    }
    if (!message || !message.trim()) {
      throw new Error("Message cannot be empty");
    }

    const payload = { message: message.trim() };
    console.log("📤 Sending message:", { conversationId, payload });

    const response = await api.post(
      `/conversations/${conversationId}/message`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Error sending message:", error.response?.data || error.message);
    throw error;
  }
};

// Rename conversation
export const renameChat = async (conversationId, newTitle) => {
  try {
    const response = await api.patch(
      `/conversations/${conversationId}/rename`,
      { newTitle }
    );
    return response.data;
  } catch (error) {
    console.error("Error renaming conversation:", error);
    throw error;
  }
};

// Delete conversation
export const deleteChat = async (conversationId) => {
  try {
    const response = await api.delete(`/conversations/${conversationId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting conversation:", error);
    throw error;
  }
};

// Delete message from conversation
export const deleteMessageFromChat = async (conversationId, messageIndex) => {
  try {
    const response = await api.post(
      `/conversations/${conversationId}/delete-message`,
      { messageIndex }
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting message:", error);
    throw error;
  }
};

export default api;
