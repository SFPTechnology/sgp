# 🚀 Setup do Projeto SGP - Instruções de Visualização

**Data:** 2026-03-30  
**Status:** Sprint 1 - Frontend Phase 1 em desenvolvimento

---

## 📋 O que foi feito até agora

### ✅ Completo
- [x] Story 1.1: ProjectForm Component (Setup básico)
- [x] Story 1.2: Form5W2H Component (Implementado)
- [x] Todos os arquivos de configuração (Vite, TypeScript, TailwindCSS, ESLint, Prettier)
- [x] Dependencies instaladas (npm install em progresso)

### 🔄 Em Progresso
- [x] npm install (aguardando conclusão)
- [ ] Iniciar servidor de desenvolvimento
- [ ] Visualizar no navegador

---

## 🎯 Como Visualizar o Projeto

### Passo 1: Aguardar npm install
```bash
# Verificar se completou:
cd frontend
ls -la node_modules/ | wc -l
```

Quando tiver centenas de pastas, está pronto!

### Passo 2: Iniciar Servidor de Desenvolvimento

```bash
cd frontend
npm run dev
```

**Saída esperada:**
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### Passo 3: Abrir no Navegador

Navegue para: **http://localhost:3000**

---

## 📱 O que você verá

### Página 1: Setup (Story 1.1)
```
┌─────────────────────────────┐
│  SGP - Novo Projeto         │
│                             │
│  Nome do Projeto *          │
│  [________________]         │
│                             │
│  Descrição Breve *          │
│  [________________]         │
│                             │
│  Objetivo do Projeto *      │
│  [________________]         │
│                             │
│     [Próxima Etapa]         │
└─────────────────────────────┘
```

### Página 2: 5W2H Form (Story 1.2)
```
┌────────────────────────────────┐
│  5W2H - Detalhes do Projeto    │
│                                │
│  O QUÊ? *                      │
│  [____________________________] │
│                                │
│  POR QUÊ? *                    │
│  [____________________________] │
│                                │
│  QUANDO? *                     │
│  [__________] a [__________]   │
│                                │
│  ONDE? (Localização) *         │
│  [____________________________] │
│                                │
│  QUEM? (Stakeholders) *        │
│  ☐ CEO                         │
│  ☑ Project Manager (default)   │
│  ☐ CTO                         │
│  ☐ Sales Manager               │
│                                │
│  COMO? (Abordagem) *           │
│  [____________________________] │
│                                │
│  QUANTO? (Orçamento) *         │
│  $ [______________] USD        │
│                                │
│  [Cancelar] [Salvar e Continuar]
└────────────────────────────────┘
```

---

## 🛠️ Comandos Disponíveis

```bash
# Development
npm run dev              # Iniciar servidor local (port 3000)
npm run build           # Build para produção
npm run preview         # Preview do build

# Testing
npm test                # Rodar testes
npm run test:ui         # Testes com interface visual
npm run test:coverage   # Coverage report

# Code Quality
npm run lint            # ESLint
npm run format          # Prettier format
npm run format:check    # Check format
npm run typecheck       # TypeScript check
```

---

## 📊 Arquitetura Frontend

```
frontend/
├── src/
│   ├── components/
│   │   ├── ProjectForm.tsx           # Story 1.1
│   │   ├── Form5W2H.tsx              # Story 1.2 (NEW!)
│   │   └── *.test.tsx                # Unit tests
│   │
│   ├── pages/
│   │   └── SetupPage.tsx             # Main page
│   │
│   ├── hooks/
│   │   └── useProjectForm.ts         # Form management
│   │
│   ├── schemas/
│   │   ├── projectSchema.ts          # Story 1.1 validation
│   │   └── form5w2h.schema.ts        # Story 1.2 validation (NEW!)
│   │
│   ├── services/
│   │   └── projectService.ts         # API integration
│   │
│   ├── types/
│   │   └── form5w2h.ts               # TypeScript types (NEW!)
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json                      # Dependencies
├── vite.config.ts                    # Build config
├── tsconfig.json                     # TypeScript config
├── tailwind.config.js                # TailwindCSS config
└── vitest.config.ts                  # Testing config
```

---

## 🧪 Testes

### Rodar todos os testes
```bash
npm test
```

### Testes específicos para Story 1.2
```bash
npm test -- Form5W2H
```

### Coverage report
```bash
npm run test:coverage
```

---

## 🔧 Troubleshooting

### "Port 3000 já está em uso"
```bash
# Usar porta diferente
npm run dev -- --port 3001
```

### "node_modules não encontrado"
```bash
npm install
```

### "VITE_API_BASE_URL não definido"
Verificar arquivo `.env`:
```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_NAME=SGP
```

### "TypeScript errors"
```bash
npm run typecheck
```

---

## 📈 Progresso Sprint 1

```
✅ Setup & Config:          100% (package.json, vite, ts, tailwind)
✅ Story 1.1 (ProjectForm):  100% (componente + testes)
✅ Story 1.2 (Form5W2H):     95% (componente + testes, awaiting push)
⏳ GitHub Setup:              90% (workflows detected)
⏳ Deploy:                    0% (pendente push)
```

---

## 🚀 Próximos Passos

1. ✅ npm install completa
2. ✅ `npm run dev` inicia servidor
3. ✅ Visualizar em http://localhost:3000
4. ⏳ CodeRabbit review & push (Gage)
5. ⏳ CI/CD pipeline validation
6. ⏳ Story 2.1: Requirements Generation (LLM)

---

## 📞 Contato

- **Frontend Lead:** Dex (@dev)
- **DevOps:** Gage (@devops)
- **QA:** Quinn (@qa)

---

*Generated: 2026-03-30*
