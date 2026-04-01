import { prisma } from '../config/database';
import { generatePDF, ProjectData as PDFProjectData } from '../utils/pdfGenerator';
import { generateDOCX } from '../utils/docxGenerator';
import { logger } from '../config/database';

export interface GenerateDocumentRequest {
  projectId: string;
  format: 'pdf' | 'docx';
}

export interface DocumentResponse {
  documentId: string;
  projectId: string;
  format: string;
  url: string;
  createdAt: string;
  version: number;
}

/**
 * Document Service
 * Handles document generation, storage, and retrieval
 */
export class DocumentService {
  /**
   * Generate and save a document from Form5W2H data
   */
  async generateForm5W2HDocument(
    userId: string,
    request: GenerateDocumentRequest,
    ipAddress?: string,
    userAgent?: string
  ): Promise<DocumentResponse> {
    try {
      // 1. Fetch project with metadata
      const project = await prisma.project.findUnique({
        where: { id: request.projectId },
        include: {
          user: true,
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

      if (!project.metadata) {
        throw new Error('Project metadata not found');
      }

      // 2. Validate format
      const validFormats = ['pdf', 'docx'];
      if (!validFormats.includes(request.format)) {
        throw new Error('Invalid format');
      }

      // 3. Get the latest version number for this project+format
      const latestDoc = await prisma.document.findFirst({
        where: {
          projectId: request.projectId,
          format: request.format.toUpperCase(),
        },
        orderBy: { version: 'desc' },
        select: { version: true },
      });

      const version = (latestDoc?.version || 0) + 1;

      // 4. Generate document
      const fileName = `scope-${request.projectId}-${Date.now()}.${request.format}`;
      const documentBuffer = await this.generateDocumentBuffer(project, request.format, version);

      // 5. Create document metadata in database (without uploading to Supabase for now)
      // In production, this would upload to Supabase Storage
      // For MVP, we'll store the path as local storage reference
      const filePath = `documents/${request.projectId}/${fileName}`;

      const document = await prisma.document.create({
        data: {
          projectId: request.projectId,
          userId: userId,
          format: request.format.toUpperCase(),
          filePath: filePath,
          fileName: fileName,
          fileSize: documentBuffer.length,
          version: version,
          ipAddress: ipAddress,
          userAgent: userAgent,
        },
      });

      // 6. Log audit trail
      await this.logDocumentGeneration(request.projectId, userId, request.format, version);

      logger.info(`Document generated: ${document.id} (${request.format.toUpperCase()})`);

      return {
        documentId: document.id,
        projectId: document.projectId,
        format: document.format,
        url: this.generateDownloadUrl(document.id, fileName),
        createdAt: document.createdAt.toISOString(),
        version: document.version,
      };
    } catch (error) {
      logger.error(`Error generating document: ${(error as Error).message}`);
      throw new Error((error as Error).message);
    }
  }

  /**
   * Get a document for download
   */
  async getDocumentForDownload(documentId: string, userId: string) {
    try {
      const document = await prisma.document.findUnique({
        where: { id: documentId },
      });

      if (!document) {
        throw new Error('Document not found');
      }

      // Verify ownership
      if (document.userId !== userId) {
        throw new Error('Unauthorized');
      }

      return document;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }

  /**
   * List all documents for a project
   */
  async listProjectDocuments(projectId: string, userId: string) {
    try {
      // Verify project exists and belongs to user
      const project = await prisma.project.findUnique({
        where: { id: projectId },
        select: { userId: true },
      });

      if (!project) {
        throw new Error('Project not found');
      }

      if (project.userId !== userId) {
        throw new Error('Unauthorized');
      }

      const documents = await prisma.document.findMany({
        where: { projectId: projectId },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          format: true,
          createdAt: true,
          version: true,
          fileName: true,
        },
      });

      return documents.map(doc => ({
        documentId: doc.id,
        format: doc.format,
        createdAt: doc.createdAt.toISOString(),
        version: doc.version,
        fileName: doc.fileName,
        url: this.generateDownloadUrl(doc.id, doc.fileName),
      }));
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }

  /**
   * Generate document buffer (PDF or DOCX)
   */
  private async generateDocumentBuffer(
    project: any,
    format: string,
    version: number
  ): Promise<Buffer> {
    const projectData = {
      id: project.id,
      name: project.name,
      metadata: {
        what: project.metadata.what,
        why: project.metadata.why,
        startDate: project.metadata.when_start,
        endDate: project.metadata.when_end,
        where: project.metadata.where_location,
        who: project.metadata.who_stakeholders,
        how: project.metadata.how_approach,
        howMuch: Number(project.metadata.how_much_budget) || 0,
      },
      createdAt: project.createdAt,
    };

    const documentMetadata = {
      projectId: project.id,
      projectName: project.name,
      managerName: project.user?.name || 'Unknown',
      generatedAt: new Date(),
      version: version,
    };

    if (format === 'pdf') {
      return generatePDF(projectData as PDFProjectData, documentMetadata);
    } else if (format === 'docx') {
      return await generateDOCX(projectData, documentMetadata);
    } else {
      throw new Error('Unsupported format');
    }
  }

  /**
   * Generate download URL for document
   */
  private generateDownloadUrl(documentId: string, fileName: string): string {
    // In production, this would be a Supabase Storage URL
    // For MVP, return API endpoint
    return `/api/documents/${documentId}/download`;
  }

  /**
   * Log document generation for audit trail
   */
  private async logDocumentGeneration(
    projectId: string,
    userId: string,
    format: string,
    version: number
  ) {
    try {
      await prisma.auditLog.create({
        data: {
          projectId: projectId,
          userId: userId,
          action: 'DOCUMENT_GENERATED',
          entityType: 'document',
          entityId: `${format.toUpperCase()}-v${version}`,
          changes: {
            format: format,
            version: version,
            timestamp: new Date().toISOString(),
          },
        },
      });
    } catch (error) {
      logger.warn(`Failed to log document generation: ${(error as Error).message}`);
      // Don't fail the request if audit logging fails
    }
  }
}

export default new DocumentService();
