# PRD - Sistema de Gerenciamento de Projetos (SGP)
**Product Requirements Document v1.0**

**Data:** 2026-03-30
**Status:** Ready for Implementation
**Product Manager:** Morgan
**Version:** v1.0 MVP (Scope Phase)

---

## 📋 Sumário Executivo

O **Sistema de Gerenciamento de Projetos (SGP)** é uma aplicação web que revoluciona a forma como Gerentes de Projetos (PMs) conduzem o ciclo de vida do gerenciamento de projetos através de IA generativa (OpenAI GPT-4).

O SGP guia o PM através de um fluxo iterativo e inteligente:
1. **Setup inicial:** Coleta nome, descrição, objetivo, 5W2H e datas
2. **Questionário assistido por IA:** Gera questões contextualizadas sobre escopo, requisitos, assumções, etc.
3. **Consolidação automática:** LLM processa respostas e gera artefatos PMBOK-alinhados
4. **Exportação multi-formato:** PDF, Word, Markdown, JSON

**MVP Scope:** Phase 1 - Módulo de Escopo (Scope Definition)
**Future Phases:** Tempo, Comunicações, Custos, Contratos, Portfólio

---

## 🎯 Problema

### Situação Atual
Gerentes de Projetos enfrentam desafios significativos:
- **Processo manual e repetitivo:** Criar escopo de projeto envolve documentação extensa e pouco estruturada
- **Falta de padronização:** Cada PM segue um padrão diferente (PMBOK, Agile, custom)
- **Tempo investido:** 2-4 horas apenas para consolidar documentação inicial
- **Qualidade inconsistente:** Documentos incompletos, com gaps em requisitos/assumções/constraints
- **Dificuldade de iteração:** Ajustes no escopo levam a retrabalho extensivo
- **Falta de rastreabilidade:** Sem auditoria clara das decisões tomadas

### Impacto
- Atrasos em projetos
- Desentendimento entre stakeholders
- Retrabalho caro e demorado
- Risco de falha do projeto

---

## 💡 Visão do Produto

### Declaração de Visão
**Transformar o gerenciamento de projetos em um processo guiado por IA, permitindo que PMs criem documentação de qualidade profissional em minutos, não horas.**

### Valor Proposto
| Aspecto | Benefício |
|--------|----------|
| **Velocidade** | Escopo completo em < 5 minutos (vs. 2-4 horas manual) |
| **Qualidade** | Requisitos estruturados, assumptions mapeadas, constraints claros |
| **Conformidade** | Alinhado com PMBOK (futuro: Agile, PRINCE2) |
| **Iteratividade** | PM personaliza respostas LLM em tempo real |
| **Rastreabilidade** | Auditoria completa de decisões (versioning, change log) |
| **Exportabilidade** | Multi-formato (PDF, Word, MD, JSON) para qualquer stakeholder |

### Diferencial Competitivo
- **IA-Driven, não apenas template-based:** Perguntas inteligentes baseadas no contexto do projeto
- **Single-user MVP focado:** PM tem controle total, sem overhead de multi-user
- **PMBOK Alignment:** Artefatos seguem metodologia conhecida
- **Offline-safe:** Sistema recupera de falhas de API com graceful degradation
- **Cost-effective:** $0.50 por projeto (OpenAI GPT-4 turbo) vs. consultoria (~$500-1000)

---

## 👥 User Personas

### Persona Primária: PM Moderno
**Nome:** João - Senior Project Manager

**Demographics:**
- Idade: 35-45 anos
- Experiência: 10+ anos em gestão de projetos
- Indústria: Tech, Consulting, Financial Services
- Educação: MBA ou Engenharia

**Goals:**
- Documentar escopo de projeto de forma rápida e profissional
- Garantir alinhamento com stakeholders
- Reduzir tempo gasto em documentação administrativa
- Ter rastreabilidade clara de decisões
- Exportar em múltiplos formatos para compartilhar

**Pain Points:**
- Tempo gasto em documentação repetitiva (até 4 horas/projeto)
- Dificuldade em estruturar requirements de forma clara
- Esquecimento de assumptions e constraints críticos
- Retrabalho quando stakeholders questionam escopo
- Falta de template padronizado

**Tech Proficiency:** Alta (confortável com IA, web apps)

**Usage Pattern:**
- 2-3 novos projetos por mês
- Usa o SGP na semana 1 do projeto
- Refina escopo a cada 2 semanas durante execução

---

### Persona Secundária: PM Junior
**Nome:** Ana - Junior Project Manager

**Goals:**
- Aprender metodologia PMBOK através da ferramenta
- Criar documentação profissional mesmo sem experiência
- Ganhar confiança em decisões de escopo

**Pain Points:**
- Insegurança ao estruturar requirements
- Não sabe o que perguntar sobre scope
- Medo de esquecer itens importantes

**Tech Proficiency:** Média-Alta

---

### Persona Terciária: Stakeholder (Leitura)
**Nome:** Carlos - C-Level Executive

**Goals:**
- Revisar documentação de projeto de forma rápida
- Validar alinhamento com objetivos do negócio
- Ter clareza sobre escopo, budget, timeline

**Pain Points:**
- Documentação confusa ou incompleta
- Tempo limitado para análise detalhada
- Necessidade de múltiplos formatos (PDF para email, Word para legal)

---

## 📊 User Stories & Epics (MVP Scope)

### EPIC 1: Setup & Project Initialization
**Como PM, quero criar um novo projeto fornecendo informações básicas e 5W2H, para que o sistema possa guiar-me através das fases.**

#### Story 1.1: Basic Project Setup
```
Como PM,
Quero preencher informações básicas do projeto (nome, descrição, objetivo),
Para que o sistema tenha contexto inicial.

AC:
- Form valida campos obrigatórios
- Limite de 255 chars para name
- Limite de 1000 chars para description/objective
- Não posso avançar sem preencher todos os campos obrigatórios
- Sistema cria Project com status SETUP
```

**Priority:** MUST HAVE (MVP)
**Effort:** 3 points

#### Story 1.2: 5W2H Input
```
Como PM,
Quero responder as 7 perguntas 5W2H (O quê, Por quê, Quando, Onde, Quem, Como, Quanto),
Para que o sistema compreenda plenamente o escopo do projeto.

AC:
- Form com 7 campos correspondentes a 5W2H
- When: date picker (start + end dates)
- Where: text input (localização)
- Who: multi-select com opções default (CEO, CTO, PM, Sales Mgr)
- How Much: currency input (USD)
- Posso salvar e voltar para editar
- Sistema valida datas (end >= start)
```

**Priority:** MUST HAVE (MVP)
**Effort:** 5 points

---

### EPIC 2: Scope Phase - Iterative Questioning
**Como PM, quero responder a questões inteligentes e contextualizadas sobre escopo, para que o sistema gere um documento de escopo profissional.**

#### Story 2.1: Requirements Gathering
```
Como PM,
Quero que o sistema me questione sobre requisitos funcionais do projeto,
Para que não esqueça itens críticos.

AC:
- Sistema chama LLM para gerar 5-7 requisitos baseados no contexto do projeto
- Requisitos aparecem como multi-choice (select múltiplos)
- Posso adicionar requisitos customizados ("Add Custom Requirement")
- Posso desselecionar requisitos não-aplicáveis
- Requisitos têm priority (HIGH, MEDIUM, LOW)
- Posso ver descrição completa em hover
- Botão "Next" só ativa se >= 1 requisito selecionado
- Posso "Skip" para pular essa iteração
- Posso "Undo" para voltar para a tela anterior
```

**Priority:** MUST HAVE (MVP)
**Effort:** 8 points

#### Story 2.2: Assumptions Collection
```
Como PM,
Quero identificar assumptions (condições esperadas),
Para que stakeholders entendam as condições de sucesso.

AC:
- Sistema gera 5 assumptions baseadas em requisitos + contexto
- Multi-choice com opção de custom input
- Assumptions incluem "risk_level" (HIGH, MEDIUM, LOW)
- Posso editar texto de cada assumption
- >= 1 assumption deve ser selecionado
- Campo "Undo" e "Next"
```

**Priority:** MUST HAVE (MVP)
**Effort:** 8 points

#### Story 2.3: Constraints Definition
```
Como PM,
Quero mapear constraints (limitações),
Para que o projeto não ultrapasse restrições reais.

AC:
- Sistema gera 4-5 constraints (temporal, orçamentário, técnico, etc.)
- Multi-choice + custom
- Constraints têm "impact_level" (HIGH, MEDIUM, LOW)
- Posso ser mais liberal ("Skip" é permitido)
- >= 0 constraints aceitável (campo opcional)
```

**Priority:** MUST HAVE (MVP)
**Effort:** 7 points

#### Story 2.4: Out-of-Scope Items
```
Como PM,
Quero deixar claro o que NÃO está incluído no projeto,
Para que stakeholders não tenham expectativas incorretas.

AC:
- Sistema gera 5-6 itens "out of scope"
- Multi-choice + custom
- Cada item tem "comment" (ex: "Por que não está incluído")
- >= 0 items aceitável (pode estar tudo in-scope)
- Último passo da fase de scope
```

**Priority:** MUST HAVE (MVP)
**Effort:** 7 points

---

### EPIC 3: Artifact Generation & Consolidation
**Como PM, quero que o sistema consolide minhas respostas em um Scope Statement profissional e estruturado.**

#### Story 3.1: Scope Statement Generation
```
Como PM,
Quero que o sistema gere um Scope Statement formal consolidando requisitos, assumptions, constraints e out-of-scope,
Para que eu tenha um documento para compartilhar com stakeholders.

AC:
- Sistema chama LLM para "polishing" final
- Scope Statement tem 2-3 parágrafos profissionais
- Inclui: deliverables, assumptions, constraints, exclusions
- Artifact salvo com version = 1, isDraft = true
- Posso pré-visualizar no modal "Artifact Preview"
- Posso editar o Scope Statement (inline edit mode)
- "Save Changes" incrementa version
```

**Priority:** MUST HAVE (MVP)
**Effort:** 8 points

#### Story 3.2: Artifact Structure
```
Dado que gerei respostas de scope,
Quando o sistema monta o artifact,
Então o artifact contém:
  - statement (Scope Statement)
  - requirements (array com ID, title, description, priority)
  - assumptions (array com id, assumption, risk_level)
  - constraints (array com id, constraint, impact_level)
  - outOfScope (array com id, item, comment)

AC:
- Artifact é JSONB no banco (flexível para futuras fases)
- Cada artifact tem: id, projectId, phaseId, artifactType, content, version, isDraft, publishedAt
- Posso ter múltiplas versões (version incrementa on update)
```

**Priority:** MUST HAVE (MVP)
**Effort:** 5 points

---

### EPIC 4: Export & Documentation
**Como PM, quero exportar o Scope Statement em múltiplos formatos, para que diferentes stakeholders recebam no formato preferido.**

#### Story 4.1: PDF Export
```
Como PM,
Quero exportar o Scope em PDF,
Para que eu possa enviar via email ou imprimir.

AC:
- Botão "Export PDF" no artifact viewer
- PDF tem branding/header (SGP logo, project name, date)
- Includes: Project metadata, Scope Statement, Requirements table, Assumptions, Constraints, Out-of-Scope
- PDF é paginado apropriadamente
- Filename: "Scope-{projectName}-{date}.pdf"
- Download automático no browser
- Exporta com isDraft=false (publish)
```

**Priority:** MUST HAVE (MVP)
**Effort:** 8 points

#### Story 4.2: Word Export
```
Como PM,
Quero exportar em Word (.docx),
Para que stakeholders possam editar se necessário.

AC:
- Botão "Export Word"
- DOCX com formatação profissional (títulos, negrito, cores)
- Estrutura: Heading1 (Phase), Heading2 (seções: Statement, Requirements, etc.)
- Filename: "Scope-{projectName}-{date}.docx"
- Compatível com Word 2016+
```

**Priority:** MUST HAVE (MVP)
**Effort:** 8 points

#### Story 4.3: Markdown Export
```
Como PM,
Quero exportar em Markdown,
Para que eu possa versionar no Git ou usar em wikis.

AC:
- Botão "Export Markdown"
- MD com estrutura clara (headings, bullet points, tables)
- Filename: "Scope-{projectName}-{date}.md"
- Format: tables para requirements, nested lists para assumptions
```

**Priority:** SHOULD HAVE (MVP+)
**Effort:** 5 points

#### Story 4.4: JSON Export
```
Como PM / Developer,
Quero exportar em JSON,
Para que eu possa programaticamente consumir os dados.

AC:
- Botão "Export JSON"
- Raw artifact content (schema idêntico ao que está salvo no DB)
- Filename: "Scope-{projectName}-{date}.json"
- Pretty-printed (indented)
```

**Priority:** SHOULD HAVE (MVP+)
**Effort:** 3 points

---

### EPIC 5: Project Navigation & Lifecycle
**Como PM, quero navegar entre fases e visualizar progresso, para que eu compreenda o fluxo completo.**

#### Story 5.1: Phase Navigation
```
Como PM,
Quero ver um indicador de fases (Setup → Scope → Time → ...)
E ver qual está ativa,
Para que eu compreenda meu progresso.

AC:
- Sidebar esquerda mostra lista de fases
- Fase atual destacada (cor diferente)
- Fases completadas têm checkmark
- Fases futuras desabilitadas (greyed out)
- Clique em fase completada volta para preview
- Não posso pular fases (order importa)
```

**Priority:** MUST HAVE (MVP)
**Effort:** 5 points

#### Story 5.2: Phase Completion
```
Como PM,
Quero marcar uma fase como completa,
Para que o sistema permita avançar para a próxima.

AC:
- Botão "Complete Phase" aparece quando todos requisitos são met
- Modal de confirmação
- Pub flag: "Publish this phase" (checkbox)
- Se publish=true, isDraft fica false (artifact é imutável)
- Se publish=false, posso voltar e editar
- Phase status muda para COMPLETED
- Próxima fase automaticamente torna-se disponível
```

**Priority:** MUST HAVE (MVP)
**Effort:** 5 points

---

## 🎯 Product Specifications (Phase 1 MVP)

### Functional Requirements
| ID | Requisito | Prioridade | Complexidade |
|----|-----------|-----------|--------------|
| **F1** | User setup form (5W2H + dates) | MUST | Baixa |
| **F2** | LLM-driven requirements generation | MUST | Alta |
| **F3** | Multi-choice questionnaire UI | MUST | Média |
| **F4** | Custom answer input (free text) | MUST | Baixa |
| **F5** | Scope Statement generation (LLM consolidation) | MUST | Alta |
| **F6** | PDF export (via Puppeteer) | MUST | Média |
| **F7** | DOCX export (via docx library) | MUST | Média |
| **F8** | Markdown export | SHOULD | Baixa |
| **F9** | JSON export | SHOULD | Muito Baixa |
| **F10** | Phase navigation sidebar | MUST | Baixa |
| **F11** | Phase completion workflow | MUST | Média |
| **F12** | Artifact versioning | SHOULD | Média |
| **F13** | Undo/Skip actions | SHOULD | Média |
| **F14** | Edit artifact in-place | SHOULD | Média |

### Non-Functional Requirements
| ID | Requisito | Target |
|----|-----------|--------|
| **NF1** | Response time (question load) | < 500ms |
| **NF2** | LLM latency (include in UX) | < 3s with loading state |
| **NF3** | Export generation time | < 5s |
| **NF4** | Page load time | < 2s |
| **NF5** | Uptime (MVP) | 99% |
| **NF6** | Data consistency | ACID compliant |
| **NF7** | Security | SSL/TLS all traffic |
| **NF8** | Audit trail | All changes logged |

### Technical Specifications

#### Frontend Stack
- **Framework:** React 18 + TypeScript
- **Styling:** TailwindCSS
- **State Management:** Redux Toolkit or Zustand
- **Form Handling:** React Hook Form + Zod validation
- **HTTP Client:** Axios
- **Document Viewer:** react-pdf (preview)

#### Backend Stack
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **LLM Integration:** OpenAI API (gpt-4-turbo)
- **Auth:** JWT (30-day expiration)
- **Async Jobs:** Bull queue (for artifact generation)
- **File Storage:** Local filesystem (MVP) or AWS S3

#### API Endpoints (10 MVP)
1. `POST /auth/login` — Login & get JWT token
2. `POST /projects` — Create new project
3. `GET /projects/{id}` — Get project details
4. `PATCH /projects/{id}/start-phase` — Start phase
5. `GET /projects/{id}/phases/{phaseType}/questions` — Get phase questions
6. `POST /projects/{id}/answers` — Save answers
7. `POST /projects/{id}/artifacts/generate` — Generate artifact (async)
8. `GET /projects/{id}/artifacts/{artifactType}` — Get artifact
9. `POST /projects/{id}/artifacts/{artifactType}/export` — Export (PDF/Word/MD/JSON)
10. `PATCH /projects/{id}/phases/{phaseType}/complete` — Complete phase

---

## 📈 Success Metrics

### Product Metrics
| Métrica | Target | Método |
|---------|--------|--------|
| **Time to Scope Completion** | < 5 min | Cronômetro na app |
| **User Satisfaction (NPS)** | > 8/10 | Enclosure pós-session |
| **Artifact Quality Score** | > 9/10 | Questionnaire: "Artifact é profissional e completo?" |
| **Number of Exports per Project** | > 1.5 | Tracking em export_history |
| **Projects Completed (full cycle)** | > 80% | Comparing startedAt vs completedAt |

### Technical Metrics
| Métrica | Target | SLA |
|---------|--------|-----|
| **API Response Time (p95)** | < 500ms | Monitored via logs |
| **LLM Generation Time** | < 3s | Avg latency per LLM call |
| **Export Generation** | < 5s | PDF/Word generation |
| **Error Rate** | < 0.5% | 5xx / total requests |
| **Uptime** | 99% | Automated health checks |

### Business Metrics
| Métrica | Target |
|---------|--------|
| **Cost per Project** | < $0.50 (OpenAI tokens) |
| **Monthly Token Budget** | < $1000 (for 100+ projects) |
| **User Retention** | > 70% (30-day DAU) |
| **Churn Rate** | < 10% per month |

---

## 🗺️ Roadmap

### Phase 1: Scope (MVP) ✅ TARGET: Q2 2026 (April-May)
**Deliverables:**
- Setup form + 5W2H input
- Scope phase (Requirements → Assumptions → Constraints → Out-of-Scope)
- Artifact generation (Scope Statement)
- Export (PDF, DOCX, Markdown, JSON)
- Basic project navigation

**Timeline:** 6-8 weeks
**Team:** 1 Backend, 1 Frontend, 1 QA

---

### Phase 2: Time Management (Cronograma) → Q2 2026 (June)
**Deliverables:**
- Activity list generation (LLM)
- Duration estimation (with confidence intervals)
- Sequence diagram (dependencies)
- Critical path analysis
- Schedule document export

**Timeline:** 4-6 weeks (reuses infrastructure from Phase 1)

---

### Phase 3: Communications Planning → Q3 2026 (July-August)
**Deliverables:**
- Stakeholder identification
- Communication matrix (Who, What, How, When)
- Issue escalation plan
- Communications document

**Timeline:** 4 weeks

---

### Phase 4: Cost Management → Q3 2026 (September)
**Deliverables:**
- Resource estimation
- Cost breakdown structure (CBS)
- Budget allocation
- Cost document

**Timeline:** 4 weeks

---

### Phase 5: Contract & Procurement → Q4 2026 (October)
**Deliverables:**
- Vendor/supplier identification
- Contract types recommendation
- Procurement strategy

**Timeline:** 3 weeks

---

### Phase 6: Portfolio Management → Q4 2026 (November-December)
**Deliverables:**
- Multi-project dashboard
- Resource allocation across projects
- Portfolio analytics

**Timeline:** 6 weeks

---

### Future Enhancements (Beyond MVP)
- **Multi-user collaboration:** Team access (PM, Project Sponsor, Stakeholders)
- **Real-time collaboration:** Live editing (WebSocket)
- **Custom methodologies:** Support Agile, PRINCE2, hybrid models
- **Integrations:** Jira, Asana, Monday.com, Azure DevOps
- **Advanced Analytics:** Dashboard, trend analysis, project health scores
- **Mobile app:** iOS/Android for stakeholder sign-off
- **AI improvements:** Fine-tuned models for industry-specific templates

---

## 🚀 Go-to-Market Strategy (Out of Scope for MVP)

### Target Market (Phase 1)
- Project Managers (freelance + enterprise)
- Consulting firms
- Tech companies (startups + scaled)

### Pricing (TBD Post-MVP)
- **Free tier:** 1 project/month (Scope only)
- **Pro:** $19/month (unlimited projects, all exports)
- **Enterprise:** Custom pricing (integrations, custom methodology)

### Launch Strategy
- Beta launch to 50 friendly users
- Gather feedback via NPS + feature requests
- Iterate for 4 weeks
- GA launch (public)

---

## ⚠️ Constraints & Assumptions

### Constraints
| Constraint | Impact |
|-----------|--------|
| **Budget OpenAI:** $1,000/month MVP | Limits concurrent users to ~100 |
| **Single-user MVP:** Sem multi-user | Simplifica auth, não é blocker |
| **Timeline:** Q2 2026 | Agile delivery, MVP-first approach |
| **PostgreSQL:** Local setup needed | Dev/staging setup complexity |
| **Offline-safety:** API failures → graceful degradation | Cache responses, queue submissions |

### Assumptions
| Assumção | Justificativa |
|---------|-------------|
| **PM já tem projeto conceptualizado** | Não fazemos discovery, só estruturação |
| **PMBOK é baseline metodológico** | Permite future expansion para Agile |
| **GPT-4 turbo suficiente** | Não precisa fine-tuning ou training |
| **JWT auth é simples o bastante** | MVP com PM único, não precisa oauth |
| **PDF/Word exports via library (sem web server)** | Reduz infra complexity |
| **User responderá todas as questões** | UX design incentiva completude |
| **Artifacts são immutable post-publish** | Simplifica versioning e audit |

---

## 🔒 Out of Scope (MVP)

### Funcionalidades Excluídas Deliberadamente
- ❌ Multi-user collaboration
- ❌ Real-time editing
- ❌ Custom methodologies (só PMBOK Phase 1)
- ❌ Third-party integrations (Jira, Asana, etc.)
- ❌ Mobile app
- ❌ Advanced analytics/dashboards
- ❌ Customizable questionnaires
- ❌ Team comments/reviews
- ❌ AI model fine-tuning
- ❌ Payment processing
- ❌ SSO/OAuth

### Por quê?
**Focus é validar core value (IA + estruturação)** sem overhead de features enterprise. Post-MVP, priorizar baseado em user feedback.

---

## 📋 Acceptance Criteria (MVP Release)

### Functional Completeness
- [ ] Todas as 10 stories de Scope Phase estão DONE
- [ ] 10 API endpoints funcionam conforme spec
- [ ] Frontend renderiza sem erros
- [ ] LLM integration funciona com retry/timeout
- [ ] 4 export formats funcionam (PDF, Word, MD, JSON)

### Quality Gates
- [ ] Unit test coverage > 80%
- [ ] Integration tests para cada endpoint
- [ ] E2E tests para fluxo completo (Setup → Scope → Export)
- [ ] Sem memory leaks (tested com Chrome DevTools)
- [ ] Performance: p95 response < 500ms

### Security
- [ ] OWASP Top 10 checklist completo
- [ ] JWT validation em cada request
- [ ] SQL injection prevention (Prisma ORM)
- [ ] XSS prevention (React auto-escaping + DOMPurify)
- [ ] CORS policy restrictive

### Documentation
- [ ] API docs (Swagger/OpenAPI)
- [ ] README com setup instructions
- [ ] Architecture decision records (ADRs)
- [ ] Database schema documented
- [ ] Deployment runbook

### User Testing
- [ ] 10+ beta testers (friendly users)
- [ ] NPS > 7
- [ ] Zero critical bugs reported
- [ ] Feature requests logged para Phase 2

---

## 📞 Contact & Questions

**Product Manager:** Morgan
**Backend Lead:** Dex (@dev)
**QA Lead:** Quinn (@qa)
**Architecture:** Aria (@architect)

**Kickoff Meeting:** [Scheduled separately]
**Status:** Ready for development sprint planning

---

## 📚 Appendices

### A. Technology Stack Reference
```
Frontend: React 18 + TypeScript + TailwindCSS + Redux
Backend: Node.js + Express + TypeScript
Database: PostgreSQL + Prisma ORM
LLM: OpenAI GPT-4 Turbo
Auth: JWT (bcrypt for passwords)
PDF: Puppeteer
DOCX: docx library
Markdown: Template literal strings
Testing: Jest + Supertest + React Testing Library
Deployment: Docker + Docker Compose
Logging: Winston
```

### B. API Endpoints Summary
| # | Method | Endpoint | Purpose |
|----|--------|----------|---------|
| 1 | POST | `/auth/login` | Auth |
| 2 | POST | `/projects` | Create project |
| 3 | GET | `/projects/{id}` | Get project |
| 4 | PATCH | `/projects/{id}/start-phase` | Start phase |
| 5 | GET | `/projects/{id}/phases/{phaseType}/questions` | Get questions |
| 6 | POST | `/projects/{id}/answers` | Save answers |
| 7 | POST | `/projects/{id}/artifacts/generate` | Generate artifact |
| 8 | GET | `/projects/{id}/artifacts/{artifactType}` | Get artifact |
| 9 | POST | `/projects/{id}/artifacts/{artifactType}/export` | Export |
| 10 | PATCH | `/projects/{id}/phases/{phaseType}/complete` | Complete phase |

### C. Database Tables (Prisma Models)
```
User, Project, ProjectMetadata, Phase, Question, QuestionOption,
Answer, Artifact, ExportHistory, ApiCredit, AuditLog, Session
```

### D. LLM Prompts (3 Main Templates)
1. **Requirements Generation** — "Generate 5 realistic requirements"
2. **Assumptions Identification** — "Identify 5 key assumptions"
3. **Scope Statement Composition** — "Compose formal Scope Statement"

---

**Document Version:** 1.0
**Last Updated:** 2026-03-30
**Next Review:** Post-beta (week 6)

✅ **APPROVED FOR IMPLEMENTATION**
