/**
 * ============================================================================
 * CUSTOM HOOK: useAptitudeTest
 * ============================================================================
 * 
 * Encapsulates all aptitude test state management and logic
 * Provides clean interface for Aptitude component
 * Handles phase progression, scoring, and result generation
 */

import { useState, useCallback, useEffect } from 'react';
import { 
  calculateFieldScores, 
  getRankedFields, 
  generateExplainableInsights,
  needsTiebreaker 
} from './aptitudeScoring';
import {
  fetchQuestionBank,
  getQuestionsForPhase
} from './questionBankIntegration';

export const useAptitudeTest = (backendUrl) => {
  // Phase & flow management
  const [currentPhase, setCurrentPhase] = useState('welcome');
  const [flow, setFlow] = useState(null);
  const [phaseSequence, setPhaseSequence] = useState([]);

  // Question & answer management
  const [allQuestions, setAllQuestions] = useState([]);
  const [phaseQuestions, setPhaseQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  // Results management
  const [phaseResults, setPhaseResults] = useState({});
  const [finalResults, setFinalResults] = useState(null);
  const [selectedField, setSelectedField] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [insights, setInsights] = useState(null);

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize flow
  const initializeFlow = useCallback((selectedFlow) => {
    const sequences = {
      after_10th: ['phase1', 'phase2', 'phase3'],
      after_12th: ['profile_check', 'phase1', 'phase2', 'phase3']
    };

    setFlow(selectedFlow);
    setPhaseSequence(sequences[selectedFlow] || []);
    setCurrentPhase(sequences[selectedFlow][0]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
  }, []);

  // Load questions
  useEffect(() => {
    const loadQuestions = async () => {
      if (currentPhase === 'welcome' || !flow) return;

      setLoading(true);
      setError(null);

      try {
        // Fetch all questions
        const questions = await fetchQuestionBank(backendUrl);
        setAllQuestions(questions);

        // Filter for current phase
        const filtered = getQuestionsForPhase(questions, flow, currentPhase);
        setPhaseQuestions(filtered);
        
        // Reset answers for new phase
        setAnswers(new Array(filtered.length).fill(null));
        setCurrentQuestionIndex(0);
      } catch (err) {
        setError('Failed to load questions');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [currentPhase, flow, backendUrl]);

  // Answer a question
  const answerQuestion = useCallback((questionIndex, selectedOption) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = selectedOption;
    setAnswers(newAnswers);
  }, [answers]);

  // Move to next question
  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < phaseQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  }, [currentQuestionIndex, phaseQuestions.length]);

  // Move to previous question
  const previousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  }, [currentQuestionIndex]);

  // Complete current phase
  const completePhase = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Calculate phase scores
      const scores = calculateFieldScores(answers, phaseQuestions);
      const ranked = getRankedFields(scores, 3);

      // Store phase result
      const newPhaseResults = {
        ...phaseResults,
        [currentPhase]: {
          scores,
          answers,
          ranked
        }
      };
      setPhaseResults(newPhaseResults);

      // Move to next phase or complete
      const currentPhaseIndex = phaseSequence.indexOf(currentPhase);
      
      if (currentPhaseIndex < phaseSequence.length - 1) {
        const nextPhase = phaseSequence[currentPhaseIndex + 1];
        setCurrentPhase(nextPhase);
        setCurrentQuestionIndex(0);
        setAnswers([]);
      } else {
        // Finalize results
        await finalizeResults(newPhaseResults, ranked.results[0].field);
      }
    } catch (err) {
      setError('Error processing phase');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [answers, phaseQuestions, currentPhase, phaseSequence, phaseResults]);

  // Finalize and generate results
  const finalizeResults = useCallback(async (allPhaseResults, topField) => {
    try {
      // Aggregate all phase scores
      const aggregatedScores = {};
      
      Object.entries(allPhaseResults).forEach(([phase, result]) => {
        Object.entries(result.scores).forEach(([field, score]) => {
          if (!aggregatedScores[field]) {
            aggregatedScores[field] = { 
              interest: 0, 
              aptitude: 0, 
              personality: 0, 
              count: 0 
            };
          }
          aggregatedScores[field].interest += score.interest || 0;
          aggregatedScores[field].aptitude += score.aptitude || 0;
          aggregatedScores[field].personality += score.personality || 0;
          aggregatedScores[field].count += 1;
        });
      });

      // Average scores
      Object.values(aggregatedScores).forEach(score => {
        if (score.count > 0) {
          score.interest = Math.round(score.interest / score.count);
          score.aptitude = Math.round(score.aptitude / score.count);
          score.personality = Math.round(score.personality / score.count);
        }
      });

      const finalRanked = getRankedFields(aggregatedScores);
      
      setSelectedField(topField);
      setConfidence(finalRanked.confidence);
      setFinalResults(aggregatedScores);

      // Generate insights
      const generatedInsights = generateExplainableInsights(
        topField,
        aggregatedScores,
        answers,
        phaseQuestions,
        {} // Field metadata passed separately
      );
      setInsights(generatedInsights);

    } catch (err) {
      setError('Error generating results');
      console.error(err);
    }
  }, [answers, phaseQuestions]);

  // Reset test
  const resetTest = useCallback(() => {
    setCurrentPhase('welcome');
    setFlow(null);
    setPhaseSequence([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setPhaseResults({});
    setFinalResults(null);
    setSelectedField(null);
    setConfidence(0);
    setInsights(null);
    setError(null);
  }, []);

  // Get current state
  const getCurrentInfo = useCallback(() => {
    return {
      currentPhase,
      flow,
      totalPhases: phaseSequence.length,
      currentPhaseIndex: phaseSequence.indexOf(currentPhase),
      currentQuestion: phaseQuestions[currentQuestionIndex],
      currentQuestionIndex,
      totalQuestions: phaseQuestions.length,
      allAnswered: answers.every(a => a !== null),
      currentAnswer: answers[currentQuestionIndex],
      isLoading: loading,
      error
    };
  }, [currentPhase, flow, phaseSequence, phaseQuestions, currentQuestionIndex, answers, loading, error]);

  return {
    // State
    state: {
      currentPhase,
      flow,
      phaseSequence,
      phaseQuestions,
      currentQuestionIndex,
      answers,
      phaseResults,
      finalResults,
      selectedField,
      confidence,
      insights,
      loading,
      error
    },

    // Actions
    actions: {
      initializeFlow,
      answerQuestion,
      nextQuestion,
      previousQuestion,
      completePhase,
      resetTest,
      setCurrentQuestionIndex,
      setCurrentPhase
    },

    // Helpers
    helpers: {
      getCurrentInfo,
      canGoNext: currentQuestionIndex < phaseQuestions.length - 1,
      canGoPrev: currentQuestionIndex > 0,
      isCurrentAnswered: answers[currentQuestionIndex] !== null,
      isPhaseComplete: answers.length > 0 && answers.every(a => a !== null),
      getPhaseProgress: () => ({
        current: currentQuestionIndex + 1,
        total: phaseQuestions.length,
        percentage: phaseQuestions.length > 0 ? ((currentQuestionIndex + 1) / phaseQuestions.length) * 100 : 0
      })
    }
  };
};

export default useAptitudeTest;
