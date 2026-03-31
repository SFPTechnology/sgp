# 🤖 LLM Prompts Strategy & Templates
**Versão:** 1.0 | **Data:** 2026-03-30 | **Model:** OpenAI GPT-4 Turbo

---

## 📋 Sumário

Definição de todos os prompt templates para o SGP, incluindo JSON schemas de resposta, estimativas de tokens e estratégia de custo.

---

## 🎯 Estratégia Geral

### Fluxo por Fase (MVP: SCOPE)

```
1. SETUP CONTEXT
   Backend: Coleta projeto name, objective, 5W2H, datas
   ↓
2. PHASE: SCOPE
   LLM Iteration 1: Gera Requirements
   LLM Iteration 2: Gera Assumptions
   LLM Iteration 3: Gera Constraints
   LLM Iteration 4: Gera Out-of-Scope
   LLM Final: Consolida em Scope Statement
   ↓
3. OUTPUT
   Artifact: Scope (JSON)
   Exports: PDF, Word, Markdown
```

### Princípios de Prompt Design

1. **Context First**: Sempre incluir informações do projeto
2. **Structured Output**: JSON com schema pré-definido
3. **Tone**: Professional, PM-level language
4. **Examples**: Mostrar exemplos quando necesário
5. **Constraints**: Limitar tokens, evitar tangentes

---

## 📝 Prompts por Categoria

### 1. SCOPE PHASE

#### 1.1 **Gerar Requirements**

**Prompt Template:**
```
You are a seasoned Project Management Expert specializing in scope definition and requirements gathering.

PROJECT CONTEXT:
- Project Name: {projectName}
- Objective: {objective}
- Why (Business Case): {why}
- Timeline: {whenStart} to {whenEnd}
- Budget (approx): {howMuch}
- Domain/Industry: {domain} (inferred from objective)

Your task: Generate 5-7 realistic, specific, and measurable FUNCTIONAL REQUIREMENTS for this project.

Requirements should:
1. Be aligned with the stated objective
2. Represent distinct deliverables or capabilities
3. Be written in a clear, testable manner
4. Include a priority level (HIGH/MEDIUM/LOW)
5. Be appropriate for the project scope and timeline

CRITICAL: Respond ONLY with a valid JSON array. No markdown, no extra text.

Response Format (strict JSON):
[
  {
    "id": "REQ-001",
    "title": "Short descriptive title",
    "description": "Detailed description of the requirement",
    "category": "functional|non-functional",
    "priority": "HIGH|MEDIUM|LOW",
    "acceptance_criteria": "How to verify this is met"
  }
]

Generate exactly 5 requirements.
```

**Expected Response:**
```json
[
  {
    "id": "REQ-001",
    "title": "User Authentication",
    "description": "System must support login with email and password",
    "category": "functional",
    "priority": "HIGH",
    "acceptance_criteria": "User can login with valid credentials and access dashboard"
  },
  ...
]
```

**Token Estimate:** 400-600 tokens
**Cost:** ~$0.01-0.02 (GPT-4 Turbo)

---

#### 1.2 **Gerar Assumptions**

**Prompt Template:**
```
You are a Project Management Expert specializing in risk and assumption analysis.

PROJECT CONTEXT:
- Project Name: {projectName}
- Objective: {objective}
- Requirements Already Defined: {requirementsSummary}
- Timeline: {whenStart} to {whenEnd}

Your task: Identify 4-6 key ASSUMPTIONS that underpin this project's success.

Assumptions should:
1. Represent conditions expected to be true
2. Be based on project scope and requirements
3. Be specific and testable
4. Identify dependencies on external factors or stakeholders
5. Be realistic within the stated timeline and budget

Examples of assumptions:
- "Stakeholder X will provide requirements by [date]"
- "The existing system API will be available"
- "Team skills are adequate for chosen tech stack"

CRITICAL: Respond ONLY with a valid JSON array. No markdown.

Response Format:
[
  {
    "id": "ASS-001",
    "assumption": "Clear statement of what is being assumed",
    "impact_if_false": "What happens if this assumption proves false",
    "risk_level": "HIGH|MEDIUM|LOW"
  }
]

Generate exactly 5 assumptions.
```

**Token Estimate:** 350-500 tokens
**Cost:** ~$0.01-0.02

---

#### 1.3 **Gerar Constraints**

**Prompt Template:**
```
You are a Project Management Expert specializing in constraint management and scope boundaries.

PROJECT CONTEXT:
- Project Name: {projectName}
- Objective: {objective}
- Requirements Count: {requirementsCount}
- Timeline: {whenStart} to {whenEnd}
- Budget: {howMuch}
- Team Size (est): {teamSize}

Your task: Identify 4-6 key PROJECT CONSTRAINTS.

Constraints are limitations that affect project execution:
1. **Technical**: Technology limitations, system integrations
2. **Resource**: Team skills, budget, availability
3. **Timeline**: Fixed deadlines, milestone dependencies
4. **Regulatory**: Compliance, legal, security requirements
5. **Organizational**: Company policies, governance

Constraints should be:
- Specific and measurable
- Real (not hypothetical)
- Impactful on scope/schedule/budget

CRITICAL: Respond ONLY with valid JSON. No markdown.

Response Format:
[
  {
    "id": "CON-001",
    "constraint": "Clear statement of the constraint",
    "category": "technical|resource|timeline|regulatory|organizational",
    "impact_area": "scope|schedule|budget|quality",
    "severity": "HIGH|MEDIUM|LOW"
  }
]

Generate exactly 5 constraints.
```

**Token Estimate:** 350-500 tokens
**Cost:** ~$0.01-0.02

---

#### 1.4 **Gerar Out-of-Scope Items**

**Prompt Template:**
```
You are a Project Management Expert specializing in scope management and boundary definition.

PROJECT CONTEXT:
- Project Name: {projectName}
- Objective: {objective}
- Requirements: {requirementsSummary}
- Constraints: {constraintsSummary}

Your task: Identify 4-6 items that are OUT-OF-SCOPE for this project.

Out-of-Scope items are:
1. Related to the general domain but NOT part of this project's objective
2. Could be confused as in-scope but are explicitly excluded
3. May be future phases or separate initiatives

Examples:
- "Mobile app development" (if this is web-only)
- "Integration with legacy ERP system" (if not in requirements)
- "User training and change management" (if outside current scope)

Out-of-Scope items should:
- Be realistic and relevant
- Clarify project boundaries
- Reduce ambiguity about what will NOT be delivered

CRITICAL: Respond ONLY with valid JSON. No markdown.

Response Format:
[
  {
    "id": "OOS-001",
    "item": "What will NOT be done",
    "reason": "Why this is out of scope (references objective/requirements/constraints)",
    "could_be_future": true|false,
    "effort_if_included": "HIGH|MEDIUM|LOW"
  }
]

Generate exactly 5 out-of-scope items.
```

**Token Estimate:** 300-450 tokens
**Cost:** ~$0.01-0.02

---

#### 1.5 **Consolidar em Scope Statement**

**Prompt Template:**
```
You are a Senior Project Manager writing a formal Scope Statement.

PROJECT CONTEXT:
{projectMetadata}

COLLECTED INPUTS:
Requirements:
{requirementsJSON}

Assumptions:
{assumptionsJSON}

Constraints:
{constraintsJSON}

Out-of-Scope:
{outOfScopeJSON}

Your task: Compose a professional Scope Statement in 2-3 paragraphs.

The Scope Statement should:
1. **Paragraph 1**: What will be delivered (reference key requirements)
2. **Paragraph 2**: Key assumptions and constraints that shape the work
3. **Paragraph 3**: Clear statement of what will NOT be included (references)

Tone: Professional, PM-level, no marketing language.

CRITICAL: Respond ONLY with valid JSON. No markdown.

Response Format:
{
  "scope_statement": "Multi-paragraph statement here...",
  "project_summary": "One-line executive summary",
  "key_deliverables": ["Deliverable 1", "Deliverable 2", "Deliverable 3"],
  "success_criteria": ["Criterion 1", "Criterion 2"]
}
```

**Token Estimate:** 500-800 tokens
**Cost:** ~$0.02-0.03

---

## 📊 Token & Cost Analysis (MVP Phase)

### Per-Project Costs (SCOPE Phase Only)

| Prompt | Tokens | Cost (GPT-4T) |
|--------|--------|---------------|
| Requirements | 500 | $0.015 |
| Assumptions | 450 | $0.014 |
| Constraints | 450 | $0.014 |
| Out-of-Scope | 400 | $0.012 |
| Scope Statement | 700 | $0.021 |
| **TOTAL** | **2,500** | **$0.076** |

**Per Project Cost: ~$0.08** (8 cents per project)

### Scaling Economics

| Projects/Month | Monthly Cost |
|---|---|
| 10 | $0.80 |
| 100 | $8.00 |
| 1,000 | $80.00 |
| 10,000 | $800.00 |

**GPT-4 Turbo Pricing:**
- Input: $0.01/1K tokens
- Output: $0.03/1K tokens
- Avg cost per project: $0.08

---

## 🔄 Error Handling & Validation

### JSON Parsing Strategy

```javascript
class LLMResponseValidator {
  validateRequirements(response) {
    // 1. Parse JSON
    const data = JSON.parse(response);

    // 2. Validate array
    if (!Array.isArray(data)) throw new ValidationError("Not an array");

    // 3. Validate schema
    data.forEach((req, idx) => {
      if (!req.id || !req.title) throw new ValidationError(`Item ${idx} missing required field`);
      if (!/^REQ-\d{3}$/.test(req.id)) throw new ValidationError(`Invalid ID format: ${req.id}`);
    });

    return data;
  }
}
```

### Retry Logic (for API failures)

```javascript
async function callLLMWithRetry(prompt, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await openai.createChatCompletion({
        model: "gpt-4-turbo-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000
      });
    } catch (error) {
      if (error.code === 'rate_limit_exceeded' && attempt < maxRetries) {
        await sleep(2 ** attempt * 1000); // exponential backoff
      } else {
        throw error;
      }
    }
  }
}
```

---

## 🎓 Future Phases (Roadmap)

### Phase 2: TIME (Cronograma)

**Prompts needed:**
- Generate Activities (Work Breakdown Structure)
- Estimate Duration
- Identify Dependencies
- Build Schedule

**Est. Cost per project:** $0.10-0.15

### Phase 3: COMMUNICATIONS

**Prompts needed:**
- Identify Stakeholders
- Define Communication Plan
- Suggest Frequency & Channels
- Risk Communication Strategy

**Est. Cost per project:** $0.08-0.12

### Phase 4+: COSTS, CONTRACTS, PORTFOLIO

Each adds $0.08-0.15 per prompt

**Total for Full PMBOK:** ~$0.50-0.70 per project

---

## 🛡️ Safeguards & Best Practices

### 1. **Prompt Injection Prevention**
- Don't directly concatenate user input into prompts
- Use parameterized templates
- Validate inputs before prompt rendering

```javascript
// ❌ BAD
const prompt = `Project name: ${projectName}`;

// ✅ GOOD
const template = `Project name: {projectName}`;
const prompt = template.replace('{projectName}', sanitize(projectName));
```

### 2. **Token Limit Safety**
- Set max_tokens in API call
- Truncate long inputs (objective, why) to 500 chars
- Monitor actual token usage

### 3. **Response Validation**
- Always validate JSON before using
- Check required fields
- Sanitize output before database storage

### 4. **Rate Limiting**
- Queue requests (don't spam API)
- Implement circuit breaker
- Cache responses when possible

---

## 📐 JSON Response Schemas

### Requirements Schema
```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string", "pattern": "^REQ-\\d{3}$" },
      "title": { "type": "string", "minLength": 5, "maxLength": 100 },
      "description": { "type": "string", "minLength": 20, "maxLength": 500 },
      "category": { "enum": ["functional", "non-functional"] },
      "priority": { "enum": ["HIGH", "MEDIUM", "LOW"] },
      "acceptance_criteria": { "type": "string", "minLength": 10 }
    },
    "required": ["id", "title", "description", "category", "priority"]
  },
  "minItems": 3,
  "maxItems": 10
}
```

### Assumptions Schema
```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": { "type": "string", "pattern": "^ASS-\\d{3}$" },
      "assumption": { "type": "string", "minLength": 10, "maxLength": 300 },
      "impact_if_false": { "type": "string", "minLength": 10 },
      "risk_level": { "enum": ["HIGH", "MEDIUM", "LOW"] }
    },
    "required": ["id", "assumption", "risk_level"]
  },
  "minItems": 2,
  "maxItems": 8
}
```

---

## 🔗 Integration Points

### Backend Service
```javascript
class LLMService {
  // Generate requirements
  async generateRequirements(projectContext) {
    const prompt = this.renderTemplate('requirements', projectContext);
    const response = await this.callGPT(prompt);
    return this.validateAndParse(response, 'requirements');
  }

  // Consolidate scope
  async generateScopeStatement(allAnswers) {
    const prompt = this.renderTemplate('scope-statement', allAnswers);
    const response = await this.callGPT(prompt);
    return this.validateAndParse(response, 'scope');
  }
}
```

### Frontend Integration
```javascript
// User sees LLM-generated options
<div>
  {requirements.map(req => (
    <Checkbox key={req.id} value={req.id}>
      <strong>{req.title}</strong>: {req.description}
    </Checkbox>
  ))}
  <TextArea placeholder="Add custom requirement..." />
</div>
```

---

## ✅ Checklist de Implementação

- [ ] Criar prompt templates em code
- [ ] Implementar renderTemplate function
- [ ] Implementar JSON validators (per schema)
- [ ] Implementar retry + rate limiting
- [ ] Test prompts with sample projects
- [ ] Measure actual token usage
- [ ] Setup monitoring/logging
- [ ] Create documentation for future prompts (TIME, COMMS, etc)

---

**Status:** Ready for implementation 🚀
