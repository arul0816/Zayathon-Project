import React from "react";
import GeminiChatbot from "../components/GeminiChatbot";
import ScrollToTop from "../components/ScrollToTop";

const GeminiChat = () => {
  return (
    <div className="gemini-chat-page">
      <ScrollToTop />
      <GeminiChatbot />
    </div>
  );
};

export default GeminiChat;
