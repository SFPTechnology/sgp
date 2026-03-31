import { prisma } from '../config/database';
import { CreateProjectInput, UpdateProjectMetadataInput } from '../schemas/projectSchema';
import { Decimal } from '@prisma/client/runtime/library';

export class ProjectService {
  async createProject(userId: string, data: CreateProjectInput) {
    try {
      const project = await prisma.project.create({
        data: {
          userId,
          name: data.name,
          description: data.description,
          objective: data.objective,
          status: 'SETUP',
          metadata: data.metadata
            ? {
                create: {
                  what: data.metadata.what,
                  why: data.metadata.why,
                  when_start: data.metadata.when_start ? new Date(data.metadata.when_start) : null,
                  when_end: data.metadata.when_end ? new Date(data.metadata.when_end) : null,
                  where_location: data.metadata.where_location,
                  who_stakeholders: data.metadata.who_stakeholders || [],
                  how_approach: data.metadata.how_approach,
                  how_much_budget: data.metadata.how_much_budget
                    ? new Decimal(data.metadata.how_much_budget)
                    : null,
                },
              }
            : undefined,
        },
        include: {
          metadata: true,
        },
      });

      return project;
    } catch (error) {
      throw new Error(`Failed to create project: ${(error as Error).message}`);
    }
  }

  async getProjectById(id: string) {
    try {
      const project = await prisma.project.findUnique({
        where: { id },
        include: {
          metadata: true,
          phases: true,
        },
      });

      return project;
    } catch (error) {
      throw new Error(`Failed to fetch project: ${(error as Error).message}`);
    }
  }

  async updateProjectMetadata(projectId: string, data: UpdateProjectMetadataInput) {
    try {
      // Validate dates if both are provided
      if (data.when_start && data.when_end) {
        const start = new Date(data.when_start);
        const end = new Date(data.when_end);
        if (end < start) {
          throw new Error('End date must be after start date');
        }
      }

      const metadata = await prisma.projectMetadata.upsert({
        where: { projectId },
        create: {
          projectId,
          what: data.what,
          why: data.why,
          when_start: data.when_start ? new Date(data.when_start) : null,
          when_end: data.when_end ? new Date(data.when_end) : null,
          where_location: data.where_location,
          who_stakeholders: data.who_stakeholders || [],
          how_approach: data.how_approach,
          how_much_budget: data.how_much_budget ? new Decimal(data.how_much_budget) : null,
        },
        update: {
          what: data.what,
          why: data.why,
          when_start: data.when_start ? new Date(data.when_start) : undefined,
          when_end: data.when_end ? new Date(data.when_end) : undefined,
          where_location: data.where_location,
          who_stakeholders: data.who_stakeholders,
          how_approach: data.how_approach,
          how_much_budget: data.how_much_budget ? new Decimal(data.how_much_budget) : undefined,
        },
      });

      return metadata;
    } catch (error) {
      throw new Error(`Failed to update project metadata: ${(error as Error).message}`);
    }
  }
}

export default new ProjectService();
