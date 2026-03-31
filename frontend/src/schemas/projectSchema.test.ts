import { describe, it, expect } from 'vitest'
import { projectFormSchema } from './projectSchema'

describe('projectFormSchema', () => {
  it('should validate a correct project form', () => {
    const data = {
      name: 'Test Project',
      description: 'This is a test project description',
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(true)
  })

  it('should reject empty name', () => {
    const data = {
      name: '',
      description: 'This is a test project description',
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should reject name exceeding 255 characters', () => {
    const data = {
      name: 'a'.repeat(256),
      description: 'This is a test project description',
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should reject empty description', () => {
    const data = {
      name: 'Test Project',
      description: '',
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should reject description exceeding 1000 characters', () => {
    const data = {
      name: 'Test Project',
      description: 'a'.repeat(1001),
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should reject empty objective', () => {
    const data = {
      name: 'Test Project',
      description: 'This is a test project description',
      objective: '',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should reject objective exceeding 1000 characters', () => {
    const data = {
      name: 'Test Project',
      description: 'This is a test project description',
      objective: 'a'.repeat(1001),
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(false)
  })

  it('should validate with exactly 255 characters in name', () => {
    const data = {
      name: 'a'.repeat(255),
      description: 'This is a test project description',
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(true)
  })

  it('should validate with exactly 1000 characters in description', () => {
    const data = {
      name: 'Test Project',
      description: 'a'.repeat(1000),
      objective: 'To test the form validation',
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(true)
  })

  it('should validate with exactly 1000 characters in objective', () => {
    const data = {
      name: 'Test Project',
      description: 'This is a test project description',
      objective: 'a'.repeat(1000),
    }

    const result = projectFormSchema.safeParse(data)
    expect(result.success).toBe(true)
  })
})
