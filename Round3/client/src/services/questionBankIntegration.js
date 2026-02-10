/**
 * ============================================================================
 * QUESTION BANK INTEGRATION SERVICE
 * ============================================================================
 * 
 * Fetches and transforms questions from backend service
 * Maps question bank to phase-specific question sets
 * Handles caching and fallback to mock data
 */

import axios from 'axios';

const CACHE_KEY = 'aptitude_questions_cache';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Fetch questions from backend question bank service
 * Falls back to mock data if backend is unavailable
 */
export const fetchQuestionBank = async (backendUrl) => {
  try {
    // Check cache first
    const cached = getCachedQuestions();
    if (cached) {
      console.log('✓ Using cached question bank');
      return cached;
    }

    // Fetch from backend
    const response = await axios.get(`${backendUrl}/api/questions/bank`, {
      timeout: 5000,
      headers: { 'Content-Type': 'application/json' }
    });

    if (response.data && response.data.questions) {
      const questions = transformBackendQuestions(response.data.questions);
      cacheQuestions(questions);
      console.log('✓ Fetched fresh question bank from backend');
      return questions;
    }

    throw new Error('Invalid response format');
  } catch (error) {
    console.warn('⚠️ Failed to fetch from backend, using mock data:', error.message);
    const mockQuestions = getMockQuestionBank();
    cacheQuestions(mockQuestions);
    return mockQuestions;
  }
};

/**
 * Transform backend questions into component-compatible format
 */
const transformBackendQuestions = (backendQuestions) => {
  return backendQuestions.map(q => ({
    id: q.id || generateId(),
    type: q.type || q.category || 'aptitude',
    category: q.category || q.type || 'aptitude',
    question: q.question,
    weight: q.weight || 2,
    options: transformOptions(q.options || q.choices || [])
  }));
};

/**
 * Transform option format
 */
const transformOptions = (options) => {
  return Array.isArray(options)
    ? options.map(opt => {
        if (typeof opt === 'string') {
          return { text: opt, weight: {} };
        }
        return {
          text: opt.text || opt.label || String(opt),
          weight: opt.weight || opt.scoring || {}
        };
      })
    : [];
};

/**
 * Get questions for specific phase
 */
export const getQuestionsForPhase = (allQuestions, flow, phase) => {
  if (!allQuestions || !Array.isArray(allQuestions)) return [];

  const phaseFilters = {
    after_10th: {
      phase1: ['interest', 'aptitude'],
      phase2: ['personality', 'aptitude'],
      phase3: ['interest', 'personality']
    },
    after_12th: {
      profile_check: ['basic'],
      phase1: ['interest', 'aptitude'],
      phase2: ['aptitude', 'personality'],
      phase3: ['interest', 'personality']
    }
  };

  const allowedCategories = phaseFilters[flow]?.[phase] || [];
  
  return allQuestions.filter(q => allowedCategories.includes(q.category));
};

/**
 * Get all questions for a specific flow
 */
export const getQuestionsForFlow = (allQuestions, flow) => {
  if (!allQuestions || !Array.isArray(allQuestions)) return [];
  
  const flowMapping = {
    after_10th: ['interest', 'aptitude', 'personality'],
    after_12th: ['basic', 'interest', 'aptitude', 'personality']
  };

  const allowedCategories = flowMapping[flow] || [];
  return allQuestions.filter(q => allowedCategories.includes(q.category));
};

/**
 * Cache management
 */
const cacheQuestions = (questions) => {
  try {
    const cacheData = {
      questions,
      timestamp: Date.now()
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.warn('Failed to cache questions:', error);
  }
};

const getCachedQuestions = () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const { questions, timestamp } = JSON.parse(cached);
    const isExpired = Date.now() - timestamp > CACHE_DURATION;

    if (isExpired) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return questions;
  } catch (error) {
    console.warn('Failed to retrieve cached questions:', error);
    return null;
  }
};

/**
 * Generate unique ID
 */
const generateId = () => `q_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

/**
 * Mock question bank (fallback)
 */
export const getMockQuestionBank = () => {
  return [
    // AFTER 10TH - PHASE 1 (Interest & Aptitude)
    {
      id: 'a10_p1_q1',
      type: 'interest',
      category: 'interest',
      question: 'Which activity excites you the most?',
      weight: 3,
      options: [
        { text: 'Solving technical problems with code or math', weight: { engineering: 3, research: 2 } },
        { text: 'Helping people with health and wellbeing', weight: { medical: 3 } },
        { text: 'Creating art, design, or writing', weight: { arts: 3 } },
        { text: 'Leading teams and managing projects', weight: { management: 3 } },
        { text: 'Analyzing numbers and business data', weight: { commerce: 3 } },
        { text: 'Ensuring justice and following laws', weight: { law: 3 } }
      ]
    },
    {
      id: 'a10_p1_q2',
      type: 'aptitude',
      category: 'aptitude',
      question: 'Which subject was your strongest in 10th grade?',
      weight: 4,
      options: [
        { text: 'Mathematics', weight: { engineering: 3, commerce: 2, research: 2 } },
        { text: 'Science (Physics, Chemistry, Biology)', weight: { medical: 3, research: 3, engineering: 2 } },
        { text: 'English / Languages', weight: { arts: 3 } },
        { text: 'Social Studies / History', weight: { law: 2, arts: 2 } },
        { text: 'Computer Science / IT', weight: { engineering: 3, research: 2 } },
        { text: 'Multiple subjects equally', weight: { management: 2 } }
      ]
    },
    {
      id: 'a10_p1_q3',
      type: 'aptitude',
      category: 'aptitude',
      question: 'When solving a complex problem, you typically:',
      weight: 3,
      options: [
        { text: 'Break it into smaller steps logically', weight: { engineering: 3, law: 2 } },
        { text: 'Think creatively and try new approaches', weight: { arts: 3, research: 2 } },
        { text: 'Research and gather detailed information', weight: { research: 3, medical: 2 } },
        { text: 'Work with others and share ideas', weight: { management: 3, medical: 2 } },
        { text: 'Focus on practical, hands-on solutions', weight: { engineering: 2 } },
        { text: 'Analyze data and patterns', weight: { commerce: 3 } }
      ]
    },
    {
      id: 'a10_p1_q4',
      type: 'interest',
      category: 'interest',
      question: 'In a group project, you naturally take on which role?',
      weight: 3,
      options: [
        { text: 'Technical/problem-solving tasks', weight: { engineering: 3 } },
        { text: 'Caregiving and people support', weight: { medical: 3 } },
        { text: 'Creative and design work', weight: { arts: 3 } },
        { text: 'Leadership and coordination', weight: { management: 3 } },
        { text: 'Financial planning and budgeting', weight: { commerce: 3 } },
        { text: 'Research and documentation', weight: { research: 3 } }
      ]
    },

    // AFTER 10TH - PHASE 2 (Personality & Aptitude)
    {
      id: 'a10_p2_q1',
      type: 'personality',
      category: 'personality',
      question: 'How do you prefer to work?',
      weight: 2,
      options: [
        { text: 'Independently with minimal supervision', weight: { research: 3, arts: 2 } },
        { text: 'Collaboratively with a team', weight: { medical: 3, management: 2 } },
        { text: 'Lead others and make key decisions', weight: { management: 3, law: 2 } },
        { text: 'Follow clear processes and guidelines', weight: { engineering: 2, commerce: 2 } },
        { text: 'Adapt flexibly to changing situations', weight: { management: 2 } },
        { text: 'Focus on precise, detailed work', weight: { engineering: 3, medical: 2 } }
      ]
    },
    {
      id: 'a10_p2_q2',
      type: 'personality',
      category: 'personality',
      question: 'When facing stress or failure, you:',
      weight: 2,
      options: [
        { text: 'Stay calm and think logically', weight: { engineering: 3, law: 2 } },
        { text: 'Seek support from others', weight: { management: 3, medical: 2 } },
        { text: 'Take a break and reset', weight: { arts: 2 } },
        { text: 'Analyze what went wrong and improve', weight: { research: 3 } },
        { text: 'Try a completely different approach', weight: { arts: 2, management: 2 } },
        { text: 'Make a detailed action plan', weight: { commerce: 2 } }
      ]
    },
    {
      id: 'a10_p2_q3',
      type: 'aptitude',
      category: 'aptitude',
      question: 'Your learning style is best described as:',
      weight: 2,
      options: [
        { text: 'Visual (diagrams, videos, visual aids)', weight: { arts: 3, design: 2 } },
        { text: 'Hands-on (practical experiments, doing)', weight: { engineering: 3, medical: 2 } },
        { text: 'Reading and writing', weight: { arts: 2, research: 2 } },
        { text: 'Listening and discussion', weight: { management: 2 } },
        { text: 'Real-world applications', weight: { engineering: 2 } },
        { text: 'Mix of multiple styles', weight: { management: 2 } }
      ]
    },

    // AFTER 10TH - PHASE 3 (Interest & Personality)
    {
      id: 'a10_p3_q1',
      type: 'interest',
      category: 'interest',
      question: 'What is your primary motivation for choosing a career?',
      weight: 4,
      options: [
        { text: 'High salary and financial security', weight: { engineering: 2, commerce: 3, management: 2 } },
        { text: 'Personal fulfillment and passion', weight: { arts: 3, research: 3 } },
        { text: 'Helping others and making social impact', weight: { medical: 3, law: 2 } },
        { text: 'Innovation and creating something new', weight: { engineering: 3, research: 3 } },
        { text: 'Work-life balance and flexibility', weight: { arts: 2 } },
        { text: 'Recognition and prestige', weight: { law: 2, management: 2 } }
      ]
    },
    {
      id: 'a10_p3_q2',
      type: 'personality',
      category: 'personality',
      question: 'Your ideal work environment is:',
      weight: 3,
      options: [
        { text: 'Office with computers and technology', weight: { engineering: 3, commerce: 2 } },
        { text: 'Laboratory or research facility', weight: { research: 3, medical: 2 } },
        { text: 'Hospital or healthcare setting', weight: { medical: 3 } },
        { text: 'Outdoor or fieldwork', weight: { research: 2 } },
        { text: 'Creative studio or workshop', weight: { arts: 3 } },
        { text: 'Courtroom or legal office', weight: { law: 3 } }
      ]
    },

    // AFTER 12TH - PROFILE CHECK
    {
      id: 'a12_profile_q1',
      type: 'basic',
      category: 'basic',
      question: 'Which stream did you pursue in 11th-12th?',
      weight: 4,
      options: [
        { text: 'Science (PCM - Physics, Chemistry, Math)', weight: { engineering: 4, research: 3 } },
        { text: 'Science (PCB - Physics, Chemistry, Biology)', weight: { medical: 4, research: 3 } },
        { text: 'Commerce', weight: { commerce: 4, management: 3 } },
        { text: 'Arts/Humanities', weight: { arts: 4, law: 3 } },
        { text: 'Vocational/Technical', weight: { engineering: 2 } }
      ]
    },

    // AFTER 12TH - PHASE 1
    {
      id: 'a12_p1_q1',
      type: 'interest',
      category: 'interest',
      question: 'Which career field excites you the most?',
      weight: 5,
      options: [
        { text: 'Engineering & Technology', weight: { engineering: 4, research: 2 } },
        { text: 'Medical & Healthcare', weight: { medical: 4 } },
        { text: 'Business & Management', weight: { management: 4, commerce: 3 } },
        { text: 'Law & Legal Services', weight: { law: 4 } },
        { text: 'Arts & Creative', weight: { arts: 4 } },
        { text: 'Research & Academia', weight: { research: 4 } }
      ]
    },
    {
      id: 'a12_p1_q2',
      type: 'aptitude',
      category: 'aptitude',
      question: 'Your strongest subject area in 12th was:',
      weight: 4,
      options: [
        { text: 'Mathematics', weight: { engineering: 4, commerce: 2 } },
        { text: 'Physics / Chemistry', weight: { engineering: 3, research: 3 } },
        { text: 'Biology', weight: { medical: 4, research: 2 } },
        { text: 'Economics / Business Studies', weight: { commerce: 4, management: 3 } },
        { text: 'Languages / Literature', weight: { arts: 4 } },
        { text: 'Multiple equally', weight: { management: 3 } }
      ]
    }
  ];
};

export default {
  fetchQuestionBank,
  getQuestionsForPhase,
  getQuestionsForFlow,
  getMockQuestionBank
};
