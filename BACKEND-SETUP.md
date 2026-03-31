# Backend Setup Instructions - Sprint 1

## ✅ Checklist de Setup (30 minutos)

### 1️⃣ Verificações Iniciais (5 min)

- [ ] Node.js 18+ instalado: `node --version`
- [ ] npm 8+ instalado: `npm --version`
- [ ] Docker instalado: `docker --version`
- [ ] Acesso ao repositório: `git status`

### 2️⃣ Instalar Dependências (5 min)

```bash
cd backend
npm install
```

**Esperado:** Instala ~150 packages (~500MB)

### 3️⃣ Setup do Banco de Dados (10 min)

```bash
# Terminal 1 - Iniciar PostgreSQL
docker-compose up -d db

# Aguardar 5 segundos
sleep 5

# Gerar Prisma Client
npx prisma generate

# Rodar migrations iniciais
npx prisma migrate dev --name init

# (Opcional) Seed do banco com dados de teste
npm run db:seed
```

**Esperado:**
- PostgreSQL rodando em `localhost:5432`
- 14 tabelas criadas
- Seed inseriu 1 usuário de teste

### 4️⃣ Iniciar o Servidor (5 min)

**Opção A: Local (recomendado para desenvolvimento)**
```bash
cd backend
npm run dev
```

**Opção B: Docker Compose**
```bash
docker-compose up
```

**Esperado:** Log mostrando:
```
Server running on http://localhost:3001
API Base URL: /v1
```

### 5️⃣ Verificar Saúde da API (5 min)

```bash
# Test 1: Health check
curl http://localhost:3001/health

# Test 2: Criar projeto (com token de teste)
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXItMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIn0.signature" \
  -d '{
    "name": "Test Project",
    "description": "Test",
    "objective": "Test API"
  }'
```

**Esperado:**
- Health check retorna `{"status":"ok"}`
- POST /projects retorna `201 Created` com `id`, `name`, `status`

---

## 📊 Estrutura de Diretórios

```
backend/
├─ src/
│  ├─ app.ts                 # Express setup
│  ├─ config/database.ts     # Prisma + Logger
│  ├─ controllers/           # HTTP handlers
│  ├─ services/              # Business logic
│  ├─ routes/                # API routes
│  ├─ middleware/            # Auth, cors, etc
│  └─ schemas/               # Zod validation
├─ prisma/
│  ├─ schema.prisma          # Data model
│  ├─ seed.ts                # Seed script
│  └─ migrations/            # Auto-generated
├─ tests/
│  ├─ unit/                  # Unit tests
│  └─ integration/           # Integration tests
├─ package.json              # Dependencies
├─ tsconfig.json             # TypeScript config
├─ jest.config.js            # Test config
└─ README.md                 # Documentation
```

---

## 🔧 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor em modo desenvolvimento |
| `npm run build` | Build para produção |
| `npm start` | Inicia servidor compilado |
| `npm test` | Roda testes |
| `npm run test:coverage` | Testes com cobertura |
| `npm run lint` | Verifica código |
| `npm run lint:fix` | Corrige automaticamente |
| `npm run format` | Formata código com Prettier |
| `npm run typecheck` | TypeScript type checking |
| `npm run db:migrate` | Cria nova migration |
| `npm run db:seed` | Seed do banco |
| `npm run db:studio` | Abre Prisma Studio (http://localhost:5555) |

---

## 📡 Endpoints Implementados (Sprint 1)

### Task 1.1.2: POST /projects
**Status:** ✅ Implementado

```http
POST /api/projects HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Projeto XYZ",
  "description": "Descrição",
  "objective": "Objetivo",
  "metadata": {
    "what": "O quê",
    "why": "Por quê",
    "when_start": "2026-04-01T00:00:00Z",
    "when_end": "2026-06-30T00:00:00Z",
    "where_location": "São Paulo",
    "who_stakeholders": ["CEO", "CTO"],
    "how_approach": "Agile",
    "how_much_budget": 50000
  }
}

Response (201 Created):
{
  "id": "proj-abc123",
  "name": "Projeto XYZ",
  "status": "SETUP",
  "currentPhase": null,
  "createdAt": "2026-03-30T...",
  "updatedAt": "2026-03-30T..."
}
```

### Task 1.2.2: PATCH /projects/{id}
**Status:** ✅ Implementado

```http
PATCH /api/projects/proj-abc123 HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "what": "Atualizado",
  "when_start": "2026-05-01T00:00:00Z",
  "when_end": "2026-07-31T00:00:00Z",
  "how_much_budget": 75000
}

Response (200 OK):
{
  "id": "proj-abc123",
  "name": "Projeto XYZ",
  "status": "SETUP",
  "metadata": {
    "what": "Atualizado",
    "when_start": "2026-05-01T00:00:00Z",
    ...
  }
}
```

---

## 🧪 Testes

### Unit Tests (ProjectService)

```bash
npm test tests/unit/projectService.test.ts
```

**Testes incluídos:**
- ✅ Criar projeto com metadata
- ✅ Criar projeto sem metadata
- ✅ Erro ao criar (DB failure)
- ✅ Obter projeto por ID
- ✅ Atualizar metadata com datas válidas
- ✅ Validar range de datas

### Integration Tests

```bash
npm test tests/integration/projectAPI.test.ts
```

**Testes incluídos:**
- ✅ POST /projects retorna 201
- ✅ Validação de campos obrigatórios
- ✅ GET /projects/:id retorna 404 para inexistente

---

## 🗄️ Database Tools

### Visualizar dados em tempo real

```bash
npm run db:studio
# Abre em http://localhost:5555
```

### Criar nova migration

```bash
npx prisma migrate dev --name "descricao-da-mudanca"
```

Exemplo:
```bash
npx prisma migrate dev --name "add_custom_fields"
```

### Reset do banco (⚠️ CUIDADO - deleta tudo!)

```bash
npx prisma migrate reset
```

### Gerar tipos TypeScript

```bash
npx prisma generate
```

---

## 🔐 Autenticação

Para testar os endpoints, use um token JWT simulado:

```javascript
// Payload
{
  "id": "user-123",
  "email": "test@example.com"
}

// Token (pré-gerado para testes)
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXItMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIn0.signature
```

**Header:**
```
Authorization: Bearer {token}
```

---

## 🐳 Docker Compose

### Iniciar todos os serviços

```bash
docker-compose up
```

### Parar serviços

```bash
docker-compose down
```

### Ver logs

```bash
docker-compose logs -f backend
docker-compose logs -f db
```

### Remover volumes (⚠️ Deleta dados)

```bash
docker-compose down -v
```

---

## 🚨 Troubleshooting

### Erro: "EADDRINUSE :::3001"
Porta 3001 já está em uso.
```bash
# Liberar porta
lsof -i :3001
kill -9 <PID>

# Ou mudar porta em .env
PORT=3002
```

### Erro: "database connection refused"
PostgreSQL não está rodando.
```bash
# Iniciar
docker-compose up -d db

# Verificar status
docker-compose ps
```

### Erro: "password authentication failed"
Variáveis de ambiente erradas em .env.
```bash
# Verificar valores
cat .env | grep DATABASE_URL

# Deve ser exatamente:
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sgp"
```

### Erro ao rodar migrations
```bash
# Reset (⚠️ deleta dados)
npx prisma migrate reset

# Ou reiniciar DB
docker-compose down -v
docker-compose up -d db
npx prisma migrate dev --name init
```

---

## 📈 Próximos Passos (Sprint 1 - Esta Semana)

- [ ] **Task 1.1.2:** Validar POST /projects endpoint ✅ FEITO
- [ ] **Task 1.2.2:** Validar PATCH /projects/:id endpoint ✅ FEITO
- [ ] **Task 1.2.3:** Implementar GET /projects/{id}/metadata (se necessário)
- [ ] Rodar testes completos: `npm test`
- [ ] Verificar coverage: `npm run test:coverage`
- [ ] Commit: `git commit -m "backend: initial setup with POST/PATCH endpoints"`

---

## 📚 Referências

- **API Spec:** `/docs/api/API-SPECIFICATION.md`
- **Schema Prisma:** `/docs/database/PRISMA-SCHEMA.md`
- **Express Docs:** https://expressjs.com/
- **Prisma Docs:** https://www.prisma.io/docs/
- **Zod Validation:** https://zod.dev/

---

## ✅ Status

**Backend Setup:** ✅ PRONTO
- [x] Package.json com todas as dependências
- [x] Prisma schema completo (14 models)
- [x] Express app com middleware
- [x] Controllers para POST/PATCH projetos
- [x] Zod schemas para validação
- [x] Unit + Integration tests
- [x] Docker setup
- [x] README completo

**Próxima etapa:** Frontend setup 🚀

---

**Última atualização:** 2026-03-30
**Versão:** 1.0
