import axios from 'axios'
import type { ProjectFormData } from '../schemas/projectSchema'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface CreateProjectResponse {
  id: string
  name: string
  description: string
  objective: string
  createdAt: string
  status: string
}

export const projectService = {
  createProject: async (data: ProjectFormData): Promise<CreateProjectResponse> => {
    try {
      const response = await apiClient.post<CreateProjectResponse>('/api/projects', data)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message
        throw new Error(message)
      }
      throw error
    }
  },
}
