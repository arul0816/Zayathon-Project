// server/routes/aiAptitudeRoutes.js
import express from 'express';
import {
  submitPhase1,
  submitPhase2,
  submitPhase3,
  getAptitudeHistory,
  getAptitudeResult
} from '../controllers/aiAptitudeController.js';
import userAuth from '../middleware/userAuth.js';

const router = express.Router();

/**
 * POST /api/ai/aptitude/phase1
 * Submit Phase 1 answers (Interest Analysis)
 * Body: { answers: Array }
 */
router.post('/phase1', userAuth, submitPhase1);

/**
 * POST /api/ai/aptitude/phase2
 * Submit Phase 2 answers (Stream Identification)
 * Body: { interestProfile: Array, answers: Array }
 */
router.post('/phase2', userAuth, submitPhase2);

/**
 * POST /api/ai/aptitude/phase3/submit
 * Submit Phase 3 and save final result
 * Body: { interestProfile: Array, stream: string, confidence: number }
 */
router.post('/phase3/submit', userAuth, submitPhase3);

/**
 * GET /api/ai/aptitude/history
 * Get user's aptitude test history
 */
router.get('/history', userAuth, getAptitudeHistory);

/**
 * GET /api/ai/aptitude/:resultId
 * Get single aptitude result
 */
router.get('/:resultId', userAuth, getAptitudeResult);

export default router;
