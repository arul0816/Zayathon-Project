import React, { useContext, useEffect } from "react";
import DeepResearchChat from "../components/DeepResearchchat";
import ScrollToTop from "../components/ScrollToTop";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const DeepResearch = () => {
  const { USERDATA, isLoggedIn, loading } = useContext(AppContext);
  const navigate = useNavigate();

  // Protect Deep Research route behind authentication
  useEffect(() => {
    // Only redirect after initial auth check completes
    if (!loading && isLoggedIn === false) {
      navigate("/login");
    }
  }, [isLoggedIn, loading, navigate]);

  return (
    <div className="deep-research-page min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black pt-20 pb-10">
      <ScrollToTop />
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 mb-3">
            Deep Research Assistant
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Get comprehensive, AI-powered research-backed career guidance powered by multi-agent AI system
          </p>
        </div>
      </div>

      {/* Main Content */}
      {!loading && isLoggedIn && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DeepResearchChat userProfile={USERDATA} />
        </div>
      )}
    </div>
  );
};

export default DeepResearch;