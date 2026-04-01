import form5w2hService from './form5w2hService';
import { prisma } from '../config/database';

// Mock Prisma
jest.mock('../config/database', () => ({
  prisma: {
    project: {
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
    projectMetadata: {
      upsert: jest.fn(),
    },
  },
}));

describe('Form5W2HService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createForm5W2HProject', () => {
    it('should create a Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        status: 'SETUP',
        createdAt: new Date('2026-03-31'),
        updatedAt: new Date('2026-03-31'),
        metadata: {
          id: 'meta-123',
          projectId: 'proj-123',
          what: 'Build a new feature',
          why: 'To improve user experience',
          when_start: new Date('2026-04-01'),
          when_end: new Date('2026-05-01'),
          where_location: 'Remote',
          who_stakeholders: ['CEO', 'CTO'],
          how_approach: 'Agile methodology',
          how_much_budget: 50000n,
          createdAt: new Date('2026-03-31'),
          updatedAt: new Date('2026-03-31'),
        },
      };

      (prisma.project.create as jest.Mock).mockResolvedValue(mockProject);

      const result = await form5w2hService.createForm5W2HProject('user-123', {
        name: 'Test Project',
        what: 'Build a new feature',
        why: 'To improve user experience',
        startDate: new Date('2026-04-01'),
        endDate: new Date('2026-05-01'),
        where: 'Remote',
        who: ['CEO', 'CTO'],
        how: 'Agile methodology',
        howMuch: 50000,
      });

      expect(result.id).toBe('proj-123');
      expect(result.name).toBe('Test Project');
      expect(result.data.what).toBe('Build a new feature');
      expect(result.data.howMuch).toBe(50000);
    });

    it('should throw error if project creation fails', async () => {
      (prisma.project.create as jest.Mock).mockRejectedValue(
        new Error('Database error')
      );

      await expect(
        form5w2hService.createForm5W2HProject('user-123', {
          name: 'Test Project',
          what: 'Test',
          why: 'Test',
          startDate: new Date('2026-04-01'),
          endDate: new Date('2026-05-01'),
          where: 'Remote',
          who: ['CEO'],
          how: 'Test',
          howMuch: 50000,
        })
      ).rejects.toThrow('Failed to create Form5W2H project');
    });
  });

  describe('getForm5W2HProject', () => {
    it('should get a Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        status: 'SETUP',
        createdAt: new Date('2026-03-31'),
        updatedAt: new Date('2026-03-31'),
        metadata: {
          id: 'meta-123',
          projectId: 'proj-123',
          what: 'Build a new feature',
          why: 'To improve user experience',
          when_start: new Date('2026-04-01'),
          when_end: new Date('2026-05-01'),
          where_location: 'Remote',
          who_stakeholders: ['CEO', 'CTO'],
          how_approach: 'Agile methodology',
          how_much_budget: 50000n,
          createdAt: new Date('2026-03-31'),
          updatedAt: new Date('2026-03-31'),
        },
      };

      (prisma.project.findUnique as jest.Mock).mockResolvedValue(mockProject);

      const result = await form5w2hService.getForm5W2HProject(
        'proj-123',
        'user-123'
      );

      expect(result.id).toBe('proj-123');
      expect(result.userId).toBe('user-123');
      expect(result.data.what).toBe('Build a new feature');
    });

    it('should throw error if project not found', async () => {
      (prisma.project.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        form5w2hService.getForm5W2HProject('nonexistent', 'user-123')
      ).rejects.toThrow('Project not found');
    });

    it('should throw error if user does not own project', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-456',
        name: 'Test Project',
        metadata: null,
      };

      (prisma.project.findUnique as jest.Mock).mockResolvedValue(mockProject);

      await expect(
        form5w2hService.getForm5W2HProject('proj-123', 'user-123')
      ).rejects.toThrow('Unauthorized');
    });
  });

  describe('updateForm5W2H', () => {
    it('should update Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
        status: 'SETUP',
        createdAt: new Date('2026-03-31'),
        updatedAt: new Date('2026-03-31'),
        metadata: {
          id: 'meta-123',
          projectId: 'proj-123',
          what: 'Original feature',
          why: 'Original reason',
          when_start: new Date('2026-04-01'),
          when_end: new Date('2026-05-01'),
          where_location: 'Remote',
          who_stakeholders: ['CEO'],
          how_approach: 'Original approach',
          how_much_budget: 50000n,
          createdAt: new Date('2026-03-31'),
          updatedAt: new Date('2026-03-31'),
        },
      };

      const updatedProject = {
        ...mockProject,
        metadata: {
          ...mockProject.metadata,
          what: 'Updated feature',
          updatedAt: new Date('2026-03-31T01:00:00Z'),
        },
      };

      (prisma.project.findUnique as jest.Mock)
        .mockResolvedValueOnce(mockProject) // First call in updateForm5W2H
        .mockResolvedValueOnce(updatedProject); // Second call to get updated data

      (prisma.projectMetadata.upsert as jest.Mock).mockResolvedValue({
        ...updatedProject.metadata,
      });

      const result = await form5w2hService.updateForm5W2H('proj-123', 'user-123', {
        what: 'Updated feature',
      });

      expect(result.id).toBe('proj-123');
      expect(result.data.what).toBe('Updated feature');
    });

    it('should throw error if project not found during update', async () => {
      (prisma.project.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        form5w2hService.updateForm5W2H('nonexistent', 'user-123', {
          what: 'Updated',
        })
      ).rejects.toThrow('Project not found');
    });
  });

  describe('deleteForm5W2HProject', () => {
    it('should delete a Form5W2H project successfully', async () => {
      const mockProject = {
        id: 'proj-123',
        userId: 'user-123',
        name: 'Test Project',
      };

      (prisma.project.findUnique as jest.Mock).mockResolvedValue(mockProject);
      (prisma.project.delete as jest.Mock).mockResolvedValue(mockProject);

      const result = await form5w2hService.deleteForm5W2HProject(
        'proj-123',
        'user-123'
      );

      expect(result.success).toBe(true);
    });

    it('should throw error if project not found', async () => {
      (prisma.project.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        form5w2hService.deleteForm5W2HProject('nonexistent', 'user-123')
      ).rejects.toThrow('Project not found');
    });
  });
});
