import { useState } from "react";
import { sendToAI } from "../services/aiChatService";

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      console.log("📤 Sending to backend:", text);

      const aiReply = await sendToAI(text);

      console.log("📥 AI replied:", aiReply);

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: aiReply }
      ]);
    } catch (err) {
      console.error("❌ AI error:", err);

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: "AI server error." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return { messages, sendMessage, loading };
}
