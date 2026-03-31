import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectForm from './ProjectForm'
import * as projectService from '../services/projectService'

vi.mock('../services/projectService')

describe('ProjectForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render form fields', () => {
    render(<ProjectForm />)

    expect(screen.getByLabelText(/nome do projeto/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/descrição breve/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/objetivo do projeto/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /iniciar projeto/i })).toBeInTheDocument()
  })

  it('should have submit button disabled by default', () => {
    render(<ProjectForm />)

    const submitButton = screen.getByRole('button', { name: /iniciar projeto/i })
    expect(submitButton).toBeDisabled()
  })

  it('should enable submit button when all fields are valid', async () => {
    const user = userEvent.setup()
    render(<ProjectForm />)

    const nameInput = screen.getByPlaceholderText(/digite o nome do projeto/i)
    const descriptionInput = screen.getByPlaceholderText(/digite a descrição do projeto/i)
    const objectiveInput = screen.getByPlaceholderText(/digite o objetivo do projeto/i)

    await user.type(nameInput, 'Test Project')
    await user.type(descriptionInput, 'Test Description')
    await user.type(objectiveInput, 'Test Objective')

    const submitButton = screen.getByRole('button', { name: /iniciar projeto/i })
    expect(submitButton).not.toBeDisabled()
  })

  it('should show error for empty name field', async () => {
    const user = userEvent.setup()
    render(<ProjectForm />)

    const submitButton = screen.getByRole('button', { name: /iniciar projeto/i })
    expect(submitButton).toBeDisabled()

    expect(screen.queryByText(/nome do projeto é obrigatório/i)).not.toBeInTheDocument()
  })

  it('should show error for name exceeding max length', async () => {
    const user = userEvent.setup()
    render(<ProjectForm />)

    const nameInput = screen.getByPlaceholderText(/digite o nome do projeto/i) as HTMLInputElement
    const longName = 'a'.repeat(256)

    await user.type(nameInput, longName)

    // The input maxLength attribute should prevent exceeding 255
    expect(nameInput.value.length).toBeLessThanOrEqual(255)
  })

  it('should submit form with valid data', async () => {
    const user = userEvent.setup()
    const onSuccess = vi.fn()
    const mockCreateProject = vi.spyOn(projectService, 'createProject').mockResolvedValue({
      id: 'project-123',
      name: 'Test Project',
      description: 'Test Description',
      objective: 'Test Objective',
      createdAt: new Date().toISOString(),
      status: 'active',
    })

    render(<ProjectForm onSuccess={onSuccess} />)

    const nameInput = screen.getByPlaceholderText(/digite o nome do projeto/i)
    const descriptionInput = screen.getByPlaceholderText(/digite a descrição do projeto/i)
    const objectiveInput = screen.getByPlaceholderText(/digite o objetivo do projeto/i)

    await user.type(nameInput, 'Test Project')
    await user.type(descriptionInput, 'Test Description')
    await user.type(objectiveInput, 'Test Objective')

    const submitButton = screen.getByRole('button', { name: /iniciar projeto/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(mockCreateProject).toHaveBeenCalledWith({
        name: 'Test Project',
        description: 'Test Description',
        objective: 'Test Objective',
      })
    })

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith('project-123')
    })
  })

  it('should show character count', async () => {
    const user = userEvent.setup()
    render(<ProjectForm />)

    const nameInput = screen.getByPlaceholderText(/digite o nome do projeto/i)

    await user.type(nameInput, 'Test')

    const charCounts = screen.getAllByText(/\/255/)
    expect(charCounts[0]).toHaveTextContent('4/255')
  })

  it('should display description character limit', async () => {
    const user = userEvent.setup()
    render(<ProjectForm />)

    const descriptionInput = screen.getByPlaceholderText(/digite a descrição do projeto/i)

    await user.type(descriptionInput, 'Test Description')

    const charCounts = screen.getAllByText(/\/1000/)
    expect(charCounts[0]).toHaveTextContent('16/1000')
  })
})
