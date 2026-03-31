# SGP Frontend - Sistema de Gestão de Projetos

Frontend do Sistema de Gestão de Projetos desenvolvido com React 18, TypeScript, TailwindCSS e Vite.

## Stack Tecnológico

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Sonner** - Toast notifications
- **Vitest** - Unit testing
- **React Testing Library** - Component testing

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/         # React components
│   │   ├── ProjectForm.tsx
│   │   └── ProjectForm.test.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useProjectForm.ts
│   ├── pages/              # Page components
│   │   └── SetupPage.tsx
│   ├── schemas/            # Zod validation schemas
│   │   └── projectSchema.ts
│   ├── services/           # API services
│   │   └── projectService.ts
│   ├── test/               # Test setup
│   │   └── setup.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vitest.config.ts
└── README.md
```

## Primeiros Passos

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
cd frontend
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### Build

```bash
npm run build
```

### Testes

```bash
npm test
```

Com cobertura:
```bash
npm run test:coverage
```

Com UI:
```bash
npm run test:ui
```

### Lint

```bash
npm run lint
```

### Type Checking

```bash
npm run typecheck
```

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_NAME=SGP
```

## Componentes

### ProjectForm

Formulário para criar novos projetos com os seguintes campos:

- **Nome do Projeto** (obrigatório, max 255 caracteres)
- **Descrição Breve** (obrigatório, max 1000 caracteres)
- **Objetivo do Projeto** (obrigatório, max 1000 caracteres)

Features:
- Validação com Zod schema
- Erro inline com mensagens claras
- Counter de caracteres em tempo real
- Submit button desabilitado até validação passar
- Loading spinner durante submissão
- Toast notifications para sucesso/erro
- Redirecionamento automático após criação

## Funcionalidades

### Story 1.1 - ProjectForm Component

- [x] React project setup com Vite
- [x] TailwindCSS configurado
- [x] ProjectForm component com validação
- [x] Integração com API backend
- [x] Error handling e toast notifications
- [x] Unit tests com Vitest

### Validação de Formulário

O formulário valida:
- Campos obrigatórios
- Limite máximo de caracteres
- Padrões de entrada

### Integração com Backend

POST `/api/projects` com payload:
```json
{
  "name": "string (1-255)",
  "description": "string (1-1000)",
  "objective": "string (1-1000)"
}
```

Response esperado (201):
```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "objective": "string",
  "createdAt": "ISO8601",
  "status": "string"
}
```

## Testing

Os testes cobrem:
- Renderização de campos
- Validação de forma
- Character limits
- Submissão com dados válidos
- Error handling
- Character counter display

Rodando testes:
```bash
npm test
```

## Deploy

Para production, fazer build e servir os arquivos estáticos da pasta `dist`:

```bash
npm run build
# Servir dist/ através de um servidor web
```

## Troubleshooting

### Erro de conexão com backend
Verificar se:
1. Backend está rodando em `http://localhost:3001`
2. Variável `VITE_API_BASE_URL` está correta
3. CORS está configurado no backend

### Testes falhando
```bash
npm run typecheck  # Verificar tipos
npm run lint       # Verificar lint
```

## Próximos Passos

- [ ] Story 1.2 - Scope Definition Form
- [ ] Story 5.1 - Team Member Invitations
- [ ] Integração com roteamento (React Router)
- [ ] Redux Toolkit store (se necessário)
- [ ] Melhorias na UI/UX

## Licença

Todos os direitos reservados - Synkra
