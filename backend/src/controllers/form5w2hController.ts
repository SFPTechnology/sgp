import { Request, Response } from 'express';
import {
  Form5W2HSchema,
  Form5W2HPartialSchema,
  CreateForm5W2HProjectSchema,
} from '../schemas/projectSchema';
import form5w2hService from '../services/form5w2hService';
import { logger } from '../config/database';
import { z } from 'zod';

/**
 * Form5W2H Controller
 * Handles HTTP requests for Form5W2H project endpoints
 */
export class Form5W2HController {
  /**
   * POST /api/projects/5w2h
   * Create a new project with Form5W2H data
   */
  async createForm5W2HProject(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      // Validate request body
      const validatedData = CreateForm5W2HProjectSchema.parse(req.body);

      // Create project
      const project = await form5w2hService.createForm5W2HProject(userId, validatedData);

      logger.info(`Form5W2H project created: ${project.id}`);

      res.status(201).json(project);
    } catch (error) {
      logger.error(`Error creating Form5W2H project: ${(error as Error).message}`);

      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation failed',
          code: 'VALIDATION_ERROR',
          details: error.errors.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        });
      } else {
        res.status(500).json({
          error: 'Failed to create project',
          code: 'CREATE_ERROR',
        });
      }
    }
  }

  /**
   * GET /api/projects/:id
   * Retrieve Form5W2H project data
   */
  async getForm5W2HProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      const project = await form5w2hService.getForm5W2HProject(id, userId);

      res.status(200).json(project);
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error fetching Form5W2H project: ${errorMsg}`);

      if (errorMsg === 'Project not found') {
        res.status(404).json({
          error: 'Project not found',
          code: 'NOT_FOUND',
        });
      } else if (errorMsg === 'Unauthorized') {
        res.status(403).json({
          error: 'Forbidden',
          code: 'FORBIDDEN',
        });
      } else {
        res.status(500).json({
          error: 'Failed to fetch project',
          code: 'FETCH_ERROR',
        });
      }
    }
  }

  /**
   * PUT /api/projects/:id
   * Update Form5W2H project data
   */
  async updateForm5W2H(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      // Validate request body (partial update allowed)
      const validatedData = Form5W2HPartialSchema.parse(req.body);

      // Update project
      const project = await form5w2hService.updateForm5W2H(id, userId, validatedData);

      logger.info(`Form5W2H project updated: ${project.id}`);

      res.status(200).json(project);
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error updating Form5W2H project: ${errorMsg}`);

      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation failed',
          code: 'VALIDATION_ERROR',
          details: error.errors.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        });
      } else if (errorMsg === 'Project not found') {
        res.status(404).json({
          error: 'Project not found',
          code: 'NOT_FOUND',
        });
      } else if (errorMsg === 'Unauthorized') {
        res.status(403).json({
          error: 'Forbidden',
          code: 'FORBIDDEN',
        });
      } else {
        res.status(500).json({
          error: 'Failed to update project',
          code: 'UPDATE_ERROR',
        });
      }
    }
  }

  /**
   * DELETE /api/projects/:id
   * Delete a Form5W2H project
   */
  async deleteForm5W2HProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      await form5w2hService.deleteForm5W2HProject(id, userId);

      logger.info(`Form5W2H project deleted: ${id}`);

      res.status(204).send();
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error deleting Form5W2H project: ${errorMsg}`);

      if (errorMsg === 'Project not found') {
        res.status(404).json({
          error: 'Project not found',
          code: 'NOT_FOUND',
        });
      } else if (errorMsg === 'Unauthorized') {
        res.status(403).json({
          error: 'Forbidden',
          code: 'FORBIDDEN',
        });
      } else {
        res.status(500).json({
          error: 'Failed to delete project',
          code: 'DELETE_ERROR',
        });
      }
    }
  }
}

export default new Form5W2HController();
