# 📋 Refinement Plan - Fase 1
**Data:** 2026-03-30 | **Status:** Em Review | **Owner:** Morgan (PM) + Orion

---

## 🔍 Análise Crítica: PRD vs. Documentação Técnica

Realizei análise completa do PRD criado por Morgan contra os 5 documentos técnicos já existentes.

### ✅ Pontos Fortes (100% Alinhados)

| Documento Técnico | PRD Alinhamento | Status |
|-------------------|-----------------|--------|
| **API Spec** | 10 endpoints mapeados exatamente nas stories | ✅ PERFEITO |
| **PRISMA Schema** | Entities (User, Project, Answer, Artifact) mapeadas | ✅ PERFEITO |
| **LLM Prompts** | 5 prompts (Req, Assumptions, Constraints, OOS, Consolidation) | ✅ PERFEITO |
| **Mockups & Flows** | 4 telas (Setup, Phase, Viewer, Export) descritam corretamente | ✅ PERFEITO |
| **Infrastructure** | Tech stack (React, Node.js, PostgreSQL, GPT-4) confirmado | ✅ PERFEITO |

**Conclusão:** PRD está **100% alinhado** com especificações técnicas. Nenhuma contradição detectada.

---

## 🎯 Validação de Stories & Epics

### EPIC 1: Setup & Project Initialization

**Story 1.1: Basic Project Setup**
```
AC (Acceptance Criteria):
✅ Form valida campos obrigatórios
✅ Limite de 255 chars para name
✅ Limite de 1000 chars para description/objective
✅ Não posso avançar sem preenchimento
✅ Sistema cria Project com status SETUP

Alinhamento Técnico:
✅ POST /projects endpoint (API Spec)
✅ Project model com name, description, objective (Data Model)
✅ Validação no backend (Express validators)
✅ Frontend form (React Hook Form + Zod)

RECOMENDAÇÃO: ✅ APROVAR - Story está clara e testável
Effort: 3 points (apropriado para setup form)
```

**Story 1.2: 5W2H Input**
```
AC:
✅ Form com 7 campos (What, Why, When, Where, Who, How, How Much)
✅ When: date picker (start + end)
✅ Where: text input
✅ Who: multi-select com defaults (CEO, CTO, PM, Sales Mgr)
✅ How Much: currency input
✅ Posso salvar e voltar para editar
✅ Validação de datas (end >= start)

Alinhamento Técnico:
✅ ProjectMetadata model (Data Model)
✅ PATCH /projects/{id} para atualizar
✅ Date validation no backend
✅ Multi-select no frontend

RECOMENDAÇÃO: ✅ APROVAR - Story completa
Effort: 5 points (apropriado para dados estruturados)
```

---

### EPIC 2: Scope Phase - Iterative Questioning

**Story 2.1: Requirements Gathering**
```
AC:
✅ LLM gera 5-7 requisitos (alinhado com PROMPT-TEMPLATES.md)
✅ Multi-choice (selecione múltiplos)
✅ Posso adicionar customizados
✅ Posso desselecionar
✅ Requisitos têm priority (HIGH, MEDIUM, LOW)
✅ Descrição completa em hover
✅ Botão "Next" só ativa se >= 1 requisito
✅ "Skip" para pular
✅ "Undo" para voltar

Alinhamento Técnico:
✅ LLM gera requirements (PROMPT-TEMPLATES.md "Generate Requirements")
✅ Question model + QuestionOption (Data Model)
✅ Answer model (salva seleções)
✅ GET /questions endpoint
✅ POST /answers endpoint

RECOMENDAÇÃO: ✅ APROVAR - Story clara e implementável
Effort: 8 points (apropriado - envolve LLM + UI)

NOTA: Considerar add "unselectAll" ou "selectAll" botões para usabilidade
```

**Story 2.2: Assumptions Collection**
```
AC:
✅ Sistema gera 5 assumptions
✅ Multi-choice + custom
✅ Risk level (HIGH, MEDIUM, LOW)
✅ Posso editar texto
✅ >= 1 assumption obrigatório
✅ Undo + Next

RECOMENDAÇÃO: ✅ APROVAR
Effort: 8 points

CONSIDERAÇÃO: "Risk level" é leitura-apenas ou PM pode customizar?
→ Sugestão: Leitura-apenas (vem do LLM, reduz complexidade)
```

**Story 2.3: Constraints Definition**
```
AC:
✅ 4-5 constraints (temporal, orçamentário, técnico, etc.)
✅ Multi-choice + custom
✅ Impact level (HIGH, MEDIUM, LOW)
✅ "Skip" é permitido (>= 0 aceitável)

RECOMENDAÇÃO: ✅ APROVAR
Effort: 7 points

NOTA: Explicitar no AC que "Skip" salva resposta em branco vs. "Undo"
```

**Story 2.4: Out-of-Scope Items**
```
AC:
✅ 5-6 itens "out of scope"
✅ Multi-choice + custom
✅ Campo "comment" (ex: "Por que não")
✅ >= 0 aceitável
✅ Último passo da fase

RECOMENDAÇÃO: ✅ APROVAR
Effort: 7 points

QUESTÃO: "comment" é template (vem do LLM) ou PM escreve?
→ Sugestão: Template do LLM + PM customiza se quiser
```

---

### EPIC 3: Artifact Generation & Consolidation

**Story 3.1: Scope Statement Generation**
```
AC:
✅ LLM gera statement consolidado (2-3 parágrafos)
✅ Inclui: deliverables, assumptions, constraints, exclusions
✅ Artifact salvo com version=1, isDraft=true
✅ Pré-visualizar em modal
✅ Edit inline mode
✅ "Save Changes" incrementa version

Alinhamento Técnico:
✅ POST /artifacts/generate endpoint (async, 202 Accepted)
✅ Artifact model + versioning (Data Model)
✅ LLM consolidation (PROMPT-TEMPLATES.md "Scope Statement")
✅ PUT /artifacts/{id} para updates

RECOMENDAÇÃO: ✅ APROVAR - Story crítica do MVP
Effort: 8 points

NOTAS DE IMPLEMENTAÇÃO:
- Generate é async → use Bull queue ou webhook
- Polling ou WebSocket para feedback
- Erro handling: graceful degradation se LLM falhar
```

**Story 3.2: Artifact Structure**
```
AC:
✅ Artifact contém: statement, requirements[], assumptions[], constraints[], outOfScope[]
✅ JSONB flexível para futuras fases
✅ Múltiplas versões (version incrementa)

RECOMENDAÇÃO: ✅ APROVAR - Story técnica (design pattern)
Effort: 5 points

Implementação: Prisma schema já define isso, story é validação + docs
```

---

### EPIC 4: Export & Documentation

**Story 4.1: PDF Export**
```
AC:
✅ Botão "Export PDF" no artifact viewer
✅ Branding/header (logo SGP, project name, date)
✅ Includes: metadata, statement, requirements table, assumptions, constraints, OOS
✅ Paginado apropriadamente
✅ Filename: "Scope-{projectName}-{date}.pdf"
✅ Download automático
✅ Exporta com isDraft=false (publish)

Alinhamento Técnico:
✅ POST /artifacts/{type}/export endpoint
✅ Puppeteer ou pdfkit para geração
✅ INFRASTRUCTURE-SETUP.md recomenda Puppeteer

RECOMENDAÇÃO: ✅ APROVAR
Effort: 8 points

DETALHE: "Exporta com isDraft=false" significa publish automático?
→ Clarificar AC: ação é "publish" (separado) ou automático no export?
→ Sugestão: Separado - user clica "Publish" antes de export
```

**Story 4.2: Word Export**
```
AC:
✅ Botão "Export Word"
✅ DOCX com formatação (títulos, negrito, cores)
✅ Heading1 (Phase), Heading2 (seções)
✅ Filename: "Scope-{projectName}-{date}.docx"
✅ Compatível com Word 2016+

RECOMENDAÇÃO: ✅ APROVAR
Effort: 8 points

Tecnologia: docx library (recomendado em INFRASTRUCTURE-SETUP.md)
```

**Story 4.3: Markdown Export**
```
AC:
✅ Botão "Export Markdown"
✅ Estrutura clara (headings, bullet points, tables)
✅ Filename: "Scope-{projectName}-{date}.md"

RECOMENDAÇÃO: ✅ APROVAR
Effort: 5 points
Priority: SHOULD (não é crítico para MVP, mas nice-to-have)
```

**Story 4.4: JSON Export**
```
AC:
✅ Botão "Export JSON"
✅ Raw artifact content (schema idêntico ao DB)
✅ Filename: "Scope-{projectName}-{date}.json"
✅ Pretty-printed

RECOMENDAÇÃO: ✅ APROVAR
Effort: 3 points
Priority: SHOULD (dev-focused, não é blocker)
```

---

### EPIC 5: Project Navigation & Lifecycle

**Story 5.1: Phase Navigation**
```
AC:
✅ Sidebar esquerda mostra fases
✅ Fase atual destacada
✅ Fases completadas têm checkmark
✅ Fases futuras desabilitadas (greyed out)
✅ Clique em completada volta para preview
✅ Não posso pular fases (order importa)

RECOMENDAÇÃO: ✅ APROVAR
Effort: 5 points

Alinhamento: MOCKUPS-AND-FLOWS.md especifica exatamente isso
```

**Story 5.2: Phase Completion**
```
AC:
✅ Botão "Complete Phase" quando requisitos met
✅ Modal de confirmação
✅ Checkbox: "Publish this phase"
✅ Se publish=true → isDraft=false (imutável)
✅ Se publish=false → posso voltar e editar
✅ Phase status → COMPLETED
✅ Próxima fase auto-ativada

RECOMENDAÇÃO: ✅ APROVAR
Effort: 5 points

QUESTÃO IMPORTANTE: Diferença entre "Complete" e "Publish"?
→ Complete: fase done, pronto para publish
→ Publish: artifact locked, read-only
→ Clarificar AC: são ações separadas ou combinadas?
→ Sugestão: Separadas (mais controle ao PM)
```

---

## 🚩 Pontos de Ajuste Identificados

### 1. **Clareza sobre "Publish" vs "Complete"**
**Status:** ⚠️ Ambíguo

**Cenário:**
- PM completa Scope (clica "Complete Phase")
- PM vê preview do artifact
- PM edita o artifact
- PM clica "Publish" → artifact fica imutável

**Ação:** Atualizar Stories 3.1, 4.1, 5.2 para deixar claro

**Recomendação:**
```
Adicionar Story 3.3: Artifact Publishing
"Como PM,
Quero publicar um artifact para marcar como final,
Para que não possa mais ser editado e para indicar aprovação."

AC:
- Botão "Publish" no artifact viewer
- Confirmação: "Publicar artifact? (não poderá mais editar)"
- isDraft muda de true → false
- publishedAt recebe timestamp
- Artifact fica read-only (edits desabilitados)
- Export automático é permitido após publish
```

Effort: 3 points | Priority: MUST HAVE

---

### 2. **"Skip" vs "Undo" - Clareza de Comportamento**
**Status:** ⚠️ Confuso

**Cenário:**
- PM vê requisitos
- PM clica "Skip" (quer pular essa seção)
- Que acontece? Deixa em branco? Perde progresso?

**Recomendação:** Adicionar AC explícito em cada story:
```
Skip: Salta para próxima questão, salva resposta em branco (permitido)
Undo: Volta para questão anterior, pode editar resposta anterior
```

---

### 3. **"selectAll" / "unselectAll" Buttons**
**Status:** 💡 Sugestão

**Problema:** PM tem 5-7 opções multi-choice. Clicar uma por uma é tedioso.

**Recomendação:** Adicionar em Stories 2.1-2.4:
```
AC adicional:
- Botão "Select All" (ao lado do título da questão)
- Botão "Unselect All"
- Estado visual indica se todos selecionados ou não
```

Fácil de implementar, melhora UX significativamente.

---

### 4. **Error Handling para LLM Timeouts**
**Status:** ⚠️ Não mencionado

**Cenário:** LLM não responde em < 3s. Que faz a UI?

**Recomendação:** Adicionar Story 2.5:
```
Como PM,
Quero ter uma experiência graceful se o LLM falhar,
Para que eu possa tentar novamente ou pular a questão.

AC:
- Se LLM timeout (> 5s) → mostrar error message
- Oferecer "Retry" ou "Use Default Template"
- Default template: 5 requisitos genéricos (fallback)
```

Effort: 5 points | Priority: SHOULD

---

### 5. **Mobile Responsiveness não Mencionado**
**Status:** 💡 Sugestão

**PRD diz:** "Web application"
**Mockups especificam:** Mobile, Tablet, Desktop breakpoints

**Recomendação:** Adicionar em Story 5.1 (ou nova Story 5.3):
```
Como PM (mobile),
Quero acessar o SGP no meu smartphone,
Para que possa estruturar projeto em qualquer lugar.

AC:
- Layout responsivo (< 640px mobile, 640-1024px tablet)
- Touch targets >= 48px
- Sidebar collapsa em mobile (accordion)
- Forms full-width
- Exports funcionam em mobile
```

Effort: 8 points | Priority: SHOULD

---

## ✅ Recomendações de Aprovação

### **Green Lights** ✅

| Área | Status | Recomendação |
|------|--------|-------------|
| **Alinhamento Técnico** | ✅ 100% | APROVAR - PRD perfeito |
| **User Personas** | ✅ Claros | APROVAR - 3 personas bem definidas |
| **Stories (EPIC 1-5)** | ✅ 90% | APROVAR com pequenos ajustes |
| **Success Metrics** | ✅ Claros | APROVAR - 10+ KPIs específicos |
| **Roadmap** | ✅ Realista | APROVAR - fases bem sequenciadas |
| **Tech Stack** | ✅ Confirmado | APROVAR - React + Node + Postgres + GPT-4 |

### **Ajustes Necessários** 🔧

| Ajuste | Impacto | Esforço |
|--------|---------|--------|
| Clarificar "Publish" vs "Complete" | Alto | 2 stories novas |
| Detalhar "Skip" vs "Undo" behavior | Médio | Atualizações AC |
| Adicionar "selectAll/unselectAll" | Baixo | Atualizar UX |
| Error handling (LLM timeout) | Médio | 1 story nova |
| Mobile responsiveness | Médio | 1 story nova |

---

## 🗳️ Validação com Stakeholders

### **Checklist de Aprovação**

**Stakeholders a validar:**

1. **Você (Idealizador do Projeto)**
   - [ ] Visão alinhada com idea original?
   - [ ] Features cobrem tudo que você imaginou?
   - [ ] Timeline e roadmap aceitáveis?
   - [ ] Prioridades estão corretas?

2. **Morgan (PM)**
   - [ ] Stories são implementáveis?
   - [ ] Effort estimates realistas?
   - [ ] Acceptance Criteria são testáveis?
   - [ ] Out of Scope é apropriado?

3. **Aria (Arquiteto)**
   - [ ] Tech stack é adequado?
   - [ ] Data model suporta roadmap futuro?
   - [ ] API endpoints cobrem todas as features?
   - [ ] Escalabilidade será problema?

4. **Dex (Dev)**
   - [ ] Stories têm detalhe técnico suficiente?
   - [ ] Dependências entre stories estão claras?
   - [ ] Há risco técnico ou blocker?
   - [ ] Estimativas são realistas?

---

## 📋 Próximos Passos

### **Se APROVAR:**
1. Atualizar PRD com 5 ajustes recomendados
2. Quebrar stories em tasks (Scrum Planning)
3. Estimar sprint size (Sprint 1 = quantos points?)
4. Começar desenvolvimento (Backend Phase 1)

### **Se REVISAR:**
1. Validar com stakeholders
2. Coletar feedback
3. Iterar PRD
4. Re-validar antes de dev

---

## 👁️ Resumo Executivo

| Item | Status | Ação |
|------|--------|------|
| **PRD Alinhamento Técnico** | ✅ 100% | Aprovado |
| **User Stories** | ✅ 90% | Aprovar com ajustes |
| **Roadmap** | ✅ Realista | Aprovado |
| **Tech Stack** | ✅ Confirmado | Aprovado |
| **Risk Técnico** | ✅ Baixo | Nenhum blocker detectado |
| **Recomendação Final** | ✅ GO | Prosseguir para desenvolvimento |

---

**Orion — Análise de Refinamento Completa** 🎯
