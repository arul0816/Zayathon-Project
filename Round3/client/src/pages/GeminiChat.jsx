import React, { useState, useContext } from "react";
import GeminiChatbot from "../components/GeminiChatbot";
import DeepResearchChat from "../components/DeepResearchChat";
import ScrollToTop from "../components/ScrollToTop";
import { AppContext } from "../context/AppContext";

const GeminiChat = () => {
  const [activeTab, setActiveTab] = useState("gemini");
  const { USERDATA } = useContext(AppContext);

  return (
    <div className="gemini-chat-page bg-gradient-to-br from-slate-900 via-slate-800 to-black min-h-screen pt-20">
      <ScrollToTop />
      
      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 mb-8 border-b border-white/10">
          <button
            onClick={() => setActiveTab("gemini")}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === "gemini"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            Gemini Chat
          </button>
          <button
            onClick={() => setActiveTab("deep-research")}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === "deep-research"
                ? "text-violet-400 border-b-2 border-violet-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            Deep Research
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === "gemini" && <GeminiChatbot />}
        {activeTab === "deep-research" && <DeepResearchChat userProfile={USERDATA} />}
      </div>
    </div>
  );
};

export default GeminiChat;
