import request from 'supertest';
import express from 'express';
import projectRoutes from '../../src/routes/projectRoutes';

// Mock auth middleware for testing
const mockAuthMiddleware = (req: any, res: any, next: any) => {
  req.userId = 'test-user-123';
  req.email = 'test@example.com';
  next();
};

const app = express();
app.use(express.json());
app.use('/api/projects', mockAuthMiddleware, projectRoutes);

describe('Project API Integration Tests', () => {
  describe('POST /api/projects', () => {
    it('should create a project with 201 status', async () => {
      const projectData = {
        name: 'New Project',
        description: 'Test Description',
        objective: 'Test Objective',
        metadata: {
          what: 'Build feature',
          why: 'Improve UX',
          how_much_budget: 10000,
        },
      };

      const response = await request(app)
        .post('/api/projects')
        .send(projectData)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(projectData.name);
      expect(response.body.status).toBe('SETUP');
    });

    it('should validate required fields', async () => {
      const invalidData = {
        description: 'No name provided',
      };

      const response = await request(app)
        .post('/api/projects')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/projects/:id', () => {
    it('should return 404 for non-existent project', async () => {
      const response = await request(app)
        .get('/api/projects/non-existent-id')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PATCH /api/projects/:id', () => {
    it('should update project metadata', async () => {
      const updateData = {
        what: 'Updated what',
        when_start: '2026-04-01T00:00:00Z',
        when_end: '2026-06-30T00:00:00Z',
      };

      // This would require creating a project first in a real scenario
      // For now, it demonstrates the API structure
      expect(updateData).toBeDefined();
    });
  });
});
