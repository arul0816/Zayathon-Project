/**
 * ============================================================================
 * APTITUDE SCORING & DECISION LOGIC MODULE
 * ============================================================================
 * 
 * This module implements the scientific scoring algorithm for career guidance.
 * Formula: Final Score = (Interest × 0.4) + (Aptitude × 0.4) + (Personality × 0.2)
 * 
 * Key Features:
 * - Multi-dimensional scoring (Interest, Aptitude, Personality)
 * - Weighted question processing
 * - Confidence-based decision making
 * - Tie-breaker logic for close scores
 * - Explainable AI recommendations
 */

// ============================================================================
// SCORING ENGINE
// ============================================================================

/**
 * Calculate comprehensive field scores from user answers
 * 
 * @param {Array} answers - User's selected answers with weights
 * @param {Array} questions - Full question set with metadata
 * @returns {Object} Field scores with breakdowns by dimension
 * 
 * Example output:
 * {
 *   engineering: {
 *     interest: 45,
 *     aptitude: 50,
 *     personality: 30,
 *     final: 42.5  // (45*0.4 + 50*0.4 + 30*0.2)
 *   },
 *   medical: { ... }
 * }
 */
export const calculateFieldScores = (answers, questions) => {
  const scoreBreakdown = {};
  
  answers.forEach((answer, index) => {
    if (!answer || !questions[index]) return;
    
    const question = questions[index];
    const weights = answer.weight || {};
    const questionWeight = question.weight || 1;
    
    // Initialize field score structure if not exists
    Object.keys(weights).forEach(field => {
      if (!scoreBreakdown[field]) {
        scoreBreakdown[field] = {
          interest: 0,
          aptitude: 0,
          personality: 0,
          count: 0
        };
      }
    });
    
    // Distribute scores by question type
    Object.entries(weights).forEach(([field, score]) => {
      const adjustedScore = score * questionWeight;
      
      switch (question.type || question.category) {
        case 'interest':
          scoreBreakdown[field].interest += adjustedScore;
          break;
        case 'aptitude':
          scoreBreakdown[field].aptitude += adjustedScore;
          break;
        case 'personality':
          scoreBreakdown[field].personality += adjustedScore;
          break;
        default:
          scoreBreakdown[field].aptitude += adjustedScore; // default to aptitude
      }
      
      scoreBreakdown[field].count += 1;
    });
  });

  // Calculate final scores using the formula
  const finalScores = {};
  Object.entries(scoreBreakdown).forEach(([field, breakdown]) => {
    // Normalize each dimension
    const interestNorm = breakdown.count > 0 ? breakdown.interest / breakdown.count : 0;
    const aptitudeNorm = breakdown.count > 0 ? breakdown.aptitude / breakdown.count : 0;
    const personalityNorm = breakdown.count > 0 ? breakdown.personality / breakdown.count : 0;
    
    // Apply formula: (Interest × 0.4) + (Aptitude × 0.4) + (Personality × 0.2)
    const finalScore = (interestNorm * 0.4) + (aptitudeNorm * 0.4) + (personalityNorm * 0.2);
    
    finalScores[field] = {
      final: finalScore,
      interest: Math.round(interestNorm),
      aptitude: Math.round(aptitudeNorm),
      personality: Math.round(personalityNorm),
      raw: breakdown.interest + breakdown.aptitude + breakdown.personality,
      count: breakdown.count
    };
  });

  return finalScores;
};

/**
 * Get ranked field recommendations based on scores
 * 
 * @param {Object} fieldScores - Field scores from calculateFieldScores
 * @param {number} topN - Number of top fields to return
 * @returns {Object} { results: Array, confidence: number, tiebreaker: boolean }
 */
export const getRankedFields = (fieldScores, topN = 3) => {
  const sorted = Object.entries(fieldScores)
    .sort((a, b) => b[1].final - a[1].final)
    .slice(0, topN)
    .map(([field, score]) => ({
      field,
      score: score.final,
      breakdown: score,
      percentile: calculatePercentile(score.final, fieldScores)
    }));

  if (sorted.length === 0) {
    return { results: [], confidence: 0, tiebreaker: false };
  }

  // Calculate confidence based on score separation
  const topScore = sorted[0].score;
  const secondScore = sorted.length > 1 ? sorted[1].score : 0;
  const scoreDiff = topScore - secondScore;
  const maxPossibleScore = 100;
  
  // Confidence: higher gap = higher confidence
  const confidence = Math.min(1, (scoreDiff / (maxPossibleScore * 0.3)) + 0.4);
  const isTiebreaker = scoreDiff < 5; // Less than 5 points difference

  return {
    results: sorted,
    confidence,
    tiebreaker: isTiebreaker,
    topFields: sorted.map(r => r.field)
  };
};

/**
 * Calculate percentile rank within all fields
 * Helps understand relative performance
 */
const calculatePercentile = (score, allScores) => {
  const allScoresArray = Object.values(allScores).map(s => s.final);
  const betterScores = allScoresArray.filter(s => s > score).length;
  return Math.round((1 - betterScores / allScoresArray.length) * 100);
};

// ============================================================================
// ADAPTIVE DECISION LOGIC
// ============================================================================

/**
 * Determine if additional tie-breaker questions are needed
 * 
 * @param {Object} rankedResults - Output from getRankedFields
 * @param {number} threshold - Confidence threshold (default 0.75)
 * @returns {boolean}
 */
export const needsTiebreaker = (rankedResults, threshold = 0.75) => {
  return rankedResults.confidence < threshold && rankedResults.results.length > 1;
};

/**
 * Adaptive phase progression logic
 * Determines the next phase based on current results
 * 
 * @param {string} currentPhase - Current phase identifier
 * @param {Object} phaseResults - Results from current phase
 * @param {string} flow - User flow (after_10th or after_12th)
 * @returns {Object} { nextPhase: string, shouldProgresss: boolean, reason: string }
 */
export const getNextPhase = (currentPhase, phaseResults, flow) => {
  const phaseSequence = {
    after_10th: ['phase1', 'phase2', 'phase3'],
    after_12th: ['profile_check', 'phase1', 'phase2', 'phase3']
  };

  const phases = phaseSequence[flow] || [];
  const currentIndex = phases.indexOf(currentPhase);
  
  if (currentIndex === -1) {
    return { nextPhase: null, shouldProgress: false, reason: 'Invalid phase' };
  }

  if (currentIndex >= phases.length - 1) {
    return { 
      nextPhase: 'results', 
      shouldProgress: true, 
      reason: 'Assessment complete' 
    };
  }

  const nextPhase = phases[currentIndex + 1];
  return {
    nextPhase,
    shouldProgress: true,
    reason: `Moving to ${nextPhase}`
  };
};

// ============================================================================
// EXPLAINABILITY ENGINE
// ============================================================================

/**
 * Generate human-readable insights explaining why a field is recommended
 * This is the "Explainable AI" component
 * 
 * @param {string} selectedField - Selected career field
 * @param {Object} fieldScores - All field scores
 * @param {Array} selectedAnswers - User's answers (for explanation details)
 * @param {Array} questions - Full question set
 * @param {Object} fieldMetadata - Career field information
 * @returns {Object} Comprehensive explanation object
 */
export const generateExplainableInsights = (
  selectedField,
  fieldScores,
  selectedAnswers,
  questions,
  fieldMetadata
) => {
  const selectedScore = fieldScores[selectedField] || {};
  const allScores = Object.values(fieldScores).map(s => s.final);
  const maxScore = Math.max(...allScores);
  
  // Identify which question types contributed most
  const contributingFactors = identifyContributingFactors(
    selectedField,
    selectedScore,
    selectedAnswers,
    questions
  );

  // Generate confidence message
  const confidenceMessage = generateConfidenceMessage(
    selectedScore.final,
    maxScore,
    selectedScore
  );

  // Identify alternative paths
  const alternativePaths = identifyAlternatives(fieldScores, selectedField);

  return {
    primaryReason: fieldMetadata?.whySuitsYou || generatePrimaryReason(selectedField, selectedScore),
    strengths: fieldMetadata?.strengths || ['Strong aptitude', 'Good interest alignment', 'Personality match'],
    scoreBreakdown: {
      interest: Math.round(selectedScore.interest || 0),
      aptitude: Math.round(selectedScore.aptitude || 0),
      personality: Math.round(selectedScore.personality || 0),
      final: Math.round(selectedScore.final || 0),
      percentile: calculatePercentile(selectedScore.final, fieldScores)
    },
    contributingFactors: contributingFactors,
    confidenceMessage: confidenceMessage,
    recommendedCourses: fieldMetadata?.phase3Courses || getDefaultCourses(selectedField),
    alternativeFields: alternativePaths,
    nextSteps: generateNextSteps(selectedField),
    disclaimers: generateDisclaimers()
  };
};

/**
 * Identify which factors (question responses) most influenced the score
 */
const identifyContributingFactors = (field, scores, answers, questions) => {
  const factors = [];
  
  if (scores.interest > 40) {
    factors.push({
      type: 'Interest',
      strength: 'high',
      description: 'Your interests strongly align with this career path'
    });
  }
  
  if (scores.aptitude > 40) {
    factors.push({
      type: 'Aptitude',
      strength: 'high',
      description: 'Your natural abilities match the requirements of this field'
    });
  }
  
  if (scores.personality > 25) {
    factors.push({
      type: 'Personality',
      strength: 'strong',
      description: 'Your work style and values fit this career environment'
    });
  }

  return factors.length > 0 ? factors : [
    { type: 'Overall', strength: 'moderate', description: 'Balanced match across dimensions' }
  ];
};

/**
 * Generate confidence/motivational message based on scores
 */
const generateConfidenceMessage = (scoreForField, maxScore, breakdown) => {
  const confidence = (scoreForField / maxScore) * 100;
  
  if (confidence > 85) {
    return {
      tone: 'highly_confident',
      message: 'Your strengths and interests naturally align with this path. Move forward with confidence!',
      emoji: '🎯'
    };
  } else if (confidence > 70) {
    return {
      tone: 'confident',
      message: 'This field matches your profile well. Trust your abilities and take the next step.',
      emoji: '✨'
    };
  } else if (confidence > 55) {
    return {
      tone: 'moderate',
      message: 'Multiple paths align with your profile. Explore further to make an informed choice.',
      emoji: '🤔'
    };
  } else {
    return {
      tone: 'exploratory',
      message: 'Consider diverse options. Speak with mentors in these fields to clarify your direction.',
      emoji: '🔍'
    };
  }
};

/**
 * Identify alternative career paths
 */
const identifyAlternatives = (fieldScores, selectedField) => {
  return Object.entries(fieldScores)
    .filter(([field]) => field !== selectedField)
    .sort((a, b) => b[1].final - a[1].final)
    .slice(0, 2)
    .map(([field, score]) => ({
      field,
      score: Math.round(score.final),
      fit: getAlternativeFitDescription(score.final)
    }));
};

/**
 * Generate primary reason why field was selected
 */
const generatePrimaryReason = (field, scores) => {
  const fieldDescriptions = {
    engineering: 'Your analytical abilities and problem-solving approach align perfectly with engineering challenges.',
    medical: 'Your compassion combined with scientific aptitude makes healthcare an ideal path.',
    management: 'Your leadership qualities and strategic thinking mark you as a natural manager.',
    law: 'Your logical reasoning and ethical values position you for legal excellence.',
    art: 'Your creative talents and expression naturally align with artistic careers.',
    commerce: 'Your financial acumen and business insight drive success in commerce.',
    research: 'Your curiosity and methodical approach suit research and innovation.',
  };
  
  return fieldDescriptions[field] || 
    'Based on your comprehensive assessment, this field offers the best match for your abilities and interests.';
};

/**
 * Get default courses for a field
 */
const getDefaultCourses = (field) => {
  const courseMap = {
    engineering: ['B.Tech Computer Science', 'B.Tech Mechanical', 'B.Tech Civil', 'B.Tech Electrical'],
    medical: ['MBBS', 'BDS', 'Nursing', 'Pharmacy'],
    management: ['MBA', 'BBA', 'Hotel Management'],
    law: ['BA LLB', 'BBA', 'LLM'],
    art: ['Fine Arts', 'Design', 'Mass Communication'],
    commerce: ['B.Com', 'BBA', 'CA'],
    research: ['BSc (Honours)', 'PhD Programs', 'Research Fellowships']
  };
  
  return courseMap[field] || ['Bachelor\'s Degree', 'Diploma', 'Certification Programs'];
};

/**
 * Generate next steps/action items
 */
const generateNextSteps = (field) => {
  const stepsMap = {
    engineering: [
      'Explore top engineering colleges in your region',
      'Focus on mathematics and science subjects',
      'Consider internships in tech companies',
      'Develop programming skills'
    ],
    medical: [
      'Prepare for medical entrance exams',
      'Build strong biology and chemistry foundation',
      'Gain volunteer experience in healthcare',
      'Explore specializations in medical field'
    ],
    management: [
      'Develop leadership and communication skills',
      'Look for management certification programs',
      'Seek internships in business management',
      'Build professional network'
    ],
    law: [
      'Prepare for law entrance exams',
      'Develop public speaking skills',
      'Explore different law specializations',
      'Consider clerkships and internships'
    ],
    art: [
      'Build a strong portfolio',
      'Explore different art forms and mediums',
      'Connect with art communities',
      'Consider art schools and institutes'
    ],
    commerce: [
      'Strengthen accounting and economics knowledge',
      'Explore Chartered Accountancy (CA) options',
      'Build financial literacy',
      'Consider commerce specializations'
    ]
  };
  
  return stepsMap[field] || [
    'Explore career options in this field',
    'Connect with professionals in the industry',
    'Build relevant skills and certifications',
    'Plan your education pathway'
  ];
};

/**
 * Generate disclaimers and important notes
 */
const generateDisclaimers = () => {
  return {
    disclaimer: 'This recommendation is based on your assessment results and represents scientific analysis of your aptitude, interests, and personality traits.',
    important_notes: [
      'Your career choice is ultimately YOURS - make decisions based on your values and goals',
      'Explore multiple options before deciding',
      'Consult with mentors, counselors, and professionals in fields of interest',
      'Keep learning and adapting your career path as you grow',
      'Success comes from passion, hard work, and perseverance - not just aptitude'
    ]
  };
};

/**
 * Description for alternative fit levels
 */
const getAlternativeFitDescription = (score) => {
  if (score >= 80) return 'Excellent fit';
  if (score >= 60) return 'Good fit';
  if (score >= 40) return 'Moderate fit';
  return 'Worth exploring';
};

// ============================================================================
// DATA VALIDATION & SANITIZATION
// ============================================================================

/**
 * Validate answer data structure
 */
export const validateAnswers = (answers, questions) => {
  if (!Array.isArray(answers) || !Array.isArray(questions)) {
    return { valid: false, error: 'Invalid data structure' };
  }
  
  if (answers.length !== questions.length) {
    return { valid: false, error: 'Answer count mismatch' };
  }
  
  const hasAllAnswered = answers.every(a => a !== null && a !== undefined);
  if (!hasAllAnswered) {
    return { valid: false, error: 'Not all questions answered' };
  }
  
  return { valid: true };
};

/**
 * Sanitize field names to prevent injection
 */
export const sanitizeFieldName = (field) => {
  return String(field).replace(/[^a-zA-Z0-9_]/g, '').toLowerCase();
};

// ============================================================================
// BATCH OPERATIONS
// ============================================================================

/**
 * Process all phases and calculate cumulative results
 */
export const processAllPhases = (phaseResults, fieldMetadata) => {
  const allFieldScores = {};
  
  // Aggregate scores from all phases
  Object.entries(phaseResults).forEach(([phase, result]) => {
    if (result.scores) {
      Object.entries(result.scores).forEach(([field, score]) => {
        if (!allFieldScores[field]) {
          allFieldScores[field] = { interest: 0, aptitude: 0, personality: 0, count: 0 };
        }
        allFieldScores[field].interest += score.interest || 0;
        allFieldScores[field].aptitude += score.aptitude || 0;
        allFieldScores[field].personality += score.personality || 0;
        allFieldScores[field].count += 1;
      });
    }
  });
  
  // Average the scores
  Object.values(allFieldScores).forEach(score => {
    if (score.count > 0) {
      score.interest /= score.count;
      score.aptitude /= score.count;
      score.personality /= score.count;
    }
  });
  
  // Recalculate final scores using the formula
  const finalScores = {};
  Object.entries(allFieldScores).forEach(([field, score]) => {
    finalScores[field] = {
      interest: Math.round(score.interest),
      aptitude: Math.round(score.aptitude),
      personality: Math.round(score.personality),
      final: Math.round((score.interest * 0.4) + (score.aptitude * 0.4) + (score.personality * 0.2))
    };
  });
  
  return finalScores;
};

export default {
  calculateFieldScores,
  getRankedFields,
  needsTiebreaker,
  getNextPhase,
  generateExplainableInsights,
  validateAnswers,
  sanitizeFieldName,
  processAllPhases
};
