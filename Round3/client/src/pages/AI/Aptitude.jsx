// client/src/pages/AI/Aptitude.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaArrowRight, FaArrowLeft, FaCheck, FaHistory, FaLightbulb } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { BACKENDURL } from '../../Config/Config';

const CONFIDENCE_THRESHOLD = 0.8; // 80% confidence required

const Aptitude = ({ isLoggedIn, userData }) => {
  const navigate = useNavigate();
  const [currentPhase, setCurrentPhase] = useState('welcome');
  const [phase1Answers, setPhase1Answers] = useState([]);
  const [phase2Answers, setPhase2Answers] = useState([]);
  const [interestProfile, setInterestProfile] = useState([]);
  const [identifiedStream, setIdentifiedStream] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [phase1Confidence, setPhase1Confidence] = useState(0);
  const [phase2Confidence, setPhase2Confidence] = useState(0);
  const [resultId, setResultId] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [followupRound, setFollowupRound] = useState(0);

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      toast.error('Please login to take the aptitude test');
      window.location.href = '/login';
    }
  }, [isLoggedIn]);

  // Phase 1 Questions
  const phase1Questions = [
    {
      id: 1,
      question: "When solving a complex problem, you prefer to:",
      options: [
        { text: "Break it down into logical steps", value: "analytical" },
        { text: "Think outside the box", value: "creative" },
        { text: "Work with hands-on solutions", value: "practical" }
      ]
    },
    {
      id: 2,
      question: "In group work, you tend to:",
      options: [
        { text: "Lead and coordinate the team", value: "social" },
        { text: "Focus on technical aspects", value: "technical" },
        { text: "Work independently on tasks", value: "practical" }
      ]
    },
    {
      id: 3,
      question: "You find most satisfaction in:",
      options: [
        { text: "Understanding how things work", value: "analytical" },
        { text: "Creating something new", value: "creative" },
        { text: "Building practical solutions", value: "practical" }
      ]
    },
    {
      id: 4,
      question: "Your learning style is more:",
      options: [
        { text: "Theory and concepts", value: "theoretical" },
        { text: "Hands-on experiments", value: "practical" },
        { text: "Real-world applications", value: "practical" }
      ]
    },
    {
      id: 5,
      question: "At school/college, you enjoyed most:",
      options: [
        { text: "Maths and logical subjects", value: "analytical" },
        { text: "Science practical labs", value: "practical" },
        { text: "Language and literature", value: "creative" }
      ]
    }
  ];

  // Phase 1 Followup Questions - More specific to boost confidence
  const phase1FollowupQuestions = [
    {
      id: 'f1',
      question: "When faced with a new technology, you prefer to:",
      options: [
        { text: "Understand the underlying principles first", value: "analytical" },
        { text: "Jump in and experiment", value: "practical" },
        { text: "Use it creatively to solve problems", value: "creative" }
      ]
    },
    {
      id: 'f2',
      question: "Your ideal work environment involves:",
      options: [
        { text: "Research and analysis", value: "analytical" },
        { text: "Hands-on development and building", value: "practical" },
        { text: "Novel ideas and innovation", value: "creative" }
      ]
    },
    {
      id: 'f3',
      question: "In your education, you performed best in:",
      options: [
        { text: "Subjects requiring logical thinking", value: "analytical" },
        { text: "Subjects with practical applications", value: "practical" },
        { text: "Subjects involving creativity and expression", value: "creative" }
      ]
    }
  ];

  // Phase 2 Followup Questions - More specific stream refinement
  const phase2FollowupQuestions = [
    {
      id: 'f1',
      question: "Which appeals most to your future aspirations?",
      options: [
        { text: "Developing AI and machine learning", streamHint: "Technology" },
        { text: "Pharmaceutical or medical research", streamHint: "Biology/Health" },
        { text: "Aerospace or structural engineering", streamHint: "Science" },
        { text: "Financial planning and investment", streamHint: "Commerce" },
        { text: "Journalism or content creation", streamHint: "Arts/Humanities" }
      ]
    },
    {
      id: 'f2',
      question: "Where do you see yourself in 10 years?",
      options: [
        { text: "Leading a tech startup", streamHint: "Technology" },
        { text: "Running a medical practice", streamHint: "Biology/Health" },
        { text: "Pioneering scientific discovery", streamHint: "Science" },
        { text: "Managing a major corporation", streamHint: "Commerce" },
        { text: "Influencing society through media", streamHint: "Arts/Humanities" }
      ]
    }
  ];

  // Phase 2 Questions
  const phase2Questions = [
    {
      id: 1,
      question: "Which appeals to you most?",
      options: [
        { text: "Designing and building bridges", streamHint: "Science" },
        { text: "Writing creative content", streamHint: "Arts/Humanities" },
        { text: "Managing finances", streamHint: "Commerce" },
        { text: "Performing surgery", streamHint: "Biology/Health" },
        { text: "Coding software applications", streamHint: "Technology" }
      ]
    },
    {
      id: 2,
      question: "Your dream job involves:",
      options: [
        { text: "Working with cutting-edge technology", streamHint: "Technology" },
        { text: "Helping patients or people", streamHint: "Biology/Health" },
        { text: "Running a business", streamHint: "Commerce" },
        { text: "Conducting scientific research", streamHint: "Science" },
        { text: "Creating art or media", streamHint: "Arts/Humanities" }
      ]
    },
    {
      id: 3,
      question: "If you had to choose, you'd prefer:",
      options: [
        { text: "Lab work and experimentation", streamHint: "Science" },
        { text: "Programming and development", streamHint: "Technology" },
        { text: "Counseling and social work", streamHint: "Biology/Health" },
        { text: "Accounting and finance", streamHint: "Commerce" },
        { text: "Teaching or communication", streamHint: "Arts/Humanities" }
      ]
    }
  ];

  // Handle Phase 1 Answer
  const handlePhase1Answer = (value) => {
    const newAnswers = [...phase1Answers];
    newAnswers[currentQuestion] = { questionId: phase1Questions[currentQuestion].id, selected: value };
    setPhase1Answers(newAnswers);
  };

  // Handle Phase 1 Next
  const handlePhase1Next = async () => {
    if (currentQuestion < phase1Questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit Phase 1
      setIsLoading(true);
      try {
        const response = await axios.post(
          `${BACKENDURL}/api/ai/aptitude/phase1`,
          { answers: phase1Answers },
          { withCredentials: true }
        );

        if (response.data.success) {
          const conf = response.data.confidence || 0;
          setPhase1Confidence(conf);
          setInterestProfile(response.data.interestProfile);

          if (conf >= CONFIDENCE_THRESHOLD) {
            // Confidence is sufficient, move to phase 2
            setCurrentPhase('phase2');
            setCurrentQuestion(0);
            setPhase2Answers([]);
            setFollowupRound(0);
            toast.success(`Great! High confidence (${Math.round(conf * 100)}%). Moving to next phase...`);
          } else {
            // Confidence is low, ask followup questions
            setCurrentPhase('phase1-followup');
            setCurrentQuestion(0);
            setFollowupRound(1);
            toast(`📊 Need more insights (${Math.round(conf * 100)}% confidence). Let's ask some followup questions...`);
          }
        } else {
          toast.error('Failed to process Phase 1');
        }
      } catch (error) {
        console.error('Phase 1 error:', error);
        toast.error('Error processing answers');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Phase 1 Followup Answer
  const handlePhase1FollowupAnswer = (value) => {
    const newAnswers = [...phase1Answers];
    newAnswers.push({ questionId: phase1FollowupQuestions[currentQuestion].id, selected: value });
    setPhase1Answers(newAnswers);
  };

  // Handle Phase 1 Followup Next
  const handlePhase1FollowupNext = async () => {
    if (currentQuestion < phase1FollowupQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Resubmit Phase 1 with followup answers
      setIsLoading(true);
      try {
        const response = await axios.post(
          `${BACKENDURL}/api/ai/aptitude/phase1`,
          { answers: phase1Answers },
          { withCredentials: true }
        );

        if (response.data.success) {
          const conf = response.data.confidence || 0;
          setPhase1Confidence(conf);
          setInterestProfile(response.data.interestProfile);

          if (conf >= CONFIDENCE_THRESHOLD) {
            setCurrentPhase('phase2');
            setCurrentQuestion(0);
            setPhase2Answers([]);
            setFollowupRound(0);
            toast.success(`Confidence improved to ${Math.round(conf * 100)}%. Moving to next phase...`);
          } else {
            // Still low confidence, show message but allow proceeding
            toast(`⚠️ Current confidence: ${Math.round(conf * 100)}%. Proceeding with best match...`);
            setCurrentPhase('phase2');
            setCurrentQuestion(0);
            setPhase2Answers([]);
            setFollowupRound(0);
          }
        }
      } catch (error) {
        console.error('Phase 1 followup error:', error);
        toast.error('Error processing followup answers');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Phase 2 Followup Answer
  const handlePhase2FollowupAnswer = (option) => {
    const newAnswers = [...phase2Answers];
    newAnswers.push({
      questionId: phase2FollowupQuestions[currentQuestion].id,
      selected: option.text,
      streamHint: option.streamHint
    });
    setPhase2Answers(newAnswers);
  };

  // Handle Phase 2 Followup Next
  const handlePhase2FollowupNext = async () => {
    if (currentQuestion < phase2FollowupQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Resubmit Phase 2 with followup answers
      setIsLoading(true);
      try {
        const response = await axios.post(
          `${BACKENDURL}/api/ai/aptitude/phase2`,
          { interestProfile, answers: phase2Answers },
          { withCredentials: true }
        );

        if (response.data.success) {
          const conf = response.data.confidence || 0;
          setPhase2Confidence(conf);
          setIdentifiedStream(response.data.identifiedStream);
          setConfidence(conf);
          setCurrentPhase('phase3');
          setCurrentQuestion(0);
          setFollowupRound(0);
          toast.success(`Analysis refined to ${Math.round(conf * 100)}% confidence. Preparing results...`);
        }
      } catch (error) {
        console.error('Phase 2 followup error:', error);
        toast.error('Error processing followup answers');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Phase 2 Answer - Properly structure the data
  const handlePhase2Answer = (option) => {
    const newAnswers = [...phase2Answers];
    newAnswers[currentQuestion] = {
      questionId: phase2Questions[currentQuestion].id,
      selected: option.text,
      streamHint: option.streamHint
    };
    setPhase2Answers(newAnswers);
  };
  const handlePhase2Next = async () => {
    if (currentQuestion < phase2Questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit Phase 2
      setIsLoading(true);
      try {
        const response = await axios.post(
          `${BACKENDURL}/api/ai/aptitude/phase2`,
          { interestProfile, answers: phase2Answers },
          { withCredentials: true }
        );

        if (response.data.success) {
          const conf = response.data.confidence || 0;
          setPhase2Confidence(conf);
          setIdentifiedStream(response.data.identifiedStream);
          setConfidence(conf);

          if (conf >= CONFIDENCE_THRESHOLD) {
            // Confidence is sufficient, move to final submission
            setCurrentPhase('phase3');
            setCurrentQuestion(0);
            setFollowupRound(0);
            toast.success(`Excellent! High confidence (${Math.round(conf * 100)}%). Preparing results...`);
          } else {
            // Confidence is low, ask followup questions
            setCurrentPhase('phase2-followup');
            setCurrentQuestion(0);
            setFollowupRound(1);
            toast(`📊 Need better clarity (${Math.round(conf * 100)}% confidence). Let's refine the analysis...`);
          }
        } else {
          toast.error('Failed to process Phase 2');
        }
      } catch (error) {
        console.error('Phase 2 error:', error);
        toast.error('Error processing answers');
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Final Submission
  const handleFinalSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${BACKENDURL}/api/ai/aptitude/phase3/submit`,
        { interestProfile, stream: identifiedStream, confidence },
        { withCredentials: true }
      );

      if (response.data.success) {
        setResultId(response.data.resultId);
        // Navigate to AptitudeResults page with result data
        navigate('/aptitude-results', {
          state: {
            result: {
              stream: response.data.stream || identifiedStream,
              confidence: response.data.confidence || Math.round(confidence * 100),
              interests: response.data.interests || interestProfile,
              recommendedCourses: response.data.recommendedCourses || [],
              reasoning: response.data.reasoning || ''
            },
            resultId: response.data.resultId
          }
        });
        toast.success('Aptitude test completed successfully!');
      } else {
        toast.error(response.data.message || 'Failed to save results');
      }
    } catch (error) {
      console.error('Final submission error:', error);
      toast.error(error.response?.data?.message || 'Error saving results');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Start Test
  const handleStartTest = () => {
    setCurrentPhase('phase1');
    setCurrentQuestion(0);
    setPhase1Answers([]);
  };

  // Handle View History
  const handleViewHistory = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${BACKENDURL}/api/ai/aptitude/history`,
        { withCredentials: true }
      );

      if (response.data.success) {
        setHistory(response.data.history);
        setCurrentPhase('history');
      }
    } catch (error) {
      console.error('History error:', error);
      toast.error('Failed to load history');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Back
  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      setCurrentPhase('welcome');
      setPhase1Answers([]);
      setPhase2Answers([]);
      setInterestProfile([]);
      setIdentifiedStream('');
      setConfidence(0);
    }
  };

  // Welcome Screen
  if (currentPhase === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <FaRobot className="text-4xl text-purple-600" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Aptitude Test
              </h1>
            </div>
            <p className="text-gray-600 text-lg">Discover your ideal career path through a scientific analysis of your interests</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {/* Test Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { phase: "1", title: "Interest Analysis", time: "5 mins" },
                { phase: "2", title: "Stream Identification", time: "3 mins" },
                { phase: "3", title: "Course Recommendations", time: "2 mins" }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-lg p-4 shadow-md text-center"
                >
                  <div className="text-2xl font-bold text-purple-600 mb-2">{item.phase}</div>
                  <div className="font-semibold mb-1">{item.title}</div>
                  <div className="text-sm text-gray-500">{item.time}</div>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleStartTest}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
              >
                Start Aptitude Test
              </button>

              <button
                onClick={handleViewHistory}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-white border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition disabled:opacity-50"
              >
                <FaHistory /> View Your History
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-6">
              <p className="text-sm text-purple-900">
                This test is designed to help you understand your strengths, interests, and ideal career path based on scientifically-backed aptitude analysis.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Phase 1
  if (currentPhase === 'phase1') {
    const q = phase1Questions[currentQuestion];
    const answered = phase1Answers[currentQuestion];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
              <span>Phase 1 - Interest Analysis</span>
              <span>{currentQuestion + 1} / {phase1Questions.length}</span>
            </div>
            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / phase1Questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800">{q.question}</h2>

            <div className="space-y-3 mb-6">
              {q.options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handlePhase1Answer(option.value)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-lg border-2 transition text-left font-medium ${
                    answered?.selected === option.value
                      ? 'border-purple-600 bg-purple-50 text-purple-900'
                      : 'border-gray-200 bg-white text-gray-800 hover:border-purple-300'
                  }`}
                >
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handlePhase1Next}
              disabled={!answered || isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              {currentQuestion === phase1Questions.length - 1 ? 'Continue to Phase 2' : 'Next'} <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2
  if (currentPhase === 'phase2') {
    const q = phase2Questions[currentQuestion];
    const answered = phase2Answers[currentQuestion];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
              <span>Phase 2 - Stream Identification</span>
              <span>{currentQuestion + 1} / {phase2Questions.length}</span>
            </div>
            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / phase2Questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800">{q.question}</h2>

            <div className="space-y-3 mb-6">
              {q.options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handlePhase2Answer(option)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-lg border-2 transition text-left font-medium ${
                    answered?.selected === option.text
                      ? 'border-purple-600 bg-purple-50 text-purple-900'
                      : 'border-gray-200 bg-white text-gray-800 hover:border-purple-300'
                  }`}
                >
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handlePhase2Next}
              disabled={!answered || isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              {currentQuestion === phase2Questions.length - 1 ? 'See Results' : 'Next'} <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 1 Followup
  if (currentPhase === 'phase1-followup') {
    const q = phase1FollowupQuestions[currentQuestion];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
              <span>Phase 1 - Followup Questions (Building Confidence)</span>
              <span>{currentQuestion + 1} / {phase1FollowupQuestions.length}</span>
            </div>
            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / phase1FollowupQuestions.length) * 100}%` }}
              />
            </div>
            <p className="text-xs text-purple-600 mt-2 font-semibold">
              <FaLightbulb className="inline mr-1" /> We're gathering more insights to give you the most accurate results
            </p>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800">{q.question}</h2>

            <div className="space-y-3 mb-6">
              {q.options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handlePhase1FollowupAnswer(option.value)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-lg border-2 transition text-left font-medium ${
                    phase1Answers.some(a => a.selected === option.value && a.questionId === q.id)
                      ? 'border-purple-600 bg-purple-50 text-purple-900'
                      : 'border-gray-200 bg-white text-gray-800 hover:border-purple-300'
                  }`}
                >
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handlePhase1FollowupNext}
              disabled={!phase1Answers.some(a => a.questionId === q.id) || isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              {currentQuestion === phase1FollowupQuestions.length - 1 ? 'Continue to Phase 2' : 'Next'} <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2 Followup
  if (currentPhase === 'phase2-followup') {
    const q = phase2FollowupQuestions[currentQuestion];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
              <span>Phase 2 - Refinement Questions (Optimizing Analysis)</span>
              <span>{currentQuestion + 1} / {phase2FollowupQuestions.length}</span>
            </div>
            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / phase2FollowupQuestions.length) * 100}%` }}
              />
            </div>
            <p className="text-xs text-purple-600 mt-2 font-semibold">
              <FaLightbulb className="inline mr-1" /> These detailed questions help us narrow down the best stream for you
            </p>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800">{q.question}</h2>

            <div className="space-y-3 mb-6">
              {q.options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handlePhase2FollowupAnswer(option)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-lg border-2 transition text-left font-medium ${
                    phase2Answers.some(a => a.selected === option.text && a.questionId === q.id)
                      ? 'border-purple-600 bg-purple-50 text-purple-900'
                      : 'border-gray-200 bg-white text-gray-800 hover:border-purple-300'
                  }`}
                >
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handlePhase2FollowupNext}
              disabled={!phase2Answers.some(a => a.questionId === q.id) || isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              {currentQuestion === phase2FollowupQuestions.length - 1 ? 'See Results' : 'Next'} <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (currentPhase === 'phase3') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-2xl font-bold mb-4">Your Results</h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Identified Stream</p>
                <p className="text-2xl font-bold text-purple-600">{identifiedStream}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Match Confidence</p>
                <div className="w-full h-4 bg-gray-300 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence * 100}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <p className="mt-2 font-semibold text-gray-800">{Math.round(confidence * 100)}%</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Interest Profile</p>
                <div className="flex flex-wrap gap-2">
                  {interestProfile.map((trait, idx) => (
                    <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handleFinalSubmit}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              <FaCheck /> See Recommended Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 3 - Results Preview and Confirmation
  if (currentPhase === 'phase3') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 pb-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-lg p-6 mb-4"
          >
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Your Assessment Summary</h2>

            <div className="space-y-6">
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-600 mb-2">Identified Stream</p>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  {identifiedStream}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-3">Match Confidence</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-4 bg-gray-300 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${confidence * 100}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                  <p className="font-bold text-lg text-gray-800 w-16 text-right">{Math.round(confidence * 100)}%</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {confidence >= CONFIDENCE_THRESHOLD
                    ? '✓ Excellent match - High confidence recommendation'
                    : '◐ Good match - Recommended to explore'}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-3">Your Interest Profile</p>
                <div className="flex flex-wrap gap-2">
                  {interestProfile.map((trait, idx) => (
                    <span key={idx} className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 rounded-full text-sm font-medium">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <FaArrowLeft /> Back
            </button>

            <button
              onClick={handleFinalSubmit}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              <FaCheck /> View Detailed Results
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Aptitude;
