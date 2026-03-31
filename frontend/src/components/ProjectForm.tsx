import { useProjectForm } from '../hooks/useProjectForm'

interface ProjectFormProps {
  onSuccess?: (projectId: string) => void
}

export default function ProjectForm({ onSuccess }: ProjectFormProps) {
  const { form, isSubmitting, onSubmit } = useProjectForm(onSuccess)
  const { register, formState: { errors, isValid }, watch } = form

  const nameValue = watch('name')
  const descriptionValue = watch('description')
  const objectiveValue = watch('objective')

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Name Field */}
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-gray-900">
          Nome do Projeto <span className="text-red-500">*</span>
        </label>
        <input
          {...register('name')}
          id="name"
          type="text"
          placeholder="Digite o nome do projeto"
          maxLength={255}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        <div className="flex justify-between items-center">
          {errors.name && (
            <span className="text-sm text-red-500">{errors.name.message}</span>
          )}
          <span className={`text-xs ${nameValue?.length === 255 ? 'text-red-500' : 'text-gray-500'}`}>
            {nameValue?.length || 0}/255
          </span>
        </div>
      </div>

      {/* Description Field */}
      <div className="space-y-2">
        <label htmlFor="description" className="block text-sm font-medium text-gray-900">
          Descrição Breve <span className="text-red-500">*</span>
        </label>
        <textarea
          {...register('description')}
          id="description"
          placeholder="Digite a descrição do projeto"
          maxLength={1000}
          rows={4}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        <div className="flex justify-between items-center">
          {errors.description && (
            <span className="text-sm text-red-500">{errors.description.message}</span>
          )}
          <span className={`text-xs ${descriptionValue?.length === 1000 ? 'text-red-500' : 'text-gray-500'}`}>
            {descriptionValue?.length || 0}/1000
          </span>
        </div>
      </div>

      {/* Objective Field */}
      <div className="space-y-2">
        <label htmlFor="objective" className="block text-sm font-medium text-gray-900">
          Objetivo do Projeto <span className="text-red-500">*</span>
        </label>
        <textarea
          {...register('objective')}
          id="objective"
          placeholder="Digite o objetivo do projeto"
          maxLength={1000}
          rows={4}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
            errors.objective ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        <div className="flex justify-between items-center">
          {errors.objective && (
            <span className="text-sm text-red-500">{errors.objective.message}</span>
          )}
          <span className={`text-xs ${objectiveValue?.length === 1000 ? 'text-red-500' : 'text-gray-500'}`}>
            {objectiveValue?.length || 0}/1000
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!isValid || isSubmitting}
        className={`w-full px-4 py-2 rounded-lg font-medium text-white transition-colors ${
          isValid && !isSubmitting
            ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
            : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Iniciando Projeto...
          </span>
        ) : (
          'Iniciar Projeto'
        )}
      </button>
    </form>
  )
}
