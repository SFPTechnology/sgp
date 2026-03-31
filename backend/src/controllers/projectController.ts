import { Request, Response } from 'express';
import { CreateProjectSchema, UpdateProjectMetadataSchema } from '../schemas/projectSchema';
import projectService from '../services/projectService';
import { logger } from '../config/database';

export class ProjectController {
  async createProject(req: Request, res: Response): Promise<void> {
    try {
      // Validate request body with Zod
      const validatedData = CreateProjectSchema.parse(req.body);

      // Extract userId from JWT token (will be added by auth middleware)
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      // Create project
      const project = await projectService.createProject(userId, validatedData);

      logger.info(`Project created: ${project.id}`);

      res.status(201).json({
        id: project.id,
        name: project.name,
        status: project.status,
        currentPhase: project.currentPhase,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
      });
    } catch (error) {
      logger.error(`Error creating project: ${(error as Error).message}`);

      if (error instanceof Error && error.message.includes('validation')) {
        res.status(400).json({ error: 'Invalid input data' });
      } else {
        res.status(500).json({ error: 'Failed to create project' });
      }
    }
  }

  async getProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const project = await projectService.getProjectById(id);

      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }

      // Verify ownership
      if (project.userId !== userId) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }

      res.status(200).json(project);
    } catch (error) {
      logger.error(`Error fetching project: ${(error as Error).message}`);
      res.status(500).json({ error: 'Failed to fetch project' });
    }
  }

  async updateProjectMetadata(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      // Validate input
      const validatedData = UpdateProjectMetadataSchema.parse(req.body);

      // Check project ownership
      const project = await projectService.getProjectById(id);
      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }

      if (project.userId !== userId) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }

      // Update metadata
      const metadata = await projectService.updateProjectMetadata(id, validatedData);

      // Return updated project
      const updatedProject = await projectService.getProjectById(id);

      logger.info(`Project metadata updated: ${id}`);

      res.status(200).json({
        id: updatedProject?.id,
        name: updatedProject?.name,
        status: updatedProject?.status,
        currentPhase: updatedProject?.currentPhase,
        metadata,
        updatedAt: updatedProject?.updatedAt,
      });
    } catch (error) {
      logger.error(`Error updating project metadata: ${(error as Error).message}`);

      if (error instanceof Error && error.message.includes('date')) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Failed to update project' });
      }
    }
  }
}

export default new ProjectController();
