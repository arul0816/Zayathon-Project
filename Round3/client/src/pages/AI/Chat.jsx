// client/src/pages/AI/Chat.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaUser, FaPaperPlane, FaPlus, FaTimes } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { BACKENDURL } from '../../Config/Config';

const Chat = ({ isLoggedIn, userData }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      toast.error('Please login to use AI Chat');
      window.location.href = '/login';
    }
  }, [isLoggedIn]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Send message handler
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputMessage.trim()) {
      toast.error('Please type a question');
      return;
    }

    // Add user message to UI
    const userMsg = {
      id: Date.now(),
      text: inputMessage,
      type: 'user'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${BACKENDURL}/api/ai/chat/send`,
        {
          question: inputMessage,
          sessionId: sessionId
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: true
        }
      );

      if (response.data.success) {
        // Set session ID from response
        if (response.data.sessionId) {
          setSessionId(response.data.sessionId);
        }

        // Add bot response
        const botMsg = {
          id: Date.now() + 1,
          text: response.data.response,
          type: 'bot'
        };

        setMessages(prev => [...prev, botMsg]);
      } else {
        // Handle out-of-scope questions
        const botMsg = {
          id: Date.now() + 1,
          text: response.data.error || 'I can only help with education and career-related questions.',
          type: 'info'
        };

        setMessages(prev => [...prev, botMsg]);
        toast.warning('Question out of scope');
      }
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setSessionId('');
    toast.success('New chat started');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <FaRobot className="text-3xl text-blue-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              EduAdvisor AI Chat
            </h1>
          </div>
          <p className="text-gray-600">Ask me anything about courses, colleges, exams, and careers!</p>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-lg shadow-lg h-96 flex flex-col overflow-hidden mb-4"
        >
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <FaRobot className="text-5xl mx-auto mb-3 opacity-30" />
                  <p>Start a conversation!</p>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : msg.type === 'info'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg flex gap-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask your question..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleNewChat}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <FaPlus /> New Chat
          </button>
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800"
        >
          <p className="font-semibold mb-2">💡 How to use:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Ask about specific courses or streams</li>
            <li>Query college information and rankings</li>
            <li>Get exam preparation guidance</li>
            <li>Learn about career paths and job prospects</li>
            <li>Ask about fees, scholarships, and eligibility</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default Chat;
