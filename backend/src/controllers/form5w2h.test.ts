import { Request, Response } from 'express';
import form5w2hController from './form5w2hController';
import form5w2hService from '../services/form5w2hService';
import { z } from 'zod';

// Mock the service
jest.mock('../services/form5w2hService');

describe('Form5W2HController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = {
      body: {},
      params: {},
    } as any;

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    } as any;
  });

  describe('createForm5W2HProject', () => {
    it('should create a Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        data: {
          what: 'Build a new feature',
          why: 'To improve user experience',
          startDate: '2026-04-01T00:00:00Z',
          endDate: '2026-05-01T00:00:00Z',
          where: 'Remote',
          who: ['CEO', 'CTO'],
          how: 'Agile methodology',
          howMuch: 50000,
        },
        createdAt: '2026-03-31T00:00:00Z',
        updatedAt: '2026-03-31T00:00:00Z',
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        name: 'Test Project',
        what: 'Build a new feature',
        why: 'To improve user experience',
        startDate: '2026-04-01',
        endDate: '2026-05-01',
        where: 'Remote',
        who: ['CEO', 'CTO'],
        how: 'Agile methodology',
        howMuch: 50000,
      };

      (form5w2hService.createForm5W2HProject as jest.Mock).mockResolvedValue(
        mockProject
      );

      await form5w2hController.createForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.json).toHaveBeenCalledWith(mockProject);
    });

    it('should return 401 if user is not authenticated', async () => {
      (mockRequest as any).userId = undefined;

      await form5w2hController.createForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Unauthorized',
        code: 'UNAUTHORIZED',
      });
    });

    it('should return 400 for validation errors', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        name: 'Test Project',
        what: '', // Invalid: empty string
        why: 'Test',
        startDate: '2026-04-01',
        endDate: '2026-05-01',
        where: 'Remote',
        who: ['CEO'],
        how: 'Test',
        howMuch: 50000,
      };

      // The validation will fail naturally since we're not mocking it
      await form5w2hController.createForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalled();
      const call = (mockResponse.json as jest.Mock).mock.calls[0][0];
      expect(call.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('getForm5W2HProject', () => {
    it('should get a Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        data: {
          what: 'Build a new feature',
          why: 'To improve user experience',
          startDate: '2026-04-01T00:00:00Z',
          endDate: '2026-05-01T00:00:00Z',
          where: 'Remote',
          who: ['CEO', 'CTO'],
          how: 'Agile methodology',
          howMuch: 50000,
        },
        createdAt: '2026-03-31T00:00:00Z',
        updatedAt: '2026-03-31T00:00:00Z',
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { id: 'proj-123' };

      (form5w2hService.getForm5W2HProject as jest.Mock).mockResolvedValue(
        mockProject
      );

      await form5w2hController.getForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockProject);
    });

    it('should return 404 if project not found', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { id: 'nonexistent' };

      (form5w2hService.getForm5W2HProject as jest.Mock).mockRejectedValue(
        new Error('Project not found')
      );

      await form5w2hController.getForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Project not found',
        code: 'NOT_FOUND',
      });
    });

    it('should return 403 if user does not own project', async () => {
      (mockRequest as any).userId = 'user-456';
      (mockRequest as any).params = { id: 'proj-123' };

      (form5w2hService.getForm5W2HProject as jest.Mock).mockRejectedValue(
        new Error('Unauthorized')
      );

      await form5w2hController.getForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(403);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Forbidden',
        code: 'FORBIDDEN',
      });
    });
  });

  describe('updateForm5W2H', () => {
    it('should update Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        data: {
          what: 'Updated feature',
          why: 'To improve user experience',
          startDate: '2026-04-01T00:00:00Z',
          endDate: '2026-05-01T00:00:00Z',
          where: 'Remote',
          who: ['CEO', 'CTO'],
          how: 'Agile methodology',
          howMuch: 60000,
        },
        createdAt: '2026-03-31T00:00:00Z',
        updatedAt: '2026-03-31T01:00:00Z',
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { id: 'proj-123' };
      (mockRequest as any).body = {
        what: 'Updated feature',
        howMuch: 60000,
      };

      (form5w2hService.updateForm5W2H as jest.Mock).mockResolvedValue(
        mockProject
      );

      await form5w2hController.updateForm5W2H(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockProject);
    });
  });

  describe('deleteForm5W2HProject', () => {
    it('should delete a Form5W2H project successfully', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { id: 'proj-123' };

      (form5w2hService.deleteForm5W2HProject as jest.Mock).mockResolvedValue({
        success: true,
      });

      await form5w2hController.deleteForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(204);
      expect(mockResponse.send).toHaveBeenCalled();
    });

    it('should return 404 if project not found', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { id: 'nonexistent' };

      (form5w2hService.deleteForm5W2HProject as jest.Mock).mockRejectedValue(
        new Error('Project not found')
      );

      await form5w2hController.deleteForm5W2HProject(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Project not found',
        code: 'NOT_FOUND',
      });
    });
  });
});
