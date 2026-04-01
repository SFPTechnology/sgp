import express from 'express';
import form5w2hController from '../controllers/form5w2hController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

/**
 * Form5W2H Routes
 */

// POST /api/projects/5w2h - Create a new 5W2H project
router.post(
  '/',
  form5w2hController.createForm5W2HProject.bind(form5w2hController)
);

// GET /api/projects/:id - Get 5W2H project (can be used for any project)
router.get(
  '/:id',
  form5w2hController.getForm5W2HProject.bind(form5w2hController)
);

// PUT /api/projects/:id - Update 5W2H project data
router.put(
  '/:id',
  form5w2hController.updateForm5W2H.bind(form5w2hController)
);

// DELETE /api/projects/:id - Delete 5W2H project
router.delete(
  '/:id',
  form5w2hController.deleteForm5W2HProject.bind(form5w2hController)
);

export default router;
