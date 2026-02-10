import Conversation from "../models/conversationModel.js";
import { askGemini } from "../services/geminiService.js";

// Get all conversations for a user
export const getAllConversations = async (req, res) => {
  try {
    const userId = req.userId;

    const conversations = await Conversation.find({
      userId,
      isArchived: false,
    })
      .select("_id title createdAt updatedAt messages")
      .sort({ updatedAt: -1 })
      .lean();

    // Add preview (first message or last user message)
    const withPreview = conversations.map((conv) => ({
      ...conv,
      preview: conv.messages && conv.messages[0]?.content || "No messages",
    }));

    res.json({
      success: true,
      conversations: withPreview,
    });
  } catch (error) {
    console.error("Get conversations error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch conversations",
    });
  }
};

// Get single conversation with all messages
export const getConversation = async (req, res) => {
  try {
    const userId = req.userId;
    const { conversationId } = req.params;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Get conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch conversation",
    });
  }
};

// Create new conversation
export const createConversation = async (req, res) => {
  try {
    const userId = req.userId;

    const newConversation = new Conversation({
      userId,
      title: "New Chat",
      messages: [],
    });

    await newConversation.save();

    res.status(201).json({
      success: true,
      conversation: newConversation,
    });
  } catch (error) {
    console.error("Create conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create conversation",
    });
  }
};

// Send message and get AI response
export const sendMessage = async (req, res) => {
  try {
    const userId = req.userId;
    const { conversationId } = req.params;
    const { message } = req.body;

    if (!message || !conversationId) {
      return res.status(400).json({
        success: false,
        message: "Message and conversationId required",
      });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    // Add user message
    conversation.messages.push({
      role: "user",
      content: message,
    });

    // Get AI response
    const aiResponse = await askGemini(message);

    // Add AI message
    conversation.messages.push({
      role: "assistant",
      content: aiResponse,
    });

    // Auto-generate title from first message if it's still default
    if (
      conversation.title === "New Chat" &&
      conversation.messages.length === 2
    ) {
      const firstMessage = conversation.messages[0].content;
      // Take first 50 chars as title
      conversation.title = firstMessage.substring(0, 50) + (firstMessage.length > 50 ? "..." : "");
    }

    await conversation.save();

    res.json({
      success: true,
      conversation,
      aiResponse,
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message",
    });
  }
};

// Rename conversation
export const renameConversation = async (req, res) => {
  try {
    const userId = req.userId;
    const { conversationId } = req.params;
    const { newTitle } = req.body;

    if (!newTitle || newTitle.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "New title required",
      });
    }

    const conversation = await Conversation.findOneAndUpdate(
      { _id: conversationId, userId },
      { title: newTitle },
      { new: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Rename conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to rename conversation",
    });
  }
};

// Delete conversation
export const deleteConversation = async (req, res) => {
  try {
    const userId = req.userId;
    const { conversationId } = req.params;

    const conversation = await Conversation.findOneAndDelete({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.json({
      success: true,
      message: "Conversation deleted",
    });
  } catch (error) {
    console.error("Delete conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete conversation",
    });
  }
};

// Delete message from conversation
export const deleteMessage = async (req, res) => {
  try {
    const userId = req.userId;
    const { conversationId, messageIndex } = req.body;

    if (messageIndex === undefined) {
      return res.status(400).json({
        success: false,
        message: "Message index required",
      });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    if (messageIndex < 0 || messageIndex >= conversation.messages.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid message index",
      });
    }

    conversation.messages.splice(messageIndex, 1);
    await conversation.save();

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Delete message error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete message",
    });
  }
};
