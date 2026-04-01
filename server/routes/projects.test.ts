import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app';

describe('Projects API - Story 2.1', () => {
  let projectId: string;
  const validData = {
    what: 'Build e-commerce platform',
    why: 'Expand online sales',
    startDate: new Date('2026-04-01').toISOString(),
    endDate: new Date('2026-06-30').toISOString(),
    where: 'Remote',
    who: ['CEO', 'CTO'],
    how: 'Agile methodology',
    howMuch: 50000
  };

  const mockToken = 'mock-jwt-token'; // In real tests, use auth API

  describe('POST /api/projects/5w2h', () => {
    it('should create project with valid data', async () => {
      const response = await request(app)
        .post('/api/projects/5w2h')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(validData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.data.what).toBe(validData.what);
      projectId = response.body.id;
    });

    it('should return 401 without auth token', async () => {
      const response = await request(app)
        .post('/api/projects/5w2h')
        .send(validData);

      expect(response.status).toBe(401);
      expect(response.body.code).toBe('AUTH_MISSING');
    });

    it('should return 400 with invalid data', async () => {
      const invalidData = { ...validData, howMuch: -1000 };
      const response = await request(app)
        .post('/api/projects/5w2h')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData);

      expect(response.status).toBe(400);
      expect(response.body.code).toBe('VALIDATION_ERROR');
    });

    it('should validate date range (end >= start)', async () => {
      const invalidDates = {
        ...validData,
        startDate: new Date('2026-06-30').toISOString(),
        endDate: new Date('2026-04-01').toISOString()
      };
      const response = await request(app)
        .post('/api/projects/5w2h')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidDates);

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/projects/:id', () => {
    it('should retrieve saved project', async () => {
      const response = await request(app)
        .get(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${mockToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.what).toBe(validData.what);
    });

    it('should return 404 for non-existent project', async () => {
      const response = await request(app)
        .get('/api/projects/invalid-id')
        .set('Authorization', `Bearer ${mockToken}`);

      expect(response.status).toBe(404);
      expect(response.body.code).toBe('NOT_FOUND');
    });
  });

  describe('PUT /api/projects/:id', () => {
    it('should update existing project', async () => {
      const updateData = { what: 'Updated project name' };
      const response = await request(app)
        .put(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.data.what).toBe(updateData.what);
    });

    it('should return 404 for non-existent project', async () => {
      const response = await request(app)
        .put('/api/projects/invalid-id')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({ what: 'Updated' });

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/projects/:id', () => {
    it('should delete project', async () => {
      const response = await request(app)
        .delete(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${mockToken}`);

      expect(response.status).toBe(204);
    });

    it('should return 404 for non-existent project', async () => {
      const response = await request(app)
        .delete('/api/projects/invalid-id')
        .set('Authorization', `Bearer ${mockToken}`);

      expect(response.status).toBe(404);
    });
  });
});
