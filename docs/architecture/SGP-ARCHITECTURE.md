# 🏗️ Arquitetura do Sistema de Gerenciamento de Projetos (SGP)
**Versão:** 1.0 | **Data:** 2026-03-30 | **Status:** Design Phase

---

## 📑 Sumário Executivo

O **Sistema de Gerenciamento de Projetos (SGP)** é uma aplicação web que automatiza o ciclo de vida de gerenciamento de projetos guiado por IA (OpenAI GPT), permitindo que um Gerente de Projetos (PM) construa um projeto do zero até a conclusão através de questionários inteligentes e consolidação automática de artefatos PMBOK-alinhados.

**MVP:** Módulo de Escopo (fases posteriores: Tempo, Comunicações, Custos, etc.)

---

## 🎯 Requisitos Arquiteturais

| Requisito | Descrição | Prioridade |
|-----------|-----------|-----------|
| **IA-Driven** | OpenAI GPT gera perguntas, consolida respostas | CRITICAL |
| **Iterativo** | PM seleciona + customiza em cada fase | CRITICAL |
| **Stateful** | Mantém contexto do projeto entre fases | CRITICAL |
| **Export Multi-Format** | PDF, Word, Markdown, JSON | HIGH |
| **Single-User** | Autenticação simples (PM único) | MEDIUM |
| **Offline-Safe** | Recuperação de falhas de API | MEDIUM |
| **Auditável** | Log de decisões e versões | MEDIUM |

---

## 🏛️ Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                  FRONTEND (React/Vue)                    │
│  ┌──────────────────┐        ┌──────────────────────┐   │
│  │  Setup Form      │        │  Phase Workflow UI   │   │
│  │  (5W2H + Info)   │───────→│  (Multi-Choice)      │   │
│  └──────────────────┘        └──────────────────────┘   │
└────────────────┬──────────────────────────────────────────┘
                 │ HTTP/REST + WebSocket
┌────────────────▼──────────────────────────────────────────┐
│              BACKEND (Node.js + Express)                   │
│  ┌────────────────────┐  ┌────────────────────────────┐  │
│  │ Auth Service       │  │ Project Orchestrator       │  │
│  │ (Session/JWT)      │  │ (Phase Manager)            │  │
│  └────────────────────┘  └────────────────────────────┘  │
│  ┌────────────────────┐  ┌────────────────────────────┐  │
│  │ LLM Service        │  │ Artifact Generator         │  │
│  │ (OpenAI GPT API)   │  │ (PDF/Word/MD/JSON Export)  │  │
│  └────────────────────┘  └────────────────────────────┘  │
│  ┌────────────────────┐  ┌────────────────────────────┐  │
│  │ Question Engine    │  │ Answer Processor           │  │
│  │ (Prompt Templates) │  │ (Validation + Consolidation)│  │
│  └────────────────────┘  └────────────────────────────┘  │
└────────────────┬──────────────────────────────────────────┘
                 │ SQL/ORM
┌────────────────▼──────────────────────────────────────────┐
│           DATABASE (PostgreSQL)                            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐  │
│  │ Projects     │ │ Phases       │ │ Answers          │  │
│  │ Artifacts    │ │ Questions    │ │ ExportHistory    │  │
│  │ AuditLog     │ │ Options      │ │ ApiCredits       │  │
│  └──────────────┘ └──────────────┘ └──────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

---

## 🔧 Componentes Principais

### 1. **Frontend Layer**

**Tecnologia:** React 18 + TypeScript + TailwindCSS

#### 1.1 Setup Page
- Formulário: Project Name, Description, Objective
- 5W2H Fields (What, Why, When, Where, Who, How, How Much)
- Datas: Start, Milestones (array), End Date
- Botão: "Initialize Project" → Backend

#### 1.2 Phase Workflow Page
- Header: Project Name + Current Phase (ex: "Scope Definition")
- Multi-Choice Questions (rendered dynamically)
- Answer Input: Checkboxes + Text Area
- Actions: Next, Skip, Save, Undo
- Sidebar: Progress indicator (fases completadas/restantes)

#### 1.3 Artifact Viewer
- Rendered document (escopo, cronograma, etc.)
- Edit mode para ajustes pontuais
- Export buttons (PDF, Word, MD, JSON)

#### 1.4 Global State (Redux/Zustand)
```typescript
{
  project: Project
  currentPhase: PhaseEnum
  answers: Map<string, Answer[]>
  isLoading: boolean
  error?: string
}
```

---

### 2. **Backend Core Services**

#### 2.1 **ProjectOrchestrator Service**
- Gerencia transições entre fases
- Valida pré-condições (ex: não sai do Setup até 5W2H preenchidos)
- Dispara eventos: `phase:started`, `phase:completed`
- Mantém state machine da sessão

**Pseudo-código:**
```javascript
class ProjectOrchestrator {
  async startPhase(projectId, phaseEnum) {
    const project = await Project.findById(projectId);

    if (!this.canEnterPhase(project, phaseEnum)) {
      throw new ValidationError("Missing prerequisites");
    }

    project.currentPhase = phaseEnum;
    await project.save();

    emit('phase:started', { projectId, phase: phaseEnum });
  }
}
```

#### 2.2 **LLM Service (OpenAI Integration)**
- Wrapper da OpenAI API com retry + timeout
- Prompt templating (dinâmico por fase)
- Token usage tracking (custo/limite)

**Fluxo:**
```
Input (project context + phase)
  → Render Prompt Template
  → Call openai.createChatCompletion()
  → Parse Response (JSON extraction)
  → Cache para audit
```

**Exemplo Prompt (Escopo):**
```
You are a Project Scope Expert. The user is creating a project:
- Name: {projectName}
- Objective: {objective}
- Why: {why}

Generate 5 possible Scope items for this project.
Response format: JSON array with fields [id, title, description, category]
```

#### 2.3 **Question Engine Service**
- Renderiza perguntas baseado na fase + contexto
- Aplica lógica condicional (skip questions based on answers)
- Oferece opções multi-choice + campo "other"

**Data Structure:**
```typescript
interface Question {
  id: string;
  phaseId: string;
  order: number;
  text: string;
  type: 'multi-choice' | 'text' | 'date';
  options: Option[];
  allowCustom: boolean;
  conditional?: ConditionRule;
}

interface Option {
  id: string;
  label: string;
  value: string;
  category?: string;
}
```

#### 2.4 **Answer Processor Service**
- Valida respostas (tipo, obrigatoriedade)
- Consolida múltiplas respostas em um artefato estruturado
- Chama LLM para "polishing" final

**Fluxo Escopo:**
```
User selects: Requirements [REQ-1, REQ-2, REQ-3]
           +  Assumptions [ASS-1, ASS-2]
           +  Constraints [CON-1]
           +  Out-of-Scope [OOS-1, OOS-2]

→ AnswerProcessor.consolidate()

→ LLM Call: "Format these into a formal Scope Statement"

→ Artifact: { scopeStatement, requirements, assumptions, constraints, outOfScope }
```

#### 2.5 **Artifact Generator Service**
- Consolida dados em documentos estruturados
- Oferece templates para cada artefato (Scope, Schedule, Communications Plan)
- Gera exports em múltiplos formatos

**Exportadores:**
- **JSONExporter**: Raw data
- **MarkdownExporter**: Documentação legível
- **PDFExporter**: Usando `pdfkit` ou `puppeteer`
- **DocxExporter**: Usando `docx` library

---

### 3. **Data Layer**

#### 3.1 **Core Entities**

```sql
-- Projetos
CREATE TABLE projects (
  id UUID PRIMARY KEY,
  pm_id UUID NOT NULL,
  name VARCHAR(255),
  description TEXT,
  objective TEXT,
  status ENUM('setup', 'in_progress', 'completed'),
  current_phase VARCHAR(50),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Metadados 5W2H
CREATE TABLE project_metadata (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  what TEXT,
  why TEXT,
  when_start DATE,
  when_end DATE,
  where_location VARCHAR(255),
  who_stakeholders TEXT[],
  how_approach TEXT,
  how_much_budget DECIMAL
);

-- Fases (estado de cada fase por projeto)
CREATE TABLE phases (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  phase_type ENUM('scope', 'time', 'communications', 'costs'),
  status ENUM('pending', 'in_progress', 'completed'),
  started_at TIMESTAMP,
  completed_at TIMESTAMP
);

-- Respostas (todas as respostas do PM)
CREATE TABLE answers (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  question_id VARCHAR(255),
  answer_text TEXT,
  answer_options VARCHAR(255)[],
  created_at TIMESTAMP
);

-- Artefatos Gerados (Escopo, Cronograma, etc.)
CREATE TABLE artifacts (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  artifact_type VARCHAR(50),
  content_json JSONB,
  version INT,
  created_at TIMESTAMP
);

-- Histórico de Exportações
CREATE TABLE export_history (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  format VARCHAR(20),
  file_path VARCHAR(255),
  created_at TIMESTAMP
);

-- Auditoria
CREATE TABLE audit_log (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  action VARCHAR(100),
  user_id UUID,
  details JSONB,
  timestamp TIMESTAMP
);

-- Rastreamento de Créditos API OpenAI
CREATE TABLE api_credits (
  id UUID PRIMARY KEY,
  pm_id UUID,
  tokens_used INT,
  cost DECIMAL,
  month_year VARCHAR(7),
  updated_at TIMESTAMP
);
```

#### 3.2 **Relationships & Constraints**
- `projects` → `project_metadata` (1:1)
- `projects` → `phases` (1:many)
- `projects` → `answers` (1:many)
- `projects` → `artifacts` (1:many, versionado)
- `artifacts` → pode ser "published" ou "draft"

---

## 🔄 Fluxo de Escopo (MVP Phase)

### Fase 1: Setup
```
1. PM acessa /setup
2. Preenche: Name, Description, Objective, 5W2H, Datas
3. Clica "Start Project"
4. Backend:
   - Valida campos obrigatórios
   - Cria Project + ProjectMetadata
   - Dispara: phase:started(scope)
5. Frontend redireciona para /scope
```

### Fase 2: Scope Definition (Iterativa)
```
Iteração 1 - Requirements:
  Backend calls LLM:
    Prompt: "Based on objective '{objective}', list 5 typical requirements"
  Response: [REQ-1, REQ-2, REQ-3, REQ-4, REQ-5]

  Frontend:
    Renderiza checkboxes + "Add more"
    PM seleciona [REQ-1, REQ-3, REQ-5] + adiciona [REQ-6 Custom]
    Clica "Next"

  Backend:
    Salva em answers table
    Dispara: answers:collected(requirements)

Iteração 2 - Assumptions:
  (mesmo padrão acima)

Iteração 3 - Constraints:
  (mesmo padrão acima)

Iteração 4 - Out-of-Scope:
  (mesmo padrão acima)
```

### Fase 3: Artifact Generation
```
Backend receives: AnswerProcessor.consolidate()

LLM Call:
  "Compose a formal Scope Statement from:
   - Requirements: [REQ-1, REQ-3, REQ-5, REQ-6]
   - Assumptions: [ASS-1, ASS-2]
   - Constraints: [CON-1]
   - Out-of-Scope: [OOS-1, OOS-2, OOS-3]"

Response: Scope Statement (formatted)

ArtifactGenerator.create({
  type: 'scope',
  content: {
    statement: "...",
    requirements: [...],
    assumptions: [...],
    constraints: [...],
    outOfScope: [...]
  }
})

Frontend:
  Renderiza documento (preview)
  Oferece: Edit, Export (PDF/Word/MD/JSON)
```

---

## 🔌 Integração com OpenAI GPT

### 3.1 **Configuration**
```javascript
// .env
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo  // ou gpt-3.5-turbo para menor custo
GPT_MAX_TOKENS=2000
GPT_TEMPERATURE=0.7
```

### 3.2 **Prompt Templates**

**Template: Scope Requirements**
```
You are a Project Management Expert specializing in scope definition.

Project Context:
- Name: {projectName}
- Objective: {objective}
- Why: {why}
- Domain: {domain}

Generate 5 realistic, specific requirements for this project.
Each requirement should be:
1. Clear and measurable
2. Aligned with the objective
3. From the perspective of stakeholder needs

Respond in JSON format:
[
  {
    "id": "REQ-001",
    "title": "...",
    "description": "...",
    "priority": "high|medium|low"
  }
]
```

**Template: Scope Statement Composition**
```
You are a Project Management Expert. Compose a formal Scope Statement.

Inputs:
Requirements: {requirements_json}
Assumptions: {assumptions_json}
Constraints: {constraints_json}
Out-of-Scope Items: {out_of_scope_json}

Generate a professional Scope Statement (2-3 paragraphs).
Include: What will be delivered, assumptions made, boundaries, exclusions.

Response format:
{
  "statement": "...",
  "summary": "..."
}
```

### 3.3 **Error Handling & Retry**
```javascript
class LLMService {
  async callGPT(prompt, maxRetries = 3) {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const response = await openai.createChatCompletion({
          model: process.env.OPENAI_MODEL,
          messages: [{ role: "user", content: prompt }],
          max_tokens: process.env.GPT_MAX_TOKENS,
          temperature: process.env.GPT_TEMPERATURE
        });

        return this.parseResponse(response);
      } catch (error) {
        lastError = error;

        if (error.code === 'rate_limit_exceeded' && attempt < maxRetries) {
          await this.exponentialBackoff(attempt);
        } else if (error.code === 'max_tokens_exceeded') {
          // Reduz tokens e retenta
          maxTokens *= 0.8;
        } else {
          throw error;
        }
      }
    }

    throw lastError;
  }
}
```

### 3.4 **Token Usage Tracking**
```javascript
// Log custos por mês
async function trackTokenUsage(pmId, tokensUsed, cost) {
  const monthYear = new Date().toISOString().slice(0, 7); // "2026-03"

  await ApiCredit.updateOne(
    { pm_id: pmId, month_year: monthYear },
    { $inc: { tokens_used: tokensUsed, cost: cost } },
    { upsert: true }
  );
}
```

---

## 📤 Export Engines

### 4.1 **JSON Exporter** (Simplest)
```javascript
class JSONExporter {
  export(artifact) {
    return JSON.stringify(artifact, null, 2);
  }
}
```

### 4.2 **Markdown Exporter**
```javascript
class MarkdownExporter {
  export(artifact) {
    return `
# ${artifact.type.toUpperCase()}

## Statement
${artifact.content.statement}

## Requirements
${artifact.content.requirements
  .map(r => `- **${r.id}**: ${r.title} (${r.priority})`)
  .join('\n')}

## Assumptions
${artifact.content.assumptions.map(a => `- ${a.text}`).join('\n')}
...
    `;
  }
}
```

### 4.3 **PDF Exporter** (via Puppeteer)
```javascript
const puppeteer = require('puppeteer');

class PDFExporter {
  async export(artifact) {
    const htmlContent = this.generateHTML(artifact);

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(htmlContent);

    const pdfBuffer = await page.pdf({
      format: 'A4',
      margin: { top: 20, bottom: 20, left: 20, right: 20 }
    });

    await browser.close();
    return pdfBuffer;
  }
}
```

### 4.4 **DOCX Exporter** (via docx library)
```javascript
const { Document, Packer, Paragraph, HeadingLevel } = require('docx');

class DocxExporter {
  export(artifact) {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            text: artifact.type.toUpperCase(),
            heading: HeadingLevel.HEADING_1
          }),
          new Paragraph({
            text: artifact.content.statement
          }),
          // ... requirements, assumptions, etc.
        ]
      }]
    });

    return Packer.toBuffer(doc);
  }
}
```

---

## 🔐 Security & Authentication

### 5.1 **Single PM Authentication**
```javascript
// Simple JWT-based auth (PM login once, token stored)
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.validatePassword(password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });

  res.json({ token });
});

// Middleware para proteção
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
```

### 5.2 **API Key Rotation (OpenAI)**
- Armazenar OPENAI_API_KEY em `.env` (nunca commitar)
- Rotar chaves a cada 3 meses
- Monitorar uso via OpenAI dashboard

---

## 📊 State Machine (Phases)

```
SETUP
  ├─ validate 5W2H
  ├─ validate dates
  └─ → SCOPE

SCOPE
  ├─ collect requirements
  ├─ collect assumptions
  ├─ collect constraints
  ├─ collect out-of-scope
  ├─ generate artifact
  └─ → EXPORT (MVP) ou TIME (futuro)

EXPORT
  ├─ render document
  ├─ offer downloads (PDF/Word/MD/JSON)
  └─ → END
```

---

## 🚀 Deployment Strategy

### Development
- Local: Node.js + SQLite (rapid iteration)
- Frontend: `npm run dev` (Vite/Next.js hot reload)

### Staging
- Docker containers (Node.js + PostgreSQL)
- Docker Compose for orchestration

### Production
- Cloud: AWS ECS / Heroku / DigitalOcean
- DB: AWS RDS PostgreSQL
- File Storage: AWS S3 (exports)
- LLM: OpenAI API (production account)

---

## 📝 API Endpoints (MVP)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/projects` | Criar novo projeto |
| GET | `/api/projects/{id}` | Buscar projeto |
| POST | `/api/projects/{id}/phase/scope/questions` | Buscar questões de escopo |
| POST | `/api/projects/{id}/answers` | Salvar resposta |
| POST | `/api/projects/{id}/artifacts/scope` | Gerar artefato de escopo |
| GET | `/api/projects/{id}/artifacts/scope` | Buscar artefato |
| GET | `/api/projects/{id}/export` | Download (PDF/Word/MD/JSON) |

---

## ⚙️ Technology Stack (Recommended)

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + TypeScript + TailwindCSS + Redux |
| **Backend** | Node.js + Express + TypeScript |
| **Database** | PostgreSQL + Prisma ORM |
| **LLM** | OpenAI GPT API (gpt-4-turbo) |
| **PDF Export** | Puppeteer + HTML-to-PDF |
| **DOCX Export** | docx library |
| **Auth** | JWT + bcrypt |
| **Testing** | Jest + Supertest |
| **Deployment** | Docker + Docker Compose |
| **Logging** | Winston |

---

## 🔮 Future Phases (Roadmap)

| Fase | Modules | Timeline |
|------|---------|----------|
| **Phase 2** | Gerenciamento de Tempo (Cronograma) | Q2 2026 |
| **Phase 3** | Gerenciamento de Comunicações | Q2 2026 |
| **Phase 4** | Gerenciamento de Custos | Q3 2026 |
| **Phase 5** | Gerenciamento de Contratos | Q3 2026 |
| **Phase 6** | Gerenciamento de Portfólio | Q4 2026 |
| **Future** | Multi-user, Team Collaboration | TBD |
| **Future** | Integrations (Jira, Asana, etc.) | TBD |

---

## 📊 Non-Functional Requirements

| Requisito | Métrica | Target |
|-----------|---------|--------|
| **Performance** | Response time (question load) | < 500ms |
| **Availability** | Uptime | 99.5% |
| **Scalability** | Concurrent users | 100+ simultâneos |
| **Data Consistency** | Transactional integrity | ACID compliant |
| **Recovery** | RTO (Recovery Time Objective) | < 1 hora |
| **Security** | SSL/TLS | All traffic encrypted |

---

## 🎯 Success Metrics (MVP)

1. ✅ Setup → Scope completo em < 5 minutos
2. ✅ LLM gera requisitos em < 2 segundos
3. ✅ Artifact (Scope) exportável em PDF/Word/MD/JSON
4. ✅ PM pode completar projeto sem erros
5. ✅ Cost per project < $0.50 (OpenAI API)

---

**Próximo Passo:** Criar Data Model detalhado (Prisma schema) e começar setup do projeto.
