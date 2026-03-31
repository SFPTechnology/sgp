import express from 'express';
import projectController from '../controllers/projectController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// POST /api/projects - Create a new project
router.post('/', projectController.createProject.bind(projectController));

// GET /api/projects/:id - Get a specific project
router.get('/:id', projectController.getProject.bind(projectController));

// PATCH /api/projects/:id - Update project metadata
router.patch('/:id', projectController.updateProjectMetadata.bind(projectController));

export default router;
