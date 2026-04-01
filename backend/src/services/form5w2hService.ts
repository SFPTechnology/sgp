import { prisma } from '../config/database';
import { Form5W2HInput, CreateForm5W2HProjectInput } from '../schemas/projectSchema';
import { Decimal } from '@prisma/client/runtime/library';

/**
 * Form5W2H Service
 * Handles business logic for creating and managing 5W2H project data
 */
export class Form5W2HService {
  /**
   * Create a new project with Form5W2H data
   */
  async createForm5W2HProject(userId: string, data: CreateForm5W2HProjectInput) {
    try {
      const project = await prisma.project.create({
        data: {
          userId,
          name: data.name,
          status: 'SETUP',
          metadata: {
            create: {
              what: data.what,
              why: data.why,
              when_start: data.startDate,
              when_end: data.endDate,
              where_location: data.where,
              who_stakeholders: data.who,
              how_approach: data.how,
              how_much_budget: new Decimal(data.howMuch),
            },
          },
        },
        include: {
          metadata: true,
        },
      });

      return this.formatProjectResponse(project);
    } catch (error) {
      throw new Error(`Failed to create Form5W2H project: ${(error as Error).message}`);
    }
  }

  /**
   * Get a project with its Form5W2H data
   */
  async getForm5W2HProject(projectId: string, userId: string) {
    try {
      const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: {
          metadata: true,
        },
      });

      if (!project) {
        throw new Error('Project not found');
      }

      // Verify ownership
      if (project.userId !== userId) {
        throw new Error('Unauthorized');
      }

      return this.formatProjectResponse(project);
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }

  /**
   * Update Form5W2H data for a project
   */
  async updateForm5W2H(projectId: string, userId: string, data: Partial<Form5W2HInput>) {
    try {
      // Verify project exists and belongs to user
      const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: { metadata: true },
      });

      if (!project) {
        throw new Error('Project not found');
      }

      if (project.userId !== userId) {
        throw new Error('Unauthorized');
      }

      // Validate date range if both dates are provided
      let startDate = data.startDate;
      let endDate = data.endDate;

      if (data.startDate && data.endDate) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        if (end < start) {
          throw new Error('End date must be after or equal to start date');
        }
        startDate = data.startDate;
        endDate = data.endDate;
      } else if (data.startDate && project.metadata) {
        startDate = data.startDate;
        endDate = project.metadata.when_end || data.startDate;
      } else if (data.endDate && project.metadata) {
        startDate = project.metadata.when_start || data.endDate;
        endDate = data.endDate;
      }

      const metadata = await prisma.projectMetadata.upsert({
        where: { projectId },
        create: {
          projectId,
          what: data.what,
          why: data.why,
          when_start: startDate ? new Date(startDate) : null,
          when_end: endDate ? new Date(endDate) : null,
          where_location: data.where,
          who_stakeholders: data.who || [],
          how_approach: data.how,
          how_much_budget: data.howMuch ? new Decimal(data.howMuch) : null,
        },
        update: {
          what: data.what,
          why: data.why,
          when_start: startDate ? new Date(startDate) : undefined,
          when_end: endDate ? new Date(endDate) : undefined,
          where_location: data.where,
          who_stakeholders: data.who,
          how_approach: data.how,
          how_much_budget: data.howMuch ? new Decimal(data.howMuch) : undefined,
          updatedAt: new Date(),
        },
      });

      // Fetch updated project
      const updatedProject = await prisma.project.findUnique({
        where: { id: projectId },
        include: { metadata: true },
      });

      return this.formatProjectResponse(updatedProject);
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }

  /**
   * Delete a Form5W2H project
   */
  async deleteForm5W2HProject(projectId: string, userId: string) {
    try {
      const project = await prisma.project.findUnique({
        where: { id: projectId },
      });

      if (!project) {
        throw new Error('Project not found');
      }

      if (project.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await prisma.project.delete({
        where: { id: projectId },
      });

      return { success: true };
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }

  /**
   * Format project response to match Form5W2H structure
   */
  private formatProjectResponse(project: any) {
    return {
      id: project.id,
      userId: project.userId,
      name: project.name,
      data: {
        what: project.metadata?.what,
        why: project.metadata?.why,
        startDate: project.metadata?.when_start?.toISOString(),
        endDate: project.metadata?.when_end?.toISOString(),
        where: project.metadata?.where_location,
        who: project.metadata?.who_stakeholders || [],
        how: project.metadata?.how_approach,
        howMuch: project.metadata?.how_much_budget ? Number(project.metadata.how_much_budget) : 0,
      },
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    };
  }
}

export default new Form5W2HService();
