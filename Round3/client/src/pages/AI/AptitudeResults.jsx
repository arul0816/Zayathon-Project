import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTrophy, FaLink, FaArrowRight, FaHome, FaDownload } from 'react-icons/fa';
import axios from 'axios';
import { BACKENDURL } from '../../Config/Config';
import './AptitudeResults.css';

const AptitudeResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [result, setResult] = useState(location.state?.result || null);
  const [loading, setLoading] = useState(!result);

  // Get result from location state or fetch if resultId provided
  useEffect(() => {
    if (!result && location.state?.resultId) {
      fetchResult(location.state.resultId);
    }
  }, [location.state, result]);

  const fetchResult = async (resultId) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${BACKENDURL}/api/ai/aptitude/${resultId}`,
        { withCredentials: true }
      );
      if (response.data.success) {
        setResult(response.data.result);
      }
    } catch (error) {
      console.error('Error fetching result:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="results-loading">
        <div className="spinner"></div>
        <p>Loading your results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="results-error">
        <h2>No Results Found</h2>
        <p>Please complete the aptitude test first</p>
        <button onClick={() => navigate('/career-ai')} className="btn-primary">
          Take the Test
        </button>
      </div>
    );
  }

  const handleNavigateToCourse = (courseSlug) => {
    navigate(`/course/${courseSlug}`);
  };

  return (
    <div className="aptitude-results">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="results-header"
      >
        <FaTrophy className="trophy-icon" />
        <h1>Your Aptitude Assessment Results</h1>
        <p>Based on our comprehensive analysis</p>
      </motion.div>

      {/* Main Content */}
      <div className="results-container">
        {/* Identified Stream - Primary Result */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="result-card primary"
        >
          <div className="card-header">
            <h2>Your Identified Stream</h2>
            <div className="confidence-badge">
              {result.confidence}% Confidence
            </div>
          </div>

          <div className="stream-display">
            <h3>{result.stream}</h3>
            <div className="confidence-bar">
              <motion.div
                className="confidence-fill"
                initial={{ width: 0 }}
                animate={{ width: `${result.confidence}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </div>
            <p className="confidence-text">
              {result.confidence >= 80
                ? '✓ Strong Match - High Confidence'
                : '◐ Moderate Match - Worth Exploring'}
            </p>
          </div>
        </motion.div>

        {/* Interest Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="result-card"
        >
          <h2>Your Interest Profile</h2>
          <div className="interests-grid">
            {result.interests &&
              result.interests.map((interest, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="interest-badge"
                >
                  {interest}
                </motion.div>
              ))}
          </div>
        </motion.div>

        {/* Recommended Courses */}
        {result.recommendedCourses && result.recommendedCourses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="result-card"
          >
            <h2>Recommended Courses</h2>
            <div className="courses-list">
              {result.recommendedCourses.map((course, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ translateX: 10 }}
                  className="course-item"
                >
                  <div className="course-info">
                    <h4>{course.name || course.title}</h4>
                    <p className="course-category">
                      {course.category || course.stream}
                    </p>
                    {course.description && (
                      <p className="course-description">{course.description}</p>
                    )}
                    {course.duration && (
                      <span className="course-duration">⏱️ {course.duration}</span>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      handleNavigateToCourse(course.slug || course.id)
                    }
                    className="btn-explore"
                  >
                    <FaLink /> Explore
                    <FaArrowRight />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Reasoning/Analysis */}
        {result.reasoning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="result-card"
          >
            <h2>Detailed Analysis</h2>
            <div className="reasoning-box">
              <p>{result.reasoning}</p>
            </div>
          </motion.div>
        )}

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="result-card next-steps"
        >
          <h2>What's Next?</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Explore Courses</h4>
              <p>Click on recommended courses to learn more details</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Find Colleges</h4>
              <p>Discover colleges offering these courses near you</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Chat with AI</h4>
              <p>Ask Gemini AI for personalized guidance</p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="action-buttons"
        >
          <button
            onClick={() => navigate('/courses')}
            className="btn btn-primary"
          >
            <FaLink /> Explore All Courses
          </button>
          <button
            onClick={() => navigate('/gemini-chat')}
            className="btn btn-secondary"
          >
            💬 Ask AI Chatbot
          </button>
          <button onClick={() => navigate('/career-ai')} className="btn btn-outline">
            <FaArrowRight /> Retake Test
          </button>
          <button onClick={() => window.print()} className="btn btn-outline">
            <FaDownload /> Download Results
          </button>
        </motion.div>
      </div>

      {/* Footer Navigation */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate('/')}
        className="btn-home"
      >
        <FaHome /> Back to Home
      </motion.button>
    </div>
  );
};

export default AptitudeResults;
