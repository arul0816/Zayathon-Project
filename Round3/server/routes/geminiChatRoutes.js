import express from "express";
import userAuth from "../middleware/userAuth.js";
import {
  getAllConversations,
  getConversation,
  createConversation,
  sendMessage,
  renameConversation,
  deleteConversation,
  deleteMessage,
} from "../controllers/geminiChatController.js";

const router = express.Router();

// All routes require authentication
router.use(userAuth);

// Get all conversations
router.get("/conversations", getAllConversations);

// Create new conversation
router.post("/conversations", createConversation);

// Get specific conversation
router.get("/conversations/:conversationId", getConversation);

// Send message to conversation
router.post("/conversations/:conversationId/message", sendMessage);

// Rename conversation
router.patch("/conversations/:conversationId/rename", renameConversation);

// Delete conversation
router.delete("/conversations/:conversationId", deleteConversation);

// Delete message from conversation
router.post("/conversations/:conversationId/delete-message", deleteMessage);

export default router;
