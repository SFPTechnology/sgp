import ProjectForm from '../components/ProjectForm'

export default function SetupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">SGP</h1>
          <p className="text-gray-600">Sistema de Gestão de Projetos</p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">Novo Projeto</h2>
          <p className="text-sm text-gray-600">Preencha os dados para iniciar seu projeto</p>
        </div>

        <ProjectForm />

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Todos os campos são obrigatórios para continuar
          </p>
        </div>
      </div>
    </div>
  )
}
