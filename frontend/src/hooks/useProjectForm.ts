import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectFormSchema, type ProjectFormData } from '../schemas/projectSchema'
import { projectService } from '../services/projectService'
import { toast } from 'sonner'

export const useProjectForm = (onSuccess?: (projectId: string) => void) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      description: '',
      objective: '',
    },
  })

  const onSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true)
    try {
      const result = await projectService.createProject(data)
      toast.success('Projeto criado com sucesso!')

      if (onSuccess) {
        onSuccess(result.id)
      } else {
        // Redirect to project scope page
        window.location.href = `/projects/${result.id}/scope`
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao criar projeto'
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    form,
    isSubmitting,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
