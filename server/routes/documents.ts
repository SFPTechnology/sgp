import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Placeholder for Story 2.2 (Document generation)
// POST /api/documents/5w2h/generate - Generate document
// GET /api/documents/:documentId/download - Download document
// GET /api/projects/:projectId/documents - List project documents

router.post(
  '/5w2h/generate',
  authMiddleware,
  async (req, res) => {
    res.status(501).json({ error: 'Not implemented yet', code: 'NOT_IMPLEMENTED' });
  }
);

export default router;
