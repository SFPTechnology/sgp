import { Request, Response } from 'express';
import { z } from 'zod';
import documentService from '../services/documentService';
import { logger } from '../config/database';

// Validation schema
const GenerateDocumentSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  format: z.enum(['pdf', 'docx'], {
    errorMap: () => ({ message: 'Format must be either "pdf" or "docx"' }),
  }),
});

type GenerateDocumentInput = z.infer<typeof GenerateDocumentSchema>;

/**
 * Document Controller
 * Handles HTTP requests for document generation and downloads
 */
export class DocumentController {
  /**
   * POST /api/documents/5w2h/generate
   * Generate a PDF or DOCX document from Form5W2H data
   */
  async generateForm5W2HDocument(req: Request, res: Response): Promise<void> {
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
      const validatedData = GenerateDocumentSchema.parse(req.body);

      // Get client IP and user agent for audit trail
      const ipAddress =
        (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.ip || 'unknown';
      const userAgent = req.headers['user-agent'] || 'unknown';

      // Generate document
      const document = await documentService.generateForm5W2HDocument(
        userId,
        validatedData,
        ipAddress,
        userAgent
      );

      logger.info(`Document generated: ${document.documentId} by user ${userId}`);

      res.status(200).json(document);
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error generating document: ${errorMsg}`);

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
          code: 'PROJECT_NOT_FOUND',
        });
      } else if (errorMsg === 'Unauthorized') {
        res.status(403).json({
          error: 'Forbidden',
          code: 'FORBIDDEN',
        });
      } else if (errorMsg === 'Invalid format') {
        res.status(400).json({
          error: 'Invalid document format',
          code: 'INVALID_FORMAT',
        });
      } else if (errorMsg === 'Project metadata not found') {
        res.status(400).json({
          error: 'Project has no 5W2H data',
          code: 'NO_METADATA',
        });
      } else {
        res.status(500).json({
          error: 'Failed to generate document',
          code: 'GENERATION_ERROR',
        });
      }
    }
  }

  /**
   * GET /api/documents/:documentId/download
   * Download a generated document
   */
  async downloadDocument(req: Request, res: Response): Promise<void> {
    try {
      const { documentId } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      // Get document metadata
      const document = await documentService.getDocumentForDownload(documentId, userId);

      // For MVP, documents are generated on-the-fly for download
      // In production, retrieve from Supabase Storage
      res.status(200).json({
        message: 'Document download is prepared',
        documentId: document.id,
        fileName: document.fileName,
        format: document.format,
        createdAt: document.createdAt.toISOString(),
      });
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error downloading document: ${errorMsg}`);

      if (errorMsg === 'Document not found') {
        res.status(404).json({
          error: 'Document not found',
          code: 'NOT_FOUND',
        });
      } else if (errorMsg === 'Unauthorized') {
        res.status(403).json({
          error: 'Forbidden',
          code: 'FORBIDDEN',
        });
      } else {
        res.status(500).json({
          error: 'Failed to download document',
          code: 'DOWNLOAD_ERROR',
        });
      }
    }
  }

  /**
   * GET /api/projects/:projectId/documents
   * List all documents for a project
   */
  async listProjectDocuments(req: Request, res: Response): Promise<void> {
    try {
      const { projectId } = req.params;
      const userId = (req as any).userId;

      if (!userId) {
        res.status(401).json({
          error: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
        return;
      }

      const documents = await documentService.listProjectDocuments(projectId, userId);

      res.status(200).json({
        projectId: projectId,
        documents: documents,
        count: documents.length,
      });
    } catch (error) {
      const errorMsg = (error as Error).message;

      logger.error(`Error listing documents: ${errorMsg}`);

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
          error: 'Failed to list documents',
          code: 'LIST_ERROR',
        });
      }
    }
  }
}

export default new DocumentController();
