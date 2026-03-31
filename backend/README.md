# SGP Backend API

Sistema de Gerenciamento de Projetos - Backend Node.js Express + TypeScript + PostgreSQL

## 📋 Requisitos

- Node.js 18+
- PostgreSQL 15+
- npm 8+

## 🚀 Início Rápido

### 1. Setup do Ambiente

```bash
# Copiar variáveis de ambiente
cp .env.example .env

# Instalar dependências
npm install
```

### 2. Configurar Banco de Dados

```bash
# Usar Docker Compose (recomendado)
docker-compose up -d db

# Aguardar 5 segundos para DB iniciar
sleep 5

# Rodar migrations
npx prisma migrate dev --name init

# Gerar Prisma Client
npx prisma generate
```

### 3. Iniciar Servidor

```bash
# Desenvolvimento
npm run dev

# Produção
npm run build
npm start
```

Servidor rodando em: `http://localhost:3001`

## 📡 API Endpoints

### Projetos

- `POST /api/projects` - Criar novo projeto
- `GET /api/projects/:id` - Obter detalhes do projeto
- `PATCH /api/projects/:id` - Atualizar projeto (metadata)

### Health Check

- `GET /health` - Status do servidor

## 🧪 Testes

```bash
# Rodar testes
npm test

# Rodar testes com coverage
npm run test:coverage

# Modo watch
npm run test:watch
```

## 🔍 Linting & Formatting

```bash
# Verificar código
npm run lint

# Corrigir automaticamente
npm run lint:fix

# Formatar código
npm run format

# Type check
npm run typecheck
```

## 🗄️ Database

### Visualizar dados (Prisma Studio)

```bash
npm run db:studio
```

Abre interface em: http://localhost:5555

### Criar migration

```bash
npx prisma migrate dev --name "descricao-da-mudanca"
```

### Seed do banco (opcional)

```bash
npm run db:seed
```

## 📁 Estrutura do Projeto

```
src/
├─ app.ts                    # Express app setup
├─ config/
│  └─ database.ts           # Prisma + Winston logger
├─ controllers/
│  └─ projectController.ts  # HTTP request handlers
├─ services/
│  └─ projectService.ts     # Business logic
├─ routes/
│  └─ projectRoutes.ts      # Route definitions
├─ middleware/
│  └─ auth.ts               # JWT authentication
├─ schemas/
│  └─ projectSchema.ts      # Zod validation schemas
└─ types/
   └─ index.ts              # TypeScript types

prisma/
├─ schema.prisma            # Data model
├─ migrations/              # DB migrations (auto-generated)
└─ seed.ts                  # Database seed script

tests/
├─ unit/                    # Unit tests
└─ integration/             # Integration tests
```

## 🔐 Autenticação

A API usa JWT Bearer tokens. Passar no header:

```
Authorization: Bearer {token}
```

## 🐳 Docker

### Build imagem

```bash
docker build -t sgp-backend .
```

### Rodar com docker-compose

```bash
docker-compose up
```

## 📝 Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| DATABASE_URL | Conexão PostgreSQL |
| JWT_SECRET | Secret para assinar JWTs |
| OPENAI_API_KEY | Chave da API OpenAI |
| PORT | Porta do servidor (default: 3001) |
| NODE_ENV | development ou production |

## 🚨 Troubleshooting

### Erro de conexão com banco

```bash
# Verificar se PostgreSQL está rodando
docker-compose up -d db

# Verificar logs
docker-compose logs db
```

### Erro ao rodar migrations

```bash
# Reset do banco (⚠️ Cuidado!)
npx prisma migrate reset

# Ou recriar do zero
npx prisma db push
```

## 📚 Documentação

- API Spec: `/docs/api/API-SPECIFICATION.md`
- Schema Prisma: `/docs/database/PRISMA-SCHEMA.md`
- Arquitetura: `/docs/architecture/SGP-ARCHITECTURE.md`

## 👨‍💻 Desenvolvimento

### Branch naming

```
feature/feature-name
bugfix/bug-name
refactor/refactor-name
```

### Commit conventions

```
feat: add new feature
fix: resolve issue
docs: update documentation
test: add tests
refactor: improve code structure
```

## 📄 License

MIT

---

**Status:** ✅ Ready for Development
