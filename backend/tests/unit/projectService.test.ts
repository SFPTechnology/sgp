import { ProjectService } from '../../src/services/projectService';
import { prisma } from '../../src/config/database';

jest.mock('../../src/config/database', () => ({
  prisma: {
    project: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
    projectMetadata: {
      upsert: jest.fn(),
    },
  },
}));

describe('ProjectService', () => {
  const projectService = new ProjectService();
  const mockUserId = 'user-123';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createProject', () => {
    it('should create a project with metadata', async () => {
      const createData = {
        name: 'Test Project',
        description: 'Test Description',
        objective: 'Test Objective',
        metadata: {
          what: 'What to do',
          why: 'Why to do it',
          how_much_budget: 5000,
        },
      };

      const mockProject = {
        id: 'proj-123',
        userId: mockUserId,
        name: 'Test Project',
        description: 'Test Description',
        objective: 'Test Objective',
        status: 'SETUP',
        currentPhase: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        archivedAt: null,
        metadata: {
          id: 'meta-123',
          projectId: 'proj-123',
          what: 'What to do',
          why: 'Why to do it',
          when_start: null,
          when_end: null,
          where_location: null,
          who_stakeholders: [],
          how_approach: null,
          how_much_budget: 5000,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      };

      (prisma.project.create as jest.Mock).mockResolvedValue(mockProject);

      const result = await projectService.createProject(mockUserId, createData);

      expect(result).toEqual(mockProject);
      expect(prisma.project.create).toHaveBeenCalled();
    });

    it('should create a project without metadata', async () => {
      const createData = {
        name: 'Simple Project',
      };

      const mockProject = {
        id: 'proj-456',
        userId: mockUserId,
        name: 'Simple Project',
        description: null,
        objective: null,
        status: 'SETUP',
        currentPhase: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        archivedAt: null,
        metadata: null,
      };

      (prisma.project.create as jest.Mock).mockResolvedValue(mockProject);

      const result = await projectService.createProject(mockUserId, createData);

      expect(result).toEqual(mockProject);
    });

    it('should throw error on database failure', async () => {
      const createData = {
        name: 'Test Project',
      };

      (prisma.project.create as jest.Mock).mockRejectedValue(
        new Error('Database error')
      );

      await expect(
        projectService.createProject(mockUserId, createData)
      ).rejects.toThrow('Failed to create project');
    });
  });

  describe('getProjectById', () => {
    it('should retrieve a project', async () => {
      const projectId = 'proj-123';
      const mockProject = {
        id: projectId,
        userId: mockUserId,
        name: 'Test Project',
        description: null,
        objective: null,
        status: 'SETUP',
        currentPhase: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        archivedAt: null,
        metadata: null,
        phases: [],
      };

      (prisma.project.findUnique as jest.Mock).mockResolvedValue(mockProject);

      const result = await projectService.getProjectById(projectId);

      expect(result).toEqual(mockProject);
      expect(prisma.project.findUnique).toHaveBeenCalledWith({
        where: { id: projectId },
        include: {
          metadata: true,
          phases: true,
        },
      });
    });
  });

  describe('updateProjectMetadata', () => {
    it('should update metadata with valid dates', async () => {
      const projectId = 'proj-123';
      const updateData = {
        what: 'Updated what',
        when_start: '2026-04-01T00:00:00Z',
        when_end: '2026-06-30T00:00:00Z',
      };

      const mockMetadata = {
        id: 'meta-123',
        projectId,
        what: 'Updated what',
        why: null,
        when_start: new Date('2026-04-01'),
        when_end: new Date('2026-06-30'),
        where_location: null,
        who_stakeholders: [],
        how_approach: null,
        how_much_budget: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.projectMetadata.upsert as jest.Mock).mockResolvedValue(
        mockMetadata
      );

      const result = await projectService.updateProjectMetadata(
        projectId,
        updateData
      );

      expect(result).toEqual(mockMetadata);
    });

    it('should reject invalid date range', async () => {
      const projectId = 'proj-123';
      const updateData = {
        when_start: '2026-06-30T00:00:00Z',
        when_end: '2026-04-01T00:00:00Z', // End before start
      };

      await expect(
        projectService.updateProjectMetadata(projectId, updateData)
      ).rejects.toThrow('End date must be after start date');
    });
  });
});
