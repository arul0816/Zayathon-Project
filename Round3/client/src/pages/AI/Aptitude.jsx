import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaRobot,
  FaArrowRight,
  FaArrowLeft,
  FaCheck,
  FaLightbulb,
  FaUserGraduate,
  FaTrophy,
  FaChartLine,
  FaBook,
  FaBullseye,
  FaSpinner
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { BACKENDURL } from '../../Config/Config';

/* ========== CONSTANTS & CONFIG ========== */

const CONFIDENCE_THRESHOLD = 0.75;
const PHASE_DELAY = 300; // Animation delay

// Import question bank from backend service
const QUESTION_BANK = window.__QUESTION_BANK__ || {};

const FLOW = {
  AFTER_10: 'after_10th',
  AFTER_12: 'after_12th'
};

const PHASES = {
  after_10th: ['phase1', 'phase2', 'phase3'],
  after_12th: ['profile_check', 'phase1', 'phase2', 'phase3']
};

// Career field metadata
const CAREER_FIELDS_METADATA = {
  engineering: {
    name: '🏗️ Engineering / Technology',
    icon: '⚙️',
    description: 'Design, build, and innovate technological solutions',
    phase2Groups: ['Computer/IT', 'Core Engineering', 'Applied Sciences', 'Polytechnic'],
    phase3Courses: ['Computer Science', 'AI & Data Science', 'Cyber Security', 'Mechanical', 'Civil', 'Electrical'],
    strengths: ['Problem-solving', 'Logical thinking', 'Technical skills'],
    whySuitsYou: 'Your analytical approach and technical aptitude align perfectly with engineering demands.'
  },
  medical: {
    name: '⚕️ Medical / Health Sciences',
    icon: '🏥',
    description: 'Diagnose, treat, and advance human health',
    phase2Groups: ['MBBS', 'Nursing', 'Allied Health', 'Pharmacy'],
    phase3Courses: ['MBBS', 'Nursing', 'Physiotherapy', 'Pharmacy', 'Dental Science', 'Biotech'],
    strengths: ['Scientific aptitude', 'Compassion', 'Precision'],
    whySuitsYou: 'Your care for people and strong scientific foundation make healthcare your ideal path.'
  },
  commerce: {
    name: '💼 Commerce / Finance',
    icon: '💰',
    description: 'Manage business, finance, and economic development',
    phase2Groups: ['B.Com', 'BBA', 'CA/CS', 'Economics'],
    phase3Courses: ['B.Com', 'BBA', 'CA', 'CS', 'Accountancy', 'Financial Analysis'],
    strengths: ['Numerical aptitude', 'Business insight', 'Management'],
    whySuitsYou: 'Your financial acumen and business mindset position you for success in commerce.'
  },
  arts: {
    name: '🎨 Arts / Humanities',
    icon: '✍️',
    description: 'Express creativity and explore human culture',
    phase2Groups: ['Fine Arts', 'Literature', 'Media', 'Philosophy'],
    phase3Courses: ['Fine Arts', 'Literature', 'Journalism', 'Philosophy', 'History', 'Design'],
    strengths: ['Creativity', 'Communication', 'Critical thinking'],
    whySuitsYou: 'Your creative expression and communication skills thrive in humanities.'
  },
  law: {
    name: '⚖️ Law & Legal',
    icon: '📜',
    description: 'Ensure justice and provide legal expertise',
    phase2Groups: ['BA LLB', 'LLB', 'Judiciary', 'Corporate Law'],
    phase3Courses: ['BA LLB', 'LLB', 'Constitutional Law', 'Corporate Law', 'Criminal Law', 'Judicial Services'],
    strengths: ['Logical reasoning', 'Ethics', 'Communication'],
    whySuitsYou: 'Your strong reasoning and ethical values make law a natural choice.'
  },
  research: {
    name: '🔬 Research & Science',
    icon: '🧪',
    description: 'Advance knowledge through scientific inquiry',
    phase2Groups: ['Pure Science', 'Applied Research', 'Technology Research'],
    phase3Courses: ['Physics', 'Chemistry', 'Biology', 'Environmental Science', 'PhD Programs'],
    strengths: ['Curiosity', 'Analytical thinking', 'Patience'],
    whySuitsYou: 'Your inquisitive nature and scientific mindset drive discovery.'
  },
  management: {
    name: '📊 Management & Leadership',
    icon: '👥',
    description: 'Lead teams and drive organizational success',
    phase2Groups: ['MBA', 'BBA', 'Hotel Management', 'Event Management'],
    phase3Courses: ['MBA', 'BBA', 'Entrepreneurship', 'Hotel Management', 'Business Analytics'],
    strengths: ['Leadership', 'Decision-making', 'Strategic thinking'],
    whySuitsYou: 'Your leadership qualities and strategic vision position you as a natural leader.'
  }
};


/* ========== UTILITY FUNCTIONS ========== */

/**
 * Calculate scores based on answers
 * Formula: (Interest × 0.4) + (Aptitude × 0.4) + (Personality × 0.2)
 */
const calculateFieldScores = (answers, questions) => {
  const scoreBreakdown = {};
  
  answers.forEach((answer, index) => {
    if (!answer) return;
    const question = questions[index];
    if (!question) return;

    const weights = answer.weight || {};
    const questionWeight = question.weight || 1;
    
    Object.entries(weights).forEach(([field, score]) => {
      if (!scoreBreakdown[field]) {
        scoreBreakdown[field] = { interest: 0, aptitude: 0, personality: 0, raw: 0 };
      }
      
      const adjustedScore = score * questionWeight;
      if (question.type === 'interest') {
        scoreBreakdown[field].interest += adjustedScore;
      } else if (question.type === 'aptitude') {
        scoreBreakdown[field].aptitude += adjustedScore;
      } else if (question.type === 'personality') {
        scoreBreakdown[field].personality += adjustedScore;
      }
      scoreBreakdown[field].raw += adjustedScore;
    });
  });

  // Normalize scores using the formula
  const finalScores = {};
  Object.entries(scoreBreakdown).forEach(([field, breakdown]) => {
    const normalized = (breakdown.interest * 0.4) + (breakdown.aptitude * 0.4) + (breakdown.personality * 0.2);
    finalScores[field] = {
      final: normalized,
      ...breakdown
    };
  });

  return finalScores;
};

/**
 * Get top N fields with confidence
 */
const getTopFields = (fieldScores, count = 1) => {
  const sorted = Object.entries(fieldScores)
    .sort((a, b) => b[1].final - a[1].final)
    .slice(0, count)
    .map(([field, score]) => ({
      field,
      score: score.final,
      breakdown: score
    }));

  if (sorted.length === 0) return [];

  const topScore = sorted[0].score;
  const totalScore = Object.values(fieldScores).reduce((sum, s) => sum + s.final, 0);
  const confidence = totalScore > 0 ? topScore / totalScore : 0;

  return { results: sorted, confidence };
};

/**
 * Adaptive question filtering based on flow
 */
const getQuestionsForPhase = (flow, phase, questions) => {
  if (!questions || !Array.isArray(questions)) return [];
  
  if (flow === FLOW.AFTER_10) {
    switch (phase) {
      case 'phase1':
        return questions.filter(q => q.category === 'interest' || q.category === 'aptitude');
      case 'phase2':
        return questions.filter(q => q.category === 'personality');
      case 'phase3':
        return questions.filter(q => q.category === 'aptitude' || q.category === 'interest');
      default:
        return [];
    }
  }
  return [];
};

/**
 * Aggregate scores from all phases
 */
const aggregatePhaseScores = (allPhaseResults, currentPhaseScores) => {
  const allScores = {};
  let phaseCount = 0;

  // Collect all phase scores
  Object.entries(allPhaseResults).forEach(([phase, result]) => {
    if (result.scores) {
      phaseCount++;
      Object.entries(result.scores).forEach(([field, score]) => {
        if (!allScores[field]) {
          allScores[field] = { interest: 0, aptitude: 0, personality: 0, count: 0 };
        }
        allScores[field].interest += (score.interest || 0);
        allScores[field].aptitude += (score.aptitude || 0);
        allScores[field].personality += (score.personality || 0);
        allScores[field].count += 1;
      });
    }
  });

  // Include current phase if not already included
  if (currentPhaseScores && Object.keys(allScores).length === 0) {
    return currentPhaseScores;
  }

  // Average the scores
  const finalScores = {};
  Object.entries(allScores).forEach(([field, score]) => {
    const avgCount = phaseCount > 0 ? phaseCount : 1;
    finalScores[field] = {
      interest: Math.round((score.interest / avgCount) || 0),
      aptitude: Math.round((score.aptitude / avgCount) || 0),
      personality: Math.round((score.personality / avgCount) || 0),
      final: Math.round(((score.interest / avgCount) * 0.4) + 
                       ((score.aptitude / avgCount) * 0.4) + 
                       ((score.personality / avgCount) * 0.2))
    };
  });

  return Object.keys(finalScores).length > 0 ? finalScores : currentPhaseScores;
};

/**
 * Generate explainable insights for results
 */
const generateInsights = (fieldName, fieldScores, selectedAnswers, questions) => {
  const field = CAREER_FIELDS_METADATA[fieldName] || {};
  const fieldScore = fieldScores[fieldName] || {};

  return {
    primaryReason: field.whySuitsYou || 'Based on your assessment results.',
    strengths: field.strengths || [],
    scoreBreakdown: {
      interest: Math.round(fieldScore.interest || 0),
      aptitude: Math.round(fieldScore.aptitude || 0),
      personality: Math.round(fieldScore.personality || 0),
      final: Math.round(fieldScore.final || 0)
    },
    recommendedCourses: field.phase3Courses || [],
    careerPaths: [
      'Higher Education', 
      'Skill Development', 
      'Internship Programs',
      'Professional Certifications'
    ]
  };
};

/* ========== MAIN COMPONENT ========== */

const Aptitude = ({ isLoggedIn, userData }) => {
  const navigate = useNavigate();

  // State management
  const [currentPhase, setCurrentPhase] = useState('welcome');
  const [flow, setFlow] = useState(null);
  const [loading, setLoading] = useState(false);

  // Question & answer tracking
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [phaseAnswers, setPhaseAnswers] = useState([]);

  // Results tracking
  const [allPhaseResults, setAllPhaseResults] = useState({});
  const [fieldScores, setFieldScores] = useState({});
  const [selectedField, setSelectedField] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [insights, setInsights] = useState(null);

  // User profile (for After 12th)
  const [userProfile, setUserProfile] = useState({
    stream: null,
    subjects: [],
    entranceExam: null
  });

  /* ========== EFFECTS ========== */

  useEffect(() => {
    if (!isLoggedIn) {
      toast.error('Please login to continue');
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  // Fetch questions from backend or use mock data
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get(`${BACKENDURL}/api/questions/bank`, {
          headers: { 'Content-Type': 'application/json' },
          timeout: 5000
        });
        
        if (response.data && response.data.questions && response.data.questions.length > 0) {
          console.log('Loaded questions from backend:', response.data.questions.length);
          setQuestions(response.data.questions);
        } else {
          throw new Error('No questions from backend');
        }
      } catch (error) {
        console.log('Using mock question bank:', error.message);
        // Mock data for demonstration
        const mockQuestions = getMockQuestions();
        setQuestions(mockQuestions);
      }
    };

    // Load questions when entering a question phase
    if (currentPhase && currentPhase !== 'welcome' && currentPhase !== 'results') {
      setQuestions([]); // Reset questions while loading
      fetchQuestions();
    }
  }, [currentPhase]);

  /* ========== HANDLERS ========== */

  const handleAnswer = (option) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = option;
    setAnswers(updatedAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handlePhaseComplete();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handlePhaseComplete = async () => {
    setLoading(true);
    
    try {
      // Validate flow is set
      if (!flow) {
        toast.error('Flow not properly initialized');
        setLoading(false);
        return;
      }

      // Calculate phase scores
      const phaseScores = calculateFieldScores(answers, questions);
      const topFields = getTopFields(phaseScores, 2);

      // Create updated phase results (for aggregation before state updates)
      const updatedPhaseResults = {
        ...allPhaseResults,
        [currentPhase]: {
          scores: phaseScores,
          answers: answers,
          topFields: topFields
        }
      };

      // Store phase results
      setAllPhaseResults(updatedPhaseResults);

      // Determine next phase
      const phaseSequence = PHASES[flow];
      if (!phaseSequence) {
        toast.error('Invalid phase sequence for flow: ' + flow);
        setLoading(false);
        return;
      }
      const phaseIndex = phaseSequence.indexOf(currentPhase);
      
      if (phaseIndex === -1) {
        toast.error('Current phase not found in sequence');
        setLoading(false);
        return;
      }
      
      if (phaseIndex < phaseSequence.length - 1) {
        // Move to next phase
        const nextPhase = phaseSequence[phaseIndex + 1];
        setCurrentPhase(nextPhase);
        setCurrentQuestionIndex(0);
        setAnswers([]);
      } else {
        // All phases complete - calculate final results
        // Aggregate scores from all phases
        const aggregatedScores = aggregatePhaseScores(updatedPhaseResults, phaseScores);
        await calculateFinalResults(aggregatedScores, topFields);
      }
    } catch (error) {
      console.error('Error processing phase:', error);
      toast.error('Error processing your answers');
    } finally {
      setLoading(false);
    }
  };

  const calculateFinalResults = async (finalScores, topFields) => {
    try {
      // Get top field
      const topField = topFields.results[0];
      
      if (!topField) {
        toast.error('Unable to determine career path');
        return;
      }

      setSelectedField(topField.field);
      setConfidence(topFields.confidence);
      setFieldScores(finalScores);

      // Generate insights
      const generatedInsights = generateInsights(
        topField.field,
        finalScores,
        answers,
        questions
      );
      setInsights(generatedInsights);

      // Save results to backend
      if (userData?.id) {
        await axios.post(`${BACKENDURL}/api/aptitude/results`, {
          userId: userData.id,
          flow,
          selectedField: topField.field,
          confidence: topFields.confidence,
          scores: finalScores,
          insights: generatedInsights
        });
      }

      // Show result phase
      setTimeout(() => {
        setCurrentPhase('results');
      }, PHASE_DELAY);
    } catch (error) {
      console.error('Error calculating final results:', error);
      toast.error('Error generating results');
    }
  };

  /* ========== RENDER FUNCTIONS ========== */

  if (currentPhase === 'welcome') {
    return <WelcomePhase setFlow={setFlow} setPhase={setCurrentPhase} />;
  }

  if (currentPhase === 'profile_check' || currentPhase === 'phase1' || currentPhase === 'phase2' || currentPhase === 'phase3') {
    return (
      <QuestionPhase
        questions={questions}
        currentIndex={currentQuestionIndex}
        answers={answers}
        currentPhase={currentPhase}
        flow={flow}
        onAnswer={handleAnswer}
        onNext={handleNextQuestion}
        onPrev={handlePreviousQuestion}
        loading={loading}
        isAnswered={answers[currentQuestionIndex] !== undefined}
      />
    );
  }

  if (currentPhase === 'results') {
    return (
      <ResultsPhase
        selectedField={selectedField}
        confidence={confidence}
        insights={insights}
        fieldMetadata={CAREER_FIELDS_METADATA[selectedField]}
        onNavigate={navigate}
      />
    );
  }

  return null;
};

/* ========== SUB-COMPONENTS ========== */

/**
 * Welcome / Flow Selection Phase
 */
function WelcomePhase({ setFlow, setPhase }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-32 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto px-4"
      >
        <div className="text-center mb-12">
          <div className="mb-4 text-6xl">🎯</div>
          <h1 className="text-4xl font-bold mb-3 text-gray-900">
            AI-Powered Career Guidance System
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover your ideal career path through intelligent aptitude assessment, 
            scientific analysis, and personalized recommendations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* After 10th */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setFlow(FLOW.AFTER_10);
              setPhase('phase1');
            }}
            className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition text-left border-2 border-purple-200"
          >
            <div className="text-5xl mb-3">📚</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              After 10th Standard
            </h2>
            <p className="text-gray-600 mb-4">
              3-Phase System to identify your ideal field, course group, and specific course
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-purple-700">
                <span className="mr-2">✓</span> Field Identification
              </div>
              <div className="flex items-center text-purple-700">
                <span className="mr-2">✓</span> Course Group Selection
              </div>
              <div className="flex items-center text-purple-700">
                <span className="mr-2">✓</span> Specific Course Recommendation
              </div>
            </div>
          </motion.button>

          {/* After 12th */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setFlow(FLOW.AFTER_12);
              setPhase('profile_check');
            }}
            className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition text-left border-2 border-pink-200"
          >
            <div className="text-5xl mb-3">🎓</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              After 12th Standard
            </h2>
            <p className="text-gray-600 mb-4">
              Stream-aware guidance with advanced specialization options
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-pink-700">
                <span className="mr-2">✓</span> Stream & Subject Analysis
              </div>
              <div className="flex items-center text-pink-700">
                <span className="mr-2">✓</span> Department Selection
              </div>
              <div className="flex items-center text-pink-700">
                <span className="mr-2">✓</span> Specialization Mapping
              </div>
            </div>
          </motion.button>
        </div>

        <div className="mt-12 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
          <div className="flex">
            <FaLightbulb className="text-blue-600 text-xl mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">How this works:</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                This is NOT a simple quiz. Our AI system analyzes your aptitude, interests, 
                and personality traits using a scientific formula to generate explainable, 
                confidence-backed recommendations. Each phase builds deeper understanding of 
                your ideal career path.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Question Display Phase
 */
function QuestionPhase({
  questions,
  currentIndex,
  answers,
  currentPhase,
  flow,
  onAnswer,
  onNext,
  onPrev,
  loading,
  isAnswered
}) {
  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="text-4xl animate-spin text-purple-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const phaseInfo = {
    phase1: {
      title: 'Phase 1: Field Identification',
      description: 'Let\'s identify the career field that best matches your interests and aptitude',
      color: 'from-purple-600 to-purple-700'
    },
    phase2: {
      title: 'Phase 2: Specialization',
      description: 'Narrow down to specific career specializations',
      color: 'from-pink-600 to-pink-700'
    },
    phase3: {
      title: 'Phase 3: Final Recommendation',
      description: 'Refine your profile for personalized course recommendations',
      color: 'from-blue-600 to-blue-700'
    },
    profile_check: {
      title: 'Stream & Profile Verification',
      description: 'Tell us about your academic background',
      color: 'from-orange-600 to-orange-700'
    }
  };

  const info = phaseInfo[currentPhase] || phaseInfo.phase1;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${info.color} pt-24 pb-16`}>
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-white font-semibold">{info.title}</h2>
            <span className="text-white text-sm">
              {currentIndex + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="bg-white rounded-full h-2"
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-xl shadow-2xl p-8 mb-6"
          >
            <div className="mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
              {question.type ? `${question.type} Question` : 'Question'}
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {question.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {question.options && question.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onAnswer(option)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition font-medium ${
                    answers[currentIndex] === option
                      ? 'border-purple-600 bg-purple-50 text-purple-900'
                      : 'border-gray-200 bg-white text-gray-800 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 ${
                        answers[currentIndex] === option
                          ? 'border-purple-600 bg-purple-600'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {answers[currentIndex] === option && (
                        <FaCheck className="text-white text-xs m-auto" />
                      )}
                    </div>
                    {option.text || option}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 text-white rounded-lg font-semibold hover:bg-opacity-30 transition disabled:opacity-50"
          >
            <FaArrowLeft /> Previous
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={onNext}
            disabled={!isAnswered || loading}
            className="flex items-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" /> Analyzing...
              </>
            ) : currentIndex === questions.length - 1 ? (
              <>
                <FaTrophy /> Complete Phase
              </>
            ) : (
              <>
                Next <FaArrowRight />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/**
 * Results Display Phase
 */
function ResultsPhase({
  selectedField,
  confidence,
  insights,
  fieldMetadata,
  onNavigate
}) {
  if (!insights || !fieldMetadata) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FaSpinner className="text-4xl animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Primary Recommendation */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-2xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-5xl mb-4">{fieldMetadata.icon}</div>
              <h2 className="text-4xl font-bold mb-2">Your Recommended Path</h2>
              <p className="text-xl text-purple-100">{fieldMetadata.name}</p>
            </div>
            <FaTrophy className="text-5xl opacity-20" />
          </div>

          {/* Confidence Meter */}
          <div className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">Assessment Confidence</span>
              <span className="text-2xl font-bold">{Math.round(confidence * 100)}%</span>
            </div>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence * 100}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-white rounded-full"
              />
            </div>
            <p className="text-sm text-purple-100 mt-2">
              Based on your comprehensive assessment across multiple dimensions
            </p>
          </div>
        </motion.div>

        {/* Why This Suits You */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <FaLightbulb className="text-yellow-500 mr-3" />
            Why This Suits You
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {insights.primaryReason}
          </p>

          {/* Key Strengths */}
          <div className="grid md:grid-cols-3 gap-4">
            {insights.strengths && insights.strengths.map((strength, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="bg-purple-50 rounded-lg p-4"
              >
                <div className="text-2xl mb-2">💪</div>
                <p className="font-semibold text-purple-900">{strength}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Score Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FaChartLine className="text-blue-600 mr-3" />
            Assessment Breakdown
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <ScoreCard
              label="Interest Alignment"
              score={insights.scoreBreakdown.interest}
              color="from-blue-500 to-blue-600"
            />
            <ScoreCard
              label="Aptitude Match"
              score={insights.scoreBreakdown.aptitude}
              color="from-green-500 to-green-600"
            />
            <ScoreCard
              label="Personality Fit"
              score={insights.scoreBreakdown.personality}
              color="from-orange-500 to-orange-600"
            />
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Overall Score</span>
              <span className="text-3xl font-bold text-purple-600">
                {insights.scoreBreakdown.final}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recommended Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <FaBook className="text-pink-600 mr-3" />
            Recommended Courses & Specializations
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {insights.recommendedCourses && insights.recommendedCourses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.05 }}
                className="flex items-start p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200"
              >
                <FaBullseye className="text-pink-600 text-xl mr-3 mt-1 flex-shrink-0" />
                <span className="font-semibold text-gray-900">{course}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Alternative Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border-l-4 border-blue-500 rounded-xl p-8 mb-8"
        >
          <h3 className="text-xl font-bold text-blue-900 mb-4">
            💡 Important Note
          </h3>
          <p className="text-blue-800 leading-relaxed">
            This recommendation is based on your assessment results and represents the strongest 
            match from our analysis. However, your career is YOUR choice. We encourage you to explore, 
            interact with professionals in these fields, and make an informed decision that aligns 
            with your personal values and goals.
          </p>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <button
            onClick={() => onNavigate('/colleges')}
            className="bg-white border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-bold hover:bg-purple-50 transition"
          >
            🎓 Explore Colleges
          </button>
          <button
            onClick={() => onNavigate('/dashboard')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-bold hover:shadow-lg transition"
          >
            📊 View Dashboard
          </button>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Score Card Component
 */
function ScoreCard({ label, score, color }) {
  return (
    <div className="text-center">
      <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${color} p-1 mb-4`}>
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
          <span className="text-4xl font-bold text-gray-900">{score}</span>
        </div>
      </div>
      <p className="font-semibold text-gray-700">{label}</p>
    </div>
  );
}

/**
 * Mock Question Data (fallback)
 */
function getMockQuestions() {
  return [
    {
      id: 'q1',
      type: 'interest',
      category: 'interest',
      question: 'Which activity excites you the most?',
      weight: 3,
      options: [
        { text: 'Solving technical problems', weight: { engineering: 3, research: 2 } },
        { text: 'Helping people and caring', weight: { medical: 3 } },
        { text: 'Creating and designing', weight: { arts: 3 } },
        { text: 'Leading teams', weight: { management: 3 } },
        { text: 'Analyzing data', weight: { commerce: 3 } },
        { text: 'Following laws & justice', weight: { law: 3 } }
      ]
    },
    {
      id: 'q2',
      type: 'aptitude',
      category: 'aptitude',
      question: 'Which subject interests you most?',
      weight: 4,
      options: [
        { text: 'Mathematics & Logic', weight: { engineering: 3, commerce: 2 } },
        { text: 'Biology & Science', weight: { medical: 3, research: 2 } },
        { text: 'Languages & Literature', weight: { arts: 3 } },
        { text: 'Economics & Business', weight: { commerce: 3, management: 2 } },
        { text: 'History & Philosophy', weight: { law: 2, arts: 2 } },
        { text: 'Multiple Interests', weight: { management: 2, research: 1 } }
      ]
    },
    {
      id: 'q3',
      type: 'personality',
      category: 'personality',
      question: 'How do you prefer to work?',
      weight: 2,
      options: [
        { text: 'Work independently', weight: { research: 3, arts: 2 } },
        { text: 'Collaborate in teams', weight: { management: 3, medical: 2 } },
        { text: 'Lead others', weight: { management: 3, law: 2 } },
        { text: 'Follow structured processes', weight: { engineering: 2, commerce: 2 } },
        { text: 'Adapt quickly to changes', weight: { management: 2 } },
        { text: 'Focus on precision', weight: { engineering: 3, medical: 2 } }
      ]
    }
  ];
}

export default Aptitude;
