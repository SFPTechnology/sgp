import express from 'express';
import documentController from '../controllers/documentController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

/**
 * Document Routes
 */

// POST /api/documents/5w2h/generate - Generate a new 5W2H document
router.post(
  '/5w2h/generate',
  documentController.generateForm5W2HDocument.bind(documentController)
);

// GET /api/documents/:documentId/download - Download a document
router.get(
  '/:documentId/download',
  documentController.downloadDocument.bind(documentController)
);

// GET /api/projects/:projectId/documents - List all documents for a project
router.get(
  '/project/:projectId',
  documentController.listProjectDocuments.bind(documentController)
);

export default router;
