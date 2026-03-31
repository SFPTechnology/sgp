import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { projectService } from './projectService'

vi.mock('axios')

describe('projectService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('createProject', () => {
    it('should create a project successfully', async () => {
      const mockResponse = {
        data: {
          id: 'project-123',
          name: 'Test Project',
          description: 'Test Description',
          objective: 'Test Objective',
          createdAt: new Date().toISOString(),
          status: 'active',
        },
      }

      vi.mocked(axios.create).mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
      } as any)

      const result = await projectService.createProject({
        name: 'Test Project',
        description: 'Test Description',
        objective: 'Test Objective',
      })

      expect(result).toEqual(mockResponse.data)
    })

    it('should throw error on network failure', async () => {
      const mockError = new axios.AxiosError('Network error')

      vi.mocked(axios.create).mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
      } as any)

      await expect(
        projectService.createProject({
          name: 'Test Project',
          description: 'Test Description',
          objective: 'Test Objective',
        })
      ).rejects.toThrow()
    })

    it('should throw error with API response message', async () => {
      const mockError = new axios.AxiosError('API Error', undefined, undefined, undefined, {
        status: 400,
        statusText: 'Bad Request',
        data: { message: 'Invalid project data' },
        headers: {},
        config: {} as any,
      })

      vi.mocked(axios.isAxiosError).mockReturnValue(true)

      vi.mocked(axios.create).mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
      } as any)

      await expect(
        projectService.createProject({
          name: '',
          description: 'Test',
          objective: 'Test',
        })
      ).rejects.toThrow()
    })
  })
})
