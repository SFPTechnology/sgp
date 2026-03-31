import { z } from 'zod'

export const projectFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Nome do projeto é obrigatório')
    .max(255, 'Nome não pode exceder 255 caracteres'),
  description: z
    .string()
    .min(1, 'Descrição é obrigatória')
    .max(1000, 'Descrição não pode exceder 1000 caracteres'),
  objective: z
    .string()
    .min(1, 'Objetivo é obrigatório')
    .max(1000, 'Objetivo não pode exceder 1000 caracteres'),
})

export type ProjectFormData = z.infer<typeof projectFormSchema>
