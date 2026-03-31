# 🎨 Frontend Mockups & User Flows
**Versão:** 1.0 | **Data:** 2026-03-30 | **Framework:** React 18 + TailwindCSS

---

## 📋 Sumário

Wireframes detalhados e fluxos de usuário para as 4 telas principais do SGP (MVP).

---

## 🎯 Telas MVP

1. **Setup Page** — Entrada inicial do projeto (5W2H + Datas)
2. **Scope Phase Page** — Iterações de questões (Requirements → Constraints)
3. **Artifact Viewer** — Preview do documento gerado
4. **Export Modal** — Opções de exportação

---

## 📱 1. SETUP PAGE

### Layout & Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│  SGP - Sistema de Gerenciamento de Projetos                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Novo Projeto                               [← Back]  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Step 1 of 1 - Informações Básicas                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  Nome do Projeto *                                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Ex: Modernização do Sistema ERP                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Descrição Breve *                                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │ (Textarea - 200 chars max)                         │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Objetivo do Projeto *                                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │ (Textarea - 200 chars max)                         │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - O QUÊ? *                                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Descrever o que será feito                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - POR QUÊ? *                                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Justificativa do negócio                           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - QUANDO? *                                          │
│  ┌──────────────┐  a  ┌──────────────┐                     │
│  │ 01/04/2026   │  --  │ 30/06/2026   │  (Data Fim)        │
│  └──────────────┘     └──────────────┘                     │
│  (Data Início)                                              │
│                                                             │
│  5W2H - ONDE? (Localização) *                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ São Paulo, SP                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - QUEM? (Stakeholders) *                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ □ CEO                                              │   │
│  │ □ CTO                                              │   │
│  │ □ Project Manager (checked by default)             │   │
│  │ □ Sales Manager                                    │   │
│  │ [+ Add Custom Stakeholder]                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - COMO? (Abordagem) *                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Agile com sprints de 2 semanas                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  5W2H - QUANTO? (Orçamento) *                              │
│  ┌─────────────────┐                                       │
│  │ $ 50,000.00    │ USD                                    │
│  └─────────────────┘                                       │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              [Iniciar Projeto]                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘

Mobile (< 768px):
┌───────────────────┐
│ SGP               │
│ Novo Projeto      │
│                   │
│ [Form fields]     │
│ [Full width]      │
│                   │
│ [Botão]           │
└───────────────────┘
```

### Componentes

**Header:**
- Logo SGP + Title
- Back button (link para /dashboard)

**Form Fields:**
- Text inputs: name, description, objective
- Textarea: 5W2H fields
- Date pickers: início/fim (React Calendar)
- Checkboxes: stakeholders (multi-select)
- Currency input: orçamento
- All fields required (*)

**Validation:**
- Real-time as user types
- Error messages inline
- Red border on error
- Success checkmark on valid

**Buttons:**
- Primary: "Iniciar Projeto" (blue, full-width)
- On click: validate all → POST /api/projects → redirect to /projects/{id}/scope

**Responsive:**
- Desktop: 2-column layout (label + input side-by-side)
- Tablet: 1-column, optimized spacing
- Mobile: 1-column, larger touch targets

### User Actions

1. User fills all fields
2. Clicks "Iniciar Projeto"
3. Validation → HTTP POST
4. Loading spinner (3-5 seconds)
5. Redirect to Scope Phase
6. Success toast: "Projeto criado com sucesso!"

---

## 📊 2. SCOPE PHASE PAGE

### Layout & Wireframe (Iteração: Requirements)

```
┌─────────────────────────────────────────────────────────────┐
│  SGP - Projeto: Modernização ERP                           │
│                                                             │
│  ┌─────────────┐              ┌──────────────────┐         │
│  │   ESCOPO    │ [Progress]   │ Menu ⋮           │         │
│  └─────────────┘              └──────────────────┘         │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Fase: Escopo do Projeto                                    │
│  Etapa 1/4: Requisitos Funcionais                           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  Pergunta:                                                  │
│  Quais são os requisitos funcionais principais deste      │
│  projeto?                                                  │
│                                                             │
│  Selecione uma ou mais opções (ou adicione a sua):         │
│                                                             │
│  ☐ User Authentication & Authorization                     │
│    └─ Login seguro com email/senha ou SSO                  │
│                                                             │
│  ☐ Dashboard & Analytics                                   │
│    └─ Visualização de KPIs e relatórios em tempo real      │
│                                                             │
│  ☑ API Integration                                         │
│    └─ Integração com sistemas externos (ERP legado)        │
│                                                             │
│  ☐ Mobile App                                              │
│    └─ Versão mobile nativa ou web                          │
│                                                             │
│  ☐ Advanced Search                                         │
│    └─ Busca full-text com filtros avançados                │
│                                                             │
│  Adicionar requisito customizado:                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Ex: Integração com Slack para notificações         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────┐   │
│  │    ← Voltar    │  │    Próximo →   │  │   Pular    │   │
│  └────────────────┘  └────────────────┘  └────────────┘   │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Progresso: Requisitos [■■■] Premissas [□□□] ...          │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

SIDEBAR (Desktop Only):
┌─────────────────┐
│ Progresso       │
│                 │
│ ■ Requisitos    │
│ □ Premissas     │
│ □ Restrições    │
│ □ Fora do Escopo│
│                 │
│ Total: 4/4      │
└─────────────────┘
```

### Componentes

**Header:**
- Project name (clickable breadcrumb)
- Phase indicator: "Escopo do Projeto"
- Menu dropdown (save, export draft, etc)

**Question Card:**
- Question text
- Sub-text (optional guidance)
- Checkbox list (with descriptions)
- Text area for custom input

**Progress Sidebar (Desktop):**
- 4 subcategories (Requisitos, Premissas, Restrições, Fora do Escopo)
- Checkmarks as completed
- Click to jump to category

**Buttons:**
- Voltar (secondary)
- Próximo (primary, disabled until at least 1 option selected)
- Pular (tertiary, skip this question)

**Responsive:**
- Desktop: 2-column (sidebar + content)
- Tablet: sidebar collapses to top accordion
- Mobile: full-width, accordion for progress

### User Flow (Iterative)

```
1. Question 1: Requirements
   - See LLM-generated requirements (5 options)
   - Check "API Integration"
   - Add custom: "Integração com Slack"
   - Click "Próximo"

2. Question 2: Assumptions
   - See LLM-generated assumptions (5 options)
   - Check "Team has skills", "Timeline is fixed"
   - Click "Próximo"

3. Question 3: Constraints
   - See LLM-generated constraints (5 options)
   - Check "Budget limited to $50k"
   - Click "Próximo"

4. Question 4: Out-of-Scope
   - See LLM-generated exclusions (5 options)
   - Check "Mobile app", "Hardware integration"
   - Click "Próximo"

5. Final: Review & Generate
   - See summary of all answers
   - LLM generating Scope Statement...
   - Button: "Visualizar Artefato"
```

### States

**Loading State (during LLM call):**
```
Carregando questões...
[Skeleton loaders for options]
[Disabled buttons]
```

**Error State (LLM timeout):**
```
❌ Erro ao carregar questões

[Retry button]
[Save draft & continue later button]
```

**Completed State (all Q&A done):**
```
✅ Todas as questões respondidas!

Gerando Scope Statement...
[Progress bar: 30%, 60%, 100%]

[View Artifact button - enabled after generation]
```

---

## 📄 3. ARTIFACT VIEWER PAGE

### Layout & Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│  SGP - Projeto: Modernização ERP                           │
│                                                             │
│  ┌──────────────────────────────────────┐  ┌────────────┐  │
│  │ Escopo do Projeto v1                 │  │ [⋯] Menu  │  │
│  │ (Draft - Editável)                   │  └────────────┘  │
│  └──────────────────────────────────────┘                  │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  📋 ESCOPO DO PROJETO                                      │
│                                                             │
│  Declaração de Escopo:                                      │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  Este projeto visa modernizar o sistema ERP da empresa     │
│  com foco em performance, experiência do usuário e         │
│  integração com sistemas externos. O projeto será          │
│  executado em 3 meses (abril a junho de 2026) com um       │
│  orçamento de $50,000.                                     │
│                                                             │
│  Requisitos Funcionais:                                     │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  • REQ-001: User Authentication & Authorization             │
│    ├─ Descrição: Login seguro com email/senha ou SSO       │
│    ├─ Prioridade: HIGH ↑                                    │
│    └─ Editar | Deletar                                      │
│                                                             │
│  • REQ-002: API Integration                                 │
│    ├─ Descrição: Integração com sistemas externos          │
│    ├─ Prioridade: HIGH ↑                                    │
│    └─ Editar | Deletar                                      │
│                                                             │
│  • REQ-003: Integração com Slack [CUSTOMIZADO]             │
│    ├─ Descrição: Integração com Slack para notif...        │
│    ├─ Prioridade: MEDIUM ↑                                  │
│    └─ Editar | Deletar                                      │
│                                                             │
│  [+ Adicionar Requisito]                                    │
│                                                             │
│  Premissas:                                                 │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  • ASS-001: Team tem skills necessárias                     │
│    ├─ Risco: LOW                                            │
│    └─ Editar | Deletar                                      │
│                                                             │
│  • ASS-002: Timeline é fixa                                 │
│    ├─ Risco: MEDIUM                                         │
│    └─ Editar | Deletar                                      │
│                                                             │
│  Restrições:                                                │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  • CON-001: Orçamento limitado a $50k                      │
│    ├─ Categoria: Financeira                                 │
│    └─ Editar | Deletar                                      │
│                                                             │
│  Fora do Escopo:                                            │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  • OOS-001: Mobile App (future phase)                      │
│  • OOS-002: Hardware Integration                            │
│  • OOS-003: User Training                                   │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │  Voltar      │  │  Editar      │  │  [↓] Exportar   │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

Desktop Layout (Wide):
┌─────────────────────────────┬──────────────┐
│      Artifact Content       │   Sidebar    │
│      (70% width)            │  (30% width) │
│                             │              │
│    [Main Document]          │ - Versão: 1  │
│                             │ - Status:    │
│    [Req 1]                  │   Draft      │
│    [Req 2]                  │              │
│    [Req 3]                  │ [Publish]    │
│                             │ [Save Draft] │
│                             │ [Delete]     │
└─────────────────────────────┴──────────────┘
```

### Componentes

**Header:**
- Document title + version
- Draft badge (editable)
- Menu dropdown (save, publish, delete, etc)

**Content Sections:**
- Declaração de Escopo (prose text)
- Requisitos (expandable list with edit/delete)
- Premissas (expandable list)
- Restrições (expandable list)
- Fora do Escopo (simple list)

**Edit Mode:**
- Click "Editar" → fields become editable
- Text inputs, textareas for changes
- Save/Cancel buttons appear
- PUT /api/projects/{id}/artifacts/{type}

**Sidebar Actions:**
- Versão: v1, v2, etc (click to see history)
- Status: Draft | Published
- [Publish] button (locks artifact, can't edit)
- [Save Draft] (auto-saves)
- [Delete] (with confirmation)

**Responsive:**
- Desktop: 2-column
- Tablet: 1-column, sidebar collapses to accordion
- Mobile: 1-column, full-width

---

## 💾 4. EXPORT MODAL

### Layout & Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│                       ▲ CLOSE [X]                          │
│                                                             │
│  Exportar Escopo do Projeto                                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  Selecione o formato de exportação:                         │
│                                                             │
│  ◉ PDF (Recomendado)                                        │
│    └─ Documento formatado, pronto para imprimir             │
│      Tamanho: ~2.5 MB | Tempo: <5s                         │
│                                                             │
│  ○ Microsoft Word (.docx)                                   │
│    └─ Editável em MS Office, Google Docs                    │
│      Tamanho: ~1.2 MB | Tempo: <5s                         │
│                                                             │
│  ○ Markdown (.md)                                           │
│    └─ Formato de texto para versionamento em Git            │
│      Tamanho: ~50 KB | Tempo: <1s                          │
│                                                             │
│  ○ JSON                                                     │
│    └─ Dados estruturados para integração/API                │
│      Tamanho: ~80 KB | Tempo: <1s                          │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  Opções Adicionais:                                         │
│                                                             │
│  ☑ Incluir Requisitos               ☑ Incluir Premissas    │
│  ☑ Incluir Restrições               ☑ Incluir Fora Escopo  │
│  ☐ Incluir Histórico de Revisões                            │
│  ☑ Marca d'água com Data/Hora                               │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                             │
│  ┌────────────────┐  ┌──────────────────────────────────┐  │
│  │    Cancelar    │  │  [↓] Exportar & Download         │  │
│  └────────────────┘  └──────────────────────────────────┘  │
│                                                             │
│  Privacy: Os dados serão processados localmente.            │
│           Nenhum arquivo será armazenado.                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Componentes

**Modal:**
- Centered, 500px wide (responsive)
- Close button [X] top-right
- Overlay (semi-transparent dark)
- Smooth fade-in animation

**Format Selection:**
- Radio buttons (only one format at a time)
- Description + metadata for each format
- Recommended badge (PDF)

**Additional Options:**
- Checkboxes for what to include
- Default: all checked

**Buttons:**
- Cancel: close modal
- Export & Download: POST to /api/projects/{id}/artifacts/{type}/export
  - Return binary file (PDF/DOCX) or JSON
  - Trigger browser download
  - Show success toast: "Exportado com sucesso!"

**Loading State:**
```
[↓] Gerando arquivo...
[Progress bar: 20%, 50%, 100%]
```

**Error State:**
```
❌ Erro ao exportar

Motivo: Arquivo muito grande
[Retry] [Cancel]
```

---

## 🔄 Complete User Journey (Happy Path)

```
1. SETUP PAGE
   └─ User fills form (name, 5W2H, dates)
   └─ Click "Iniciar Projeto"
   └─ POST /api/projects → 201
   └─ Redirect to /projects/{id}/scope

2. SCOPE PHASE - ITERATION 1 (Requirements)
   └─ Backend calls LLM: "Generate Requirements"
   └─ Frontend loads questions from GET /api/projects/{id}/phases/SCOPE/questions
   └─ User selects 3 requirements + adds 1 custom
   └─ Click "Próximo"
   └─ POST /api/projects/{id}/answers

3. SCOPE PHASE - ITERATION 2 (Assumptions)
   └─ Same flow as Requirements
   └─ Load next set of questions (category: assumptions)

4. SCOPE PHASE - ITERATION 3 (Constraints)
   └─ Load next set (category: constraints)

5. SCOPE PHASE - ITERATION 4 (Out-of-Scope)
   └─ Load final set (category: out_of_scope)

6. ARTIFACT GENERATION
   └─ All iterations done
   └─ Click button or auto-trigger
   └─ POST /api/projects/{id}/artifacts/generate
   └─ Response: { jobId, status: PROCESSING }
   └─ Poll or WebSocket for completion
   └─ Once COMPLETED → GET /api/projects/{id}/artifacts/SCOPE

7. ARTIFACT VIEWER
   └─ Display Scope Statement + all sections
   └─ User can edit, publish, or export

8. EXPORT MODAL
   └─ User clicks [Exportar]
   └─ Modal opens
   └─ Select format: PDF
   └─ Click "Exportar & Download"
   └─ POST to /api/projects/{id}/artifacts/SCOPE/export
   └─ Browser downloads: scope-statement.pdf

9. COMPLETE
   └─ User has PDF with full Scope Statement
   └─ Can print, share, or continue to next phase
```

---

## 🎨 Design System

### Colors

```
Primary:   #1E40AF (Blue - actions, highlights)
Secondary: #64748B (Gray - secondary actions)
Success:   #10B981 (Green - completion)
Error:     #EF4444 (Red - errors)
Warning:   #F59E0B (Amber - warnings)

Background: #F9FAFB (Light gray)
Card:       #FFFFFF (White)
Border:     #E5E7EB (Light border)
Text:       #1F2937 (Dark gray - body)
Text-Light: #6B7280 (Gray - secondary)
```

### Typography

```
Font Family: Inter (Google Fonts)

H1: 28px, Bold, 1.2 line-height
H2: 22px, Bold, 1.2 line-height
H3: 18px, Bold, 1.2 line-height
Body: 16px, Regular, 1.5 line-height
Caption: 14px, Regular, 1.4 line-height
Label: 12px, Semibold, uppercase, letter-spacing 0.05em
```

### Spacing

```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### Buttons

```
Primary:
  Background: #1E40AF
  Hover: #1E3A8A
  Active: #1E40AF
  Text: White
  Padding: 12px 24px
  Border-radius: 6px

Secondary:
  Background: #E5E7EB
  Hover: #D1D5DB
  Text: #1F2937
  Same padding/radius

Disabled:
  Opacity: 50%
  Cursor: not-allowed
```

### Forms

```
Input Height: 40px
Input Padding: 12px
Input Border: 1px solid #D1D5DB
Input Border-Radius: 6px
Input Font-Size: 16px
Label Margin-Bottom: 8px
Error Color: #EF4444
Focus Border: 2px solid #1E40AF
```

---

## 📱 Responsive Breakpoints

```
Mobile:    < 640px
Tablet:    640px - 1024px
Desktop:   > 1024px
```

### Mobile Specific

- Full-width inputs
- Larger touch targets (48px min)
- Bottom sheet modals (not centered)
- Sidebar collapses to accordion
- Navigation moved to bottom tabs

### Tablet Specific

- 2-column layout where applicable
- Medium touch targets (44px min)
- Modals centered but 90% width
- Sidebar collapses

### Desktop

- Full layout as designed
- Hover effects on buttons
- Tooltips visible
- Full keyboard support

---

## ♿ Accessibility

### WCAG 2.1 AA Compliance

- All form inputs have labels
- Proper heading hierarchy (H1 → H2 → H3)
- Color contrast: 4.5:1 for text
- Focus indicators visible on all interactive elements
- Form validation messages associated with inputs
- Skip to main content link

### Keyboard Navigation

- Tab through all interactive elements
- Enter to submit forms
- Esc to close modals
- Arrow keys in dropdowns/selects

### Screen Readers

- alt text on images
- aria-label for buttons without text
- aria-describedby for complex fields
- role="alert" for error messages
- Live regions for async updates

---

## 🧪 Testing Scenarios

### Setup Page

- [x] All fields required validation
- [x] Date range validation (start < end)
- [x] Email validation (stakeholders)
- [x] Budget format validation (number only)
- [x] Form submission success
- [x] Form submission error handling
- [x] Mobile responsive layout

### Scope Phase

- [x] Questions load correctly
- [x] Selection state persists
- [x] Custom input validation
- [x] Next button disabled until selection made
- [x] Scroll behavior (stay on current question)
- [x] Back navigation
- [x] Timeout handling (LLM timeout after 30s)

### Artifact Viewer

- [x] Content renders correctly
- [x] Edit mode activation
- [x] Edit mode save/cancel
- [x] Delete confirmation dialog
- [x] Responsive layout
- [x] Sidebar action buttons

### Export Modal

- [x] Format selection
- [x] Options checkboxes
- [x] Export button (disabled initially or not)
- [x] Download triggered
- [x] Loading state
- [x] Error handling
- [x] Modal close button

---

## 🚀 Implementation Notes

### Technology Stack

```
Framework: React 18
State: Redux Toolkit (complex) or Zustand (simple)
Styling: TailwindCSS
Forms: React Hook Form + Zod validation
HTTP Client: Axios with interceptors
PDF Generation: React-PDF / Puppeteer (backend)
Date Picker: React Calendar / Day.js
Icons: Lucide React
Testing: Jest + React Testing Library
E2E: Cypress
```

### File Structure

```
src/
├─ pages/
│  ├─ SetupPage.tsx
│  ├─ ScopePhase.tsx
│  ├─ ArtifactViewer.tsx
│  └─ Dashboard.tsx
├─ components/
│  ├─ Layout/
│  │  ├─ Header.tsx
│  │  ├─ Sidebar.tsx
│  │  └─ Footer.tsx
│  ├─ Forms/
│  │  ├─ ProjectForm.tsx
│  │  ├─ QuestionCard.tsx
│  │  └─ ExportModal.tsx
│  ├─ Common/
│  │  ├─ Button.tsx
│  │  ├─ Card.tsx
│  │  ├─ Modal.tsx
│  │  └─ ProgressBar.tsx
│  └─ ...
├─ hooks/
│  ├─ useProject.ts
│  ├─ usePhase.ts
│  ├─ useApi.ts
│  └─ ...
├─ store/
│  ├─ projectSlice.ts
│  ├─ uiSlice.ts
│  └─ store.ts
├─ services/
│  ├─ api.ts
│  ├─ projectService.ts
│  └─ ...
├─ types/
│  ├─ index.ts
│  └─ api.ts
├─ styles/
│  └─ globals.css
└─ App.tsx
```

---

## ✅ Next Steps

1. Create Figma wireframes from this spec
2. Get design review/approval
3. Create React components (atomic design)
4. Implement routing (React Router v6)
5. Connect to API (useEffect hooks)
6. Add error boundaries
7. Write tests (Jest + RTL)

---

**Status:** Ready for development 🚀
