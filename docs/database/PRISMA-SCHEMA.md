# 📊 Prisma Schema - Data Model SGP
**Versão:** 1.0 | **Data:** 2026-03-30 | **Database:** PostgreSQL

---

## 📋 Sumário

Definição completa do schema PostgreSQL para o Sistema de Gerenciamento de Projetos, usando Prisma ORM.

---

## 🔧 prisma/schema.prisma

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// AUTH & USERS
// ============================================================================

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hashed
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  projects      Project[]
  apiCredits    ApiCredit[]
  auditLogs     AuditLog[]
  exportHistory ExportHistory[]

  @@map("users")
}

// ============================================================================
// PROJECTS
// ============================================================================

model Project {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  name            String   @db.VarChar(255)
  description     String?  @db.Text
  objective       String?  @db.Text

  status          ProjectStatus @default(SETUP)
  currentPhase    PhaseType?

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  archivedAt      DateTime?

  // Relations
  metadata        ProjectMetadata?
  phases          Phase[]
  questions       Question[]
  answers         Answer[]
  artifacts       Artifact[]
  auditLogs       AuditLog[]
  exportHistory   ExportHistory[]

  @@index([userId])
  @@index([status])
  @@map("projects")
}

enum ProjectStatus {
  SETUP
  IN_PROGRESS
  COMPLETED
  ARCHIVED
}

// ============================================================================
// PROJECT METADATA (5W2H)
// ============================================================================

model ProjectMetadata {
  id              String   @id @default(cuid())
  projectId       String   @unique
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  // 5W2H Fields
  what            String?  @db.Text // O quê será feito
  why             String?  @db.Text // Por quê
  when_start      DateTime?
  when_end        DateTime?
  where_location  String?  @db.VarChar(255)
  who_stakeholders String[]  // Array de stakeholders
  how_approach    String?  @db.Text
  how_much_budget Decimal? @db.Decimal(12, 2)

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@map("project_metadata")
}

// ============================================================================
// PHASES
// ============================================================================

model Phase {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  phaseType       PhaseType
  status          PhaseStatus @default(PENDING)

  startedAt       DateTime?
  completedAt     DateTime?

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  // Relations
  questions       Question[]
  artifacts       Artifact?

  @@unique([projectId, phaseType])
  @@index([projectId])
  @@index([status])
  @@map("phases")
}

enum PhaseType {
  SCOPE         // MVP
  TIME          // Future
  COMMUNICATIONS
  COSTS
  CONTRACTS
  PORTFOLIO
}

enum PhaseStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
}

// ============================================================================
// QUESTIONS
// ============================================================================

model Question {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  phaseId         String
  phase           Phase    @relation(fields: [phaseId], references: [id], onDelete: Cascade)

  questionType    QuestionType
  category        String   @db.VarChar(100) // "requirements", "assumptions", "constraints", "out_of_scope"

  text            String   @db.Text
  order           Int      @default(0)

  // Multi-choice support
  options         QuestionOption[]
  allowCustom     Boolean  @default(true)

  // Conditional logic
  conditionalRule String?  @db.Text // JSON stringify

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  // Relations
  answers         Answer[]

  @@index([projectId])
  @@index([phaseId])
  @@index([category])
  @@map("questions")
}

enum QuestionType {
  MULTI_CHOICE
  TEXT
  DATE
  TEXTAREA
}

model QuestionOption {
  id              String   @id @default(cuid())
  questionId      String
  question        Question @relation(fields: [questionId], references: [id], onDelete: Cascade)

  label           String   @db.VarChar(255)
  value           String   @db.VarChar(255)
  category        String?  @db.VarChar(100)
  order           Int      @default(0)

  @@index([questionId])
  @@map("question_options")
}

// ============================================================================
// ANSWERS
// ============================================================================

model Answer {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  questionId      String
  question        Question @relation(fields: [questionId], references: [id], onDelete: Cascade)

  // Answer can be text OR selected options (array)
  answerText      String?  @db.Text
  answerOptions   String[] // Array of selected option IDs or values
  answerCustom    String?  @db.Text // User custom input

  // Metadata
  source          AnswerSource @default(USER)
  confidence      Int?     // 0-100 (for LLM-generated suggestions)

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@unique([projectId, questionId])
  @@index([projectId])
  @@index([questionId])
  @@map("answers")
}

enum AnswerSource {
  USER
  LLM_SUGGESTED
  IMPORTED
}

// ============================================================================
// ARTIFACTS (Generated Documents)
// ============================================================================

model Artifact {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  phaseId         String   @unique
  phase           Phase    @relation(fields: [phaseId], references: [id], onDelete: Cascade)

  artifactType    ArtifactType

  // Content stored as JSONB (flexible schema)
  content         Json     // Stores: { statement, requirements: [...], assumptions: [...], etc }

  // Versioning
  version         Int      @default(1)
  isDraft         Boolean  @default(true)
  publishedAt     DateTime?

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@unique([projectId, artifactType])
  @@index([projectId])
  @@index([artifactType])
  @@map("artifacts")
}

enum ArtifactType {
  SCOPE
  SCHEDULE
  COMMUNICATIONS_PLAN
  COST_PLAN
  CONTRACT_PLAN
  PORTFOLIO_ANALYSIS
}

// ============================================================================
// EXPORT HISTORY
// ============================================================================

model ExportHistory {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: SetNull)

  format          ExportFormat
  filePath        String   @db.VarChar(255)
  fileName        String   @db.VarChar(255)
  fileSize        Int      // in bytes

  createdAt       DateTime @default(now())

  @@index([projectId])
  @@index([userId])
  @@map("export_history")
}

enum ExportFormat {
  PDF
  DOCX
  MARKDOWN
  JSON
}

// ============================================================================
// API CREDITS (OpenAI Usage Tracking)
// ============================================================================

model ApiCredit {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  service         String   @db.VarChar(50) // "openai", "anthropic", etc

  tokensUsed      Int      @default(0)
  cost            Decimal  @db.Decimal(10, 4) // USD

  monthYear       String   @db.VarChar(7)   // "2026-03"

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@unique([userId, service, monthYear])
  @@index([userId])
  @@index([monthYear])
  @@map("api_credits")
}

// ============================================================================
// AUDIT LOG
// ============================================================================

model AuditLog {
  id              String   @id @default(cuid())
  projectId       String
  project         Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: SetNull)

  action          String   @db.VarChar(100)
  entityType      String   @db.VarChar(50)  // "project", "phase", "answer", etc
  entityId        String   @db.VarChar(100)

  // Change details (what changed)
  changes         Json?    // { before: {...}, after: {...} }
  ipAddress       String?  @db.VarChar(45)
  userAgent       String?  @db.Text

  createdAt       DateTime @default(now())

  @@index([projectId])
  @@index([userId])
  @@index([action])
  @@index([createdAt])
  @@map("audit_logs")
}

// ============================================================================
// SESSION (for JWT/Auth)
// ============================================================================

model Session {
  id              String   @id @default(cuid())
  userId          String

  token           String   @unique @db.Text
  expiresAt       DateTime

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@index([userId])
  @@index([expiresAt])
  @@map("sessions")
}
```

---

## 📐 Relational Diagram

```
User
├─ 1:N → Project
├─ 1:N → ApiCredit
├─ 1:N → AuditLog
└─ 1:N → ExportHistory

Project
├─ 1:1 → ProjectMetadata
├─ 1:N → Phase
├─ 1:N → Question
├─ 1:N → Answer
├─ 1:N → Artifact
├─ 1:N → AuditLog
└─ 1:N → ExportHistory

Phase
├─ 1:N → Question
└─ 1:1 → Artifact

Question
├─ 1:N → QuestionOption
└─ 1:N → Answer

Answer
└─ N:1 ← Question
```

---

## 🔑 Key Design Decisions

### 1. **Project Status vs Phase Status**
- `Project.status`: SETUP → IN_PROGRESS → COMPLETED
- `Phase.status`: PENDING → IN_PROGRESS → COMPLETED
- Allows tracking overall progress + per-phase progress

### 2. **JSONB for Artifact Content**
```json
// Example: Artifact of type SCOPE
{
  "statement": "This project will deliver...",
  "requirements": [
    { "id": "REQ-001", "title": "...", "priority": "high" }
  ],
  "assumptions": [
    { "id": "ASS-001", "text": "..." }
  ],
  "constraints": [...],
  "outOfScope": [...]
}
```
**Why JSONB?** Flexible schema for different artifact types + queryable + indexable

### 3. **Answer Storage (Multiple Fields)**
- `answerText`: For text inputs
- `answerOptions`: For multi-choice selections (array)
- `answerCustom`: For user additions beyond LLM options
- `source`: Track if LLM-suggested or user-provided

### 4. **Versioning**
- `Artifact.version`: Auto-increment on updates
- `Artifact.isDraft`: Distinguish draft vs published
- `Artifact.publishedAt`: Timestamp of publication

### 5. **Audit Trail**
- Every action logged: `AuditLog`
- Tracks: who, what, when, where (IP), with details

### 6. **API Credits Tracking**
- `ApiCredit` table monthly: `userId + service + monthYear`
- Tracks tokens used + USD cost
- Allows billing per user per month

---

## 🚀 Migration Strategy

### Initial Migration
```bash
# 1. Create Prisma project
npm install @prisma/client

# 2. Create migration
npx prisma migrate dev --name init

# 3. Generate Prisma Client
npx prisma generate

# 4. Seed database (optional)
npx prisma db seed
```

### schema.prisma Location
```
project-root/
├─ prisma/
│  ├─ schema.prisma
│  ├─ seed.ts
│  └─ migrations/
│     └─ 001_init/
│        └─ migration.sql
```

### .env Configuration
```
DATABASE_URL="postgresql://user:password@localhost:5432/sgp_dev"
```

---

## 📊 Indexing Strategy

| Table | Index | Reason |
|-------|-------|--------|
| projects | (userId, status) | Filter by user + status |
| projects | (currentPhase) | Current phase lookup |
| phases | (projectId, phaseType) | Phase lookup |
| questions | (projectId, phaseId) | Load questions per phase |
| questions | (category) | Filter by category |
| answers | (projectId, questionId) | Unique constraint + lookup |
| artifacts | (projectId, artifactType) | Artifact lookup |
| audit_logs | (projectId, createdAt DESC) | Audit trail |
| api_credits | (userId, monthYear) | Monthly billing |
| sessions | (expiresAt) | Cleanup expired sessions |

---

## ⚙️ Constraints & Validations

### Unique Constraints
- `User.email`: No duplicate emails
- `ProjectMetadata.projectId`: 1:1 relationship
- `Phase`: (projectId, phaseType) — one phase per project
- `Answer`: (projectId, questionId) — one answer per question
- `Artifact`: (projectId, artifactType) — one artifact per type
- `ApiCredit`: (userId, service, monthYear) — one record per month

### Foreign Keys
- All cascading deletes: Delete project → delete all related data
- User exceptions: Set NULL on user deletion (preserve audit trail)

### Business Rules (Application Level)
- Can't start Phase if previous phase not completed
- Can't submit phase if required questions not answered
- Can only export artifact if phase completed

---

## 📝 Example Queries

### Load Full Project Context
```sql
SELECT
  p.*,
  pm.*,
  ph.*,
  ARRAY_AGG(json_build_object('id', q.id, 'text', q.text)) as questions
FROM projects p
LEFT JOIN project_metadata pm ON p.id = pm.project_id
LEFT JOIN phases ph ON p.id = ph.project_id
LEFT JOIN questions q ON ph.id = q.phase_id
WHERE p.id = $1
GROUP BY p.id, pm.id, ph.id;
```

### Get All Answers for Phase
```sql
SELECT a.*, q.text, q.category
FROM answers a
JOIN questions q ON a.question_id = q.id
WHERE a.project_id = $1 AND q.phase_id = $2;
```

### Track Monthly API Costs
```sql
SELECT
  user_id,
  SUM(cost) as total_cost,
  SUM(tokens_used) as total_tokens
FROM api_credits
WHERE month_year = $1
GROUP BY user_id;
```

---

## 🔐 Security Considerations

1. **Password Hashing**: Use bcrypt (Node.js: `bcryptjs`)
2. **JWT Tokens**: Store in `Session` table, validate on each request
3. **AUDIT_LOG**: Log all mutations for compliance
4. **Data Validation**: Prisma schema validations + app-level
5. **Soft Deletes**: Consider `archivedAt` for projects (not shown but can add)

---

## 📈 Scalability Notes

### Current Design Supports:
- ✅ Millions of projects (indexed by userId)
- ✅ Thousands of questions per project
- ✅ Multi-year audit trail

### Future Optimizations:
- Partition `audit_logs` by date
- Archive old `api_credits` to cold storage
- Cache `question` sets per phase
- Denormalize artifact counts in Project

---

## ✅ Next Steps

1. **Copy schema.prisma** to `prisma/schema.prisma`
2. **Run migration**: `npx prisma migrate dev --name init`
3. **Generate client**: `npx prisma generate`
4. **Create services** that use Prisma client
5. **Write tests** for data access layer

---

**Status:** Ready for implementation 🚀
