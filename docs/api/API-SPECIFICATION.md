# 📡 API Specification - OpenAPI 3.0
**Versão:** 1.0 | **Data:** 2026-03-30 | **Status:** MVP (10 Endpoints)

---

## 📋 Sumário

Especificação completa da API REST para o SGP, incluindo 10 endpoints MVP para gerenciar projetos, fases, questões, respostas e exportações.

---

## 🔐 Autenticação

### JWT Bearer Token

**Header:**
```
Authorization: Bearer {token}
```

**Token gerado em:** `POST /auth/login`

**Expiration:** 30 dias

---

## 🌐 Base URL

```
Production:  https://api.sgp.app/v1
Staging:     https://staging-api.sgp.app/v1
Development: http://localhost:3001/v1
```

---

## 📚 Endpoints MVP

### 1. **POST /auth/login**
Realizar login e obter JWT token

**Request:**
```http
POST /auth/login HTTP/1.1
Content-Type: application/json

{
  "email": "pm@example.com",
  "password": "secure_password"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "30d",
  "user": {
    "id": "user-123",
    "email": "pm@example.com",
    "name": "João Silva"
  }
}
```

**Error Responses:**
- `400 Bad Request`: Missing email/password
- `401 Unauthorized`: Invalid credentials
- `500 Internal Server Error`: Server error

---

### 2. **POST /projects**
Criar novo projeto (fase SETUP)

**Request:**
```http
POST /projects HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Modernização do Sistema ERP",
  "description": "Atualizar o sistema de ERP para versão 2024",
  "objective": "Melhorar performance e user experience",
  "metadata": {
    "what": "Implementar novo módulo de vendas",
    "why": "Aumentar eficiência em 30%",
    "when_start": "2026-04-01",
    "when_end": "2026-06-30",
    "where_location": "São Paulo, SP",
    "who_stakeholders": ["CEO", "CTO", "Sales Manager"],
    "how_approach": "Agile com sprints de 2 semanas",
    "how_much_budget": 50000.00
  }
}
```

**Response (201 Created):**
```json
{
  "id": "proj-abc123",
  "name": "Modernização do Sistema ERP",
  "status": "SETUP",
  "currentPhase": null,
  "createdAt": "2026-03-30T10:30:00Z",
  "updatedAt": "2026-03-30T10:30:00Z"
}
```

**Status Codes:**
- `201 Created`: Projeto criado
- `400 Bad Request`: Campos obrigatórios faltando
- `401 Unauthorized`: Token inválido

---

### 3. **GET /projects/{id}**
Obter detalhes do projeto

**Request:**
```http
GET /projects/proj-abc123 HTTP/1.1
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "proj-abc123",
  "userId": "user-123",
  "name": "Modernização do Sistema ERP",
  "description": "Atualizar o sistema de ERP para versão 2024",
  "objective": "Melhorar performance e user experience",
  "status": "SETUP",
  "currentPhase": null,
  "createdAt": "2026-03-30T10:30:00Z",
  "updatedAt": "2026-03-30T10:30:00Z",
  "metadata": {
    "what": "Implementar novo módulo de vendas",
    "why": "Aumentar eficiência em 30%",
    "when_start": "2026-04-01",
    "when_end": "2026-06-30",
    "where_location": "São Paulo, SP",
    "who_stakeholders": ["CEO", "CTO", "Sales Manager"],
    "how_approach": "Agile com sprints de 2 semanas",
    "how_much_budget": 50000.00
  },
  "phases": [
    {
      "id": "phase-1",
      "phaseType": "SCOPE",
      "status": "PENDING",
      "startedAt": null,
      "completedAt": null
    }
  ]
}
```

**Status Codes:**
- `200 OK`: Sucesso
- `404 Not Found`: Projeto não existe
- `401 Unauthorized`: Token inválido

---

### 4. **PATCH /projects/{id}/start-phase**
Iniciar uma fase (ex: passar de SETUP para SCOPE)

**Request:**
```http
PATCH /projects/proj-abc123/start-phase HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "phaseType": "SCOPE"
}
```

**Response (200 OK):**
```json
{
  "id": "proj-abc123",
  "currentPhase": "SCOPE",
  "phases": [
    {
      "id": "phase-scope-1",
      "phaseType": "SCOPE",
      "status": "IN_PROGRESS",
      "startedAt": "2026-03-30T11:00:00Z",
      "completedAt": null
    }
  ],
  "message": "Phase SCOPE started"
}
```

**Validations:**
- Projeto deve estar em status correto (SETUP para SCOPE)
- Fase anterior deve estar completa

**Status Codes:**
- `200 OK`: Fase iniciada
- `400 Bad Request`: Validações falharam
- `409 Conflict`: Pré-condições não atingidas

---

### 5. **GET /projects/{id}/phases/{phaseType}/questions**
Obter questões de uma fase

**Request:**
```http
GET /projects/proj-abc123/phases/SCOPE/questions HTTP/1.1
Authorization: Bearer {token}
```

**Query Parameters (opcional):**
```
?category=requirements    (filtrar por categoria)
?order=asc               (ordenar)
```

**Response (200 OK):**
```json
{
  "phaseId": "phase-scope-1",
  "phaseType": "SCOPE",
  "questions": [
    {
      "id": "q-req-001",
      "text": "What are the main functional requirements for this project?",
      "type": "MULTI_CHOICE",
      "category": "requirements",
      "order": 1,
      "allowCustom": true,
      "options": [
        {
          "id": "opt-1",
          "label": "User Authentication & Authorization",
          "value": "auth",
          "category": "functional"
        },
        {
          "id": "opt-2",
          "label": "Dashboard & Analytics",
          "value": "dashboard",
          "category": "functional"
        },
        {
          "id": "opt-3",
          "label": "API Integration",
          "value": "api_integration",
          "category": "functional"
        }
      ]
    },
    {
      "id": "q-assumptions-001",
      "text": "What are the key assumptions for this project?",
      "type": "MULTI_CHOICE",
      "category": "assumptions",
      "order": 2,
      "allowCustom": true,
      "options": [
        {
          "id": "opt-1",
          "label": "Team has experience with chosen tech stack",
          "value": "team_skills"
        }
      ]
    }
  ],
  "totalQuestions": 2
}
```

**Status Codes:**
- `200 OK`: Sucesso
- `404 Not Found`: Fase não existe

---

### 6. **POST /projects/{id}/answers**
Salvar respostas (múltiplas de uma vez)

**Request:**
```http
POST /projects/proj-abc123/answers HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "answers": [
    {
      "questionId": "q-req-001",
      "answerOptions": ["opt-1", "opt-3"],
      "answerCustom": "Custom requirement: Mobile app support"
    },
    {
      "questionId": "q-assumptions-001",
      "answerOptions": ["opt-1"],
      "answerCustom": null
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "projectId": "proj-abc123",
  "answersCreated": 2,
  "answers": [
    {
      "id": "ans-1",
      "questionId": "q-req-001",
      "answerOptions": ["opt-1", "opt-3"],
      "answerCustom": "Custom requirement: Mobile app support",
      "createdAt": "2026-03-30T11:15:00Z"
    },
    {
      "id": "ans-2",
      "questionId": "q-assumptions-001",
      "answerOptions": ["opt-1"],
      "createdAt": "2026-03-30T11:15:00Z"
    }
  ]
}
```

**Validations:**
- Questão deve existir
- Opções selecionadas devem ser válidas
- Pode atualizar respostas anteriores (upsert)

**Status Codes:**
- `201 Created`: Respostas salvas
- `400 Bad Request`: Validações falharam
- `404 Not Found`: Questão não existe

---

### 7. **POST /projects/{id}/artifacts/generate**
Gerar artefato (Scope Statement, etc.)

**Request:**
```http
POST /projects/proj-abc123/artifacts/generate HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "artifactType": "SCOPE"
}
```

**Response (202 Accepted - Async):**
```json
{
  "jobId": "job-abc123",
  "status": "PROCESSING",
  "artifactType": "SCOPE",
  "message": "Artifact generation in progress...",
  "statusUrl": "/projects/proj-abc123/artifacts/jobs/job-abc123"
}
```

**Polling Response (GET /projects/{id}/artifacts/jobs/{jobId}):**
```json
{
  "jobId": "job-abc123",
  "status": "COMPLETED",
  "artifact": {
    "id": "art-scope-1",
    "artifactType": "SCOPE",
    "version": 1,
    "isDraft": true,
    "content": {
      "statement": "This project will deliver a modernized ERP system with...",
      "requirements": [...],
      "assumptions": [...],
      "constraints": [...],
      "outOfScope": [...]
    },
    "createdAt": "2026-03-30T11:30:00Z"
  }
}
```

**Status Codes:**
- `202 Accepted`: Job criado (async processing)
- `400 Bad Request`: Validações falharam
- `409 Conflict`: Artifact já existe para essa fase

---

### 8. **GET /projects/{id}/artifacts/{artifactType}**
Obter artefato gerado

**Request:**
```http
GET /projects/proj-abc123/artifacts/SCOPE HTTP/1.1
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": "art-scope-1",
  "artifactType": "SCOPE",
  "version": 1,
  "isDraft": true,
  "publishedAt": null,
  "content": {
    "statement": "This project will deliver a modernized ERP system with enhanced performance, improved user experience, and modular architecture...",
    "project_summary": "ERP modernization with focus on performance and UX",
    "requirements": [
      {
        "id": "REQ-001",
        "title": "User Authentication & Authorization",
        "description": "...",
        "priority": "HIGH"
      }
    ],
    "assumptions": [...],
    "constraints": [...],
    "outOfScope": [...]
  },
  "createdAt": "2026-03-30T11:30:00Z",
  "updatedAt": "2026-03-30T11:30:00Z"
}
```

**Status Codes:**
- `200 OK`: Sucesso
- `404 Not Found`: Artefato não existe

---

### 9. **POST /projects/{id}/artifacts/{artifactType}/export**
Exportar artefato em múltiplos formatos

**Request:**
```http
POST /projects/proj-abc123/artifacts/SCOPE/export HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "format": "PDF"
}
```

**Formatos Suportados:**
- `PDF` — PDF document
- `DOCX` — Microsoft Word
- `MARKDOWN` — Markdown (.md)
- `JSON` — Raw JSON

**Response (200 OK - Binary para PDF/DOCX ou Text para MD/JSON):**

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="Scope-Statement-2026-03-30.pdf"
Content-Length: 45234

[binary PDF content]
```

**Response (200 OK - JSON format):**
```json
{
  "format": "JSON",
  "fileName": "scope-statement-2026-03-30.json",
  "content": {
    "statement": "...",
    "requirements": [...],
    ...
  }
}
```

**Status Codes:**
- `200 OK`: Arquivo gerado
- `400 Bad Request`: Formato inválido
- `404 Not Found`: Artefato não existe

---

### 10. **PATCH /projects/{id}/phases/{phaseType}/complete**
Completar uma fase

**Request:**
```http
PATCH /projects/proj-abc123/phases/SCOPE/complete HTTP/1.1
Authorization: Bearer {token}
Content-Type: application/json

{
  "publish": true
}
```

**Response (200 OK):**
```json
{
  "phaseId": "phase-scope-1",
  "phaseType": "SCOPE",
  "status": "COMPLETED",
  "completedAt": "2026-03-30T12:00:00Z",
  "message": "Phase SCOPE completed successfully",
  "nextPhaseAvailable": "TIME"
}
```

**Validations:**
- Todas as questões obrigatórias devem ter respostas
- Artifact deve estar gerado
- Publish flag publica artifact (não pode ser revertido)

**Status Codes:**
- `200 OK`: Fase completada
- `400 Bad Request`: Validações falharam
- `409 Conflict`: Fase já completada

---

## 📋 Error Response Format

Todos os erros seguem o padrão:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more validation errors occurred",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ],
    "requestId": "req-12345",
    "timestamp": "2026-03-30T12:00:00Z"
  }
}
```

### Status Codes Globais

| Código | Significado |
|--------|------------|
| `200` | OK |
| `201` | Created |
| `202` | Accepted (async) |
| `400` | Bad Request (validação) |
| `401` | Unauthorized (token inválido) |
| `404` | Not Found |
| `409` | Conflict (pré-condições) |
| `500` | Internal Server Error |
| `503` | Service Unavailable |

---

## 🔄 Rate Limiting

**Limite por usuário:**
- 100 requisições por minuto
- 10,000 requisições por dia

**Headers de resposta:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1706515200
```

---

## 📊 Exemplo de Fluxo Completo

### 1. Login
```bash
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"pm@example.com","password":"pass"}'

# Resposta:
# { "token": "eyJ...", "expiresIn": "30d" }
```

### 2. Criar Projeto
```bash
curl -X POST http://localhost:3001/v1/projects \
  -H "Authorization: Bearer eyJ..." \
  -H "Content-Type: application/json" \
  -d '{...projeto data...}'

# Resposta: { "id": "proj-abc123", "status": "SETUP" }
```

### 3. Iniciar Fase SCOPE
```bash
curl -X PATCH http://localhost:3001/v1/projects/proj-abc123/start-phase \
  -H "Authorization: Bearer eyJ..." \
  -H "Content-Type: application/json" \
  -d '{"phaseType":"SCOPE"}'

# Resposta: { "currentPhase": "SCOPE", "status": "IN_PROGRESS" }
```

### 4. Obter Questões
```bash
curl -X GET http://localhost:3001/v1/projects/proj-abc123/phases/SCOPE/questions \
  -H "Authorization: Bearer eyJ..."

# Resposta: { "questions": [...] }
```

### 5. Enviar Respostas
```bash
curl -X POST http://localhost:3001/v1/projects/proj-abc123/answers \
  -H "Authorization: Bearer eyJ..." \
  -d '{"answers": [...]}'

# Resposta: { "answersCreated": 2 }
```

### 6. Gerar Artefato
```bash
curl -X POST http://localhost:3001/v1/projects/proj-abc123/artifacts/generate \
  -H "Authorization: Bearer eyJ..." \
  -d '{"artifactType":"SCOPE"}'

# Resposta: { "jobId": "job-abc123", "status": "PROCESSING" }
```

### 7. Exportar
```bash
curl -X POST http://localhost:3001/v1/projects/proj-abc123/artifacts/SCOPE/export \
  -H "Authorization: Bearer eyJ..." \
  -d '{"format":"PDF"}' \
  --output scope.pdf

# Resultado: arquivo PDF salvo
```

---

## 🔗 OpenAPI YAML (para Swagger/Redoc)

```yaml
openapi: 3.0.0
info:
  title: SGP - Sistema de Gerenciamento de Projetos
  version: 1.0.0
  description: API para gerenciamento de projetos guiado por IA

servers:
  - url: http://localhost:3001/v1
    description: Development
  - url: https://api.sgp.app/v1
    description: Production

security:
  - bearerAuth: []

paths:
  /auth/login:
    post:
      summary: Login
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                email:
                  type: string
                password:
                  type: string
      responses:
        '200':
          description: Login successful
          content:
            application/json:
              schema:
                type: object
                properties:
                  token:
                    type: string
                  expiresIn:
                    type: string
                  user:
                    $ref: '#/components/schemas/User'

  /projects:
    post:
      summary: Create Project
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CreateProjectRequest'
      responses:
        '201':
          description: Project created
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Project'

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    User:
      type: object
      properties:
        id:
          type: string
        email:
          type: string
        name:
          type: string

    Project:
      type: object
      properties:
        id:
          type: string
        name:
          type: string
        status:
          enum: [SETUP, IN_PROGRESS, COMPLETED]
        currentPhase:
          type: string
```

---

## ✅ Implementation Checklist

- [ ] Setup Express + TypeScript
- [ ] Implement JWT middleware
- [ ] Create route handlers (10 endpoints)
- [ ] Implement request/response validation
- [ ] Error handling middleware
- [ ] Rate limiting middleware
- [ ] Logging (Winston)
- [ ] API documentation (Swagger UI)
- [ ] Unit tests (Jest)
- [ ] Integration tests
- [ ] Deployment (Docker)

---

**Status:** Ready for implementation 🚀
