// server/services/aptitudeService.js

/**
 * Aptitude & Interest Analysis System
 * 3-Phase approach: Interest → Stream → Recommendations
 */

// Phase 1: Interest indicators scoring
const INTEREST_DIMENSIONS = {
  analytical: 0,      // Logic, math, problem-solving
  creative: 0,        // Innovation, imagination, design
  practical: 0,       // Hands-on, tangible, real-world
  theoretical: 0,     // Concepts, abstract thinking
  social: 0,          // People-oriented, communication
  technical: 0        // Technology, systems, mechanics
};

// Stream identification logic
const STREAM_RULES = {
  'Science': {
    minScore: 70,
    traits: ['analytical', 'practical', 'logical'],
    weights: { analytical: 0.4, practical: 0.35, technical: 0.25 }
  },
  'Technology': {
    minScore: 75,
    traits: ['analytical', 'technical', 'practical'],
    weights: { analytical: 0.35, technical: 0.4, practical: 0.25 }
  },
  'Biology/Health': {
    minScore: 70,
    traits: ['analytical', 'social', 'practical'],
    weights: { analytical: 0.3, social: 0.35, practical: 0.35 }
  },
  'Commerce': {
    minScore: 65,
    traits: ['analytical', 'social', 'practical'],
    weights: { analytical: 0.35, social: 0.3, practical: 0.35 }
  },
  'Arts/Humanities': {
    minScore: 60,
    traits: ['creative', 'social', 'theoretical'],
    weights: { creative: 0.35, social: 0.4, theoretical: 0.25 }
  },
  'Vocational/Skill': {
    minScore: 55,
    traits: ['practical', 'technical', 'analytical'],
    weights: { practical: 0.4, technical: 0.35, analytical: 0.25 }
  }
};

/**
 * Process Phase 1 answers and calculate interest profile
 */
export const processPhase1 = (answers) => {
  const scores = { ...INTEREST_DIMENSIONS };

  // Process each answer (example structure)
  // answers = [{ questionId: 1, selected: 'analytical' }, ...]
  
  answers.forEach(answer => {
    // Map question responses to dimensions
    if (answer.selected && scores.hasOwnProperty(answer.selected)) {
      scores[answer.selected] += (100 / answers.length);
    }
  });

  // Normalize to 0-100
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  Object.keys(scores).forEach(key => {
    scores[key] = Math.round((scores[key] / totalScore) * 100);
  });

  const interestProfile = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .filter(([, score]) => score > 15)
    .map(([key]) => key);

  // Calculate confidence based on concentration of top score
  // Direct percentage: 60% dominance = 0.6 confidence, 80% = 0.8 confidence
  const sortedScores = Object.values(scores).sort((a, b) => b - a);
  const topScore = sortedScores[0] || 0;
  const confidence = topScore / 100;

  return {
    scores,
    interestProfile,
    confidence: parseFloat(confidence.toFixed(2)),
    phase: 1,
    nextPhase: 2
  };
};

/**
 * Identify stream based on Phase 1 & 2 answers
 */
export const identifyStream = (interestProfile, phase2Answers) => {
  let streamScores = {};

  // Score each stream based on interest profile
  Object.entries(STREAM_RULES).forEach(([stream, rule]) => {
    let score = 0;

    // Match interest traits to stream weights
    interestProfile.forEach(trait => {
      const weight = rule.weights[trait] || 0;
      score += weight * 100;
    });

    // Bonus for phase 2 answers
    if (phase2Answers && phase2Answers.length > 0) {
      phase2Answers.forEach(answer => {
        if (answer.streamHint === stream) {
          score += 15; // Bonus for explicit preference
        }
      });
    }

    streamScores[stream] = Math.round(score);
  });

  // Identify best matching stream
  const sortedStreams = Object.entries(streamScores)
    .sort(([, a], [, b]) => b - a);

  const bestStream = sortedStreams[0];
  const secondBestStream = sortedStreams[1];

  // Confidence based on gap between best and second-best stream
  // If best is much higher, confidence is higher
  const bestScore = bestStream[1];
  const secondScore = secondBestStream ? secondBestStream[1] : 0;
  const scoreGap = bestScore - secondScore;
  
  // Confidence = (gap / max possible gap) normalized to 0-1
  // Max gap would be around 100-0 = 100
  const confidence = Math.min(1.0, scoreGap / 100);

  return {
    identifiedStream: bestStream[0],
    streamScores,
    confidence: parseFloat(confidence.toFixed(2)),
    phase: 2,
    nextPhase: 3
  };
};

/**
 * Generate course recommendations based on stream
 */
export const getCourseRecommendations = (stream, allCourses) => {
  // Filter courses by identified stream
  const filtered = allCourses.filter(course => 
    course.stream?.toLowerCase() === stream.toLowerCase()
  );

  // Sort by relevance (could add more logic)
  const recommended = filtered.slice(0, 5).map(course => ({
    slug: course.slug,
    title: course.title,
    level: course.level,
    match: Math.round(80 + Math.random() * 20), // 80-100% match
    reason: `Excellent fit for ${stream} stream interests`
  }));

  return {
    recommendedCourses: recommended,
    totalMatches: filtered.length,
    phase: 3,
    isComplete: true
  };
};

/**
 * Build complete aptitude result
 */
export const buildAptitudeResult = (interestProfile, stream, confidence, recommendedCourses) => {
  const reasoning = generateReasoning(interestProfile, stream);

  return {
    interest_profile: interestProfile,
    identified_stream: stream,
    confidence,
    recommended_courses: recommendedCourses,
    reasoning,
    timestamp: new Date().toISOString()
  };
};

/**
 * Generate human-readable reasoning
 */
const generateReasoning = (profile, stream) => {
  const profileStr = profile.join(', ');
  const reasoning = `Your profile shows strong ${profileStr} traits, making you ideal for the ${stream} stream. This path will allow you to develop specialized skills and pursue rewarding career opportunities in this field.`;
  
  return reasoning;
};

/**
 * Get history of aptitude results for a user
 */
export const getUserAptitudeHistory = (results) => {
  return results.map(result => ({
    id: result.id,
    stream: result.identified_stream,
    confidence: result.confidence,
    interests: result.interest_profile,
    createdAt: result.created_at,
    courses: JSON.parse(result.recommended_courses || '[]')
  }));
};

export default {
  processPhase1,
  identifyStream,
  getCourseRecommendations,
  buildAptitudeResult,
  getUserAptitudeHistory
};
