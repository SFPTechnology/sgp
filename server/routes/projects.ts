import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import { Form5W2HSchema } from '../../frontend/src/schemas/form5w2h.schema';
import { Response } from 'express';

const router = Router();
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

// POST /api/projects/5w2h - Create new project
router.post(
  '/5w2h',
  authMiddleware,
  validateBody(Form5W2HSchema),
  async (req: AuthRequest, res: Response) => {
    try {
      const { data, error } = await supabase
        .from('projects_5w2h')
        .insert([
          {
            user_id: req.userId,
            data: req.body,
          }
        ])
        .select()
        .single();

      if (error) throw error;

      res.status(201).json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create project', code: 'CREATE_ERROR' });
    }
  }
);

// GET /api/projects/:id - Get project by ID
router.get(
  '/:id',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { data, error } = await supabase
        .from('projects_5w2h')
        .select()
        .eq('id', req.params.id)
        .eq('user_id', req.userId)
        .single();

      if (error || !data) {
        return res.status(404).json({ error: 'Project not found', code: 'NOT_FOUND' });
      }

      res.json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch project', code: 'FETCH_ERROR' });
    }
  }
);

// PUT /api/projects/:id - Update project
router.put(
  '/:id',
  authMiddleware,
  validateBody(Form5W2HSchema.partial()),
  async (req: AuthRequest, res: Response) => {
    try {
      const { data, error } = await supabase
        .from('projects_5w2h')
        .update({ data: req.body })
        .eq('id', req.params.id)
        .eq('user_id', req.userId)
        .select()
        .single();

      if (error || !data) {
        return res.status(404).json({ error: 'Project not found', code: 'NOT_FOUND' });
      }

      res.json(data);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update project', code: 'UPDATE_ERROR' });
    }
  }
);

// DELETE /api/projects/:id - Delete project
router.delete(
  '/:id',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { error } = await supabase
        .from('projects_5w2h')
        .delete()
        .eq('id', req.params.id)
        .eq('user_id', req.userId);

      if (error) throw error;

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete project', code: 'DELETE_ERROR' });
    }
  }
);

export default router;
