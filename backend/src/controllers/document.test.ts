import { Request, Response } from 'express';
import documentController from './documentController';
import documentService from '../services/documentService';

// Mock the service
jest.mock('../services/documentService');

describe('DocumentController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = {
      body: {},
      params: {},
      headers: {},
      ip: '192.168.1.1',
    } as any;

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    } as any;
  });

  describe('generateForm5W2HDocument', () => {
    it('should generate a PDF document successfully', async () => {
      const mockDocument = {
        documentId: 'doc-123',
        projectId: 'proj-123',
        format: 'PDF',
        url: '/api/documents/doc-123/download',
        createdAt: '2026-03-31T12:00:00Z',
        version: 1,
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        projectId: 'proj-123',
        format: 'pdf',
      };

      (documentService.generateForm5W2HDocument as jest.Mock).mockResolvedValue(
        mockDocument
      );

      await documentController.generateForm5W2HDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockDocument);
    });

    it('should generate a DOCX document successfully', async () => {
      const mockDocument = {
        documentId: 'doc-124',
        projectId: 'proj-123',
        format: 'DOCX',
        url: '/api/documents/doc-124/download',
        createdAt: '2026-03-31T12:00:00Z',
        version: 1,
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        projectId: 'proj-123',
        format: 'docx',
      };

      (documentService.generateForm5W2HDocument as jest.Mock).mockResolvedValue(
        mockDocument
      );

      await documentController.generateForm5W2HDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockDocument);
    });

    it('should return 401 if user is not authenticated', async () => {
      (mockRequest as any).userId = undefined;
      (mockRequest as any).body = {
        projectId: 'proj-123',
        format: 'pdf',
      };

      await documentController.generateForm5W2HDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Unauthorized',
        code: 'UNAUTHORIZED',
      });
    });

    it('should return 400 for invalid format', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        projectId: 'proj-123',
        format: 'txt',
      };

      await documentController.generateForm5W2HDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      const call = (mockResponse.json as jest.Mock).mock.calls[0][0];
      expect(call.code).toBe('VALIDATION_ERROR');
    });

    it('should return 404 if project not found', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).body = {
        projectId: 'nonexistent',
        format: 'pdf',
      };

      (documentService.generateForm5W2HDocument as jest.Mock).mockRejectedValue(
        new Error('Project not found')
      );

      await documentController.generateForm5W2HDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Project not found',
        code: 'PROJECT_NOT_FOUND',
      });
    });

    it('should return 403 if user does not own project', async () => {
      (mockRequest as any).userId = 'user-456';
      (mockRequest as any).body = {
        projectId: 'proj-123',
        format: 'pdf',
      };

      (documentService.generateForm5W2HDocument as jest.Mock).mockRejectedValue(
        new Error('Unauthorized')
      );

      await documentController.generateForm5W2HDocument(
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

  describe('downloadDocument', () => {
    it('should download a document successfully', async () => {
      const mockDocument = {
        id: 'doc-123',
        fileName: 'scope-proj-123-1234567890.pdf',
        format: 'PDF',
        createdAt: new Date('2026-03-31'),
      };

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { documentId: 'doc-123' };

      (documentService.getDocumentForDownload as jest.Mock).mockResolvedValue(
        mockDocument
      );

      await documentController.downloadDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      const call = (mockResponse.json as jest.Mock).mock.calls[0][0];
      expect(call.documentId).toBe('doc-123');
    });

    it('should return 404 if document not found', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { documentId: 'nonexistent' };

      (documentService.getDocumentForDownload as jest.Mock).mockRejectedValue(
        new Error('Document not found')
      );

      await documentController.downloadDocument(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Document not found',
        code: 'NOT_FOUND',
      });
    });
  });

  describe('listProjectDocuments', () => {
    it('should list all documents for a project', async () => {
      const mockDocuments = [
        {
          documentId: 'doc-1',
          format: 'PDF',
          createdAt: '2026-03-31T12:00:00Z',
          version: 1,
          fileName: 'scope-proj-123-1.pdf',
          url: '/api/documents/doc-1/download',
        },
        {
          documentId: 'doc-2',
          format: 'DOCX',
          createdAt: '2026-03-31T13:00:00Z',
          version: 1,
          fileName: 'scope-proj-123-2.docx',
          url: '/api/documents/doc-2/download',
        },
      ];

      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { projectId: 'proj-123' };

      (documentService.listProjectDocuments as jest.Mock).mockResolvedValue(
        mockDocuments
      );

      await documentController.listProjectDocuments(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      const call = (mockResponse.json as jest.Mock).mock.calls[0][0];
      expect(call.documents).toHaveLength(2);
      expect(call.count).toBe(2);
    });

    it('should return 404 if project not found', async () => {
      (mockRequest as any).userId = 'user-123';
      (mockRequest as any).params = { projectId: 'nonexistent' };

      (documentService.listProjectDocuments as jest.Mock).mockRejectedValue(
        new Error('Project not found')
      );

      await documentController.listProjectDocuments(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
    });
  });
});
