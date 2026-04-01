# Form5W2H API Documentation

## Overview

API endpoints for managing Form5W2H project questionnaire data. All endpoints require JWT authentication.

## Base URL

```
http://localhost:3001/api
```

## Authentication

All endpoints require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## Endpoints

### 1. Create Form5W2H Project

**POST** `/projects/5w2h`

Create a new project with Form5W2H data.

#### Request Body

```json
{
  "name": "Project Name",
  "what": "Description of what will be done",
  "why": "Explanation of why this is needed",
  "startDate": "2026-04-01",
  "endDate": "2026-05-01",
  "where": "Project location",
  "who": ["CEO", "CTO", "PM"],
  "how": "Approach/methodology",
  "howMuch": 50000
}
```

#### Request Fields

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | Max 255 chars |
| `what` | string | Yes | 1-500 chars |
| `why` | string | Yes | 1-1000 chars |
| `startDate` | date | Yes | ISO 8601 format |
| `endDate` | date | Yes | ISO 8601 format, >= startDate |
| `where` | string | Yes | 1-200 chars |
| `who` | string[] | Yes | Min 1 stakeholder |
| `how` | string | Yes | 1-500 chars |
| `howMuch` | number | Yes | Positive, <= 999,999,999.99 |

#### Response (201 Created)

```json
{
  "id": "proj-uuid",
  "userId": "user-uuid",
  "name": "Project Name",
  "data": {
    "what": "Description of what will be done",
    "why": "Explanation of why this is needed",
    "startDate": "2026-04-01T00:00:00.000Z",
    "endDate": "2026-05-01T00:00:00.000Z",
    "where": "Project location",
    "who": ["CEO", "CTO", "PM"],
    "how": "Approach/methodology",
    "howMuch": 50000
  },
  "createdAt": "2026-03-31T12:00:00.000Z",
  "updatedAt": "2026-03-31T12:00:00.000Z"
}
```

#### Error Responses

**400 Bad Request** - Validation failed

```json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "details": [
    {
      "field": "what",
      "message": "What is required"
    }
  ]
}
```

**401 Unauthorized** - Missing or invalid authentication

```json
{
  "error": "Unauthorized",
  "code": "UNAUTHORIZED"
}
```

---

### 2. Get Form5W2H Project

**GET** `/projects/:id`

Retrieve a Form5W2H project with all its data.

#### URL Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Project UUID |

#### Response (200 OK)

```json
{
  "id": "proj-uuid",
  "userId": "user-uuid",
  "name": "Project Name",
  "data": {
    "what": "Description of what will be done",
    "why": "Explanation of why this is needed",
    "startDate": "2026-04-01T00:00:00.000Z",
    "endDate": "2026-05-01T00:00:00.000Z",
    "where": "Project location",
    "who": ["CEO", "CTO", "PM"],
    "how": "Approach/methodology",
    "howMuch": 50000
  },
  "createdAt": "2026-03-31T12:00:00.000Z",
  "updatedAt": "2026-03-31T12:00:00.000Z"
}
```

#### Error Responses

**404 Not Found**

```json
{
  "error": "Project not found",
  "code": "NOT_FOUND"
}
```

**403 Forbidden** - User doesn't own the project

```json
{
  "error": "Forbidden",
  "code": "FORBIDDEN"
}
```

---

### 3. Update Form5W2H Project

**PUT** `/projects/:id`

Update Form5W2H data for an existing project. Partial updates are supported.

#### URL Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Project UUID |

#### Request Body (all fields optional)

```json
{
  "what": "Updated description",
  "why": "Updated reason",
  "startDate": "2026-04-15",
  "endDate": "2026-05-15",
  "where": "New location",
  "who": ["CEO", "CTO"],
  "how": "New approach",
  "howMuch": 60000
}
```

#### Response (200 OK)

```json
{
  "id": "proj-uuid",
  "userId": "user-uuid",
  "name": "Project Name",
  "data": {
    "what": "Updated description",
    "why": "Updated reason",
    "startDate": "2026-04-15T00:00:00.000Z",
    "endDate": "2026-05-15T00:00:00.000Z",
    "where": "New location",
    "who": ["CEO", "CTO"],
    "how": "New approach",
    "howMuch": 60000
  },
  "createdAt": "2026-03-31T12:00:00.000Z",
  "updatedAt": "2026-03-31T12:30:00.000Z"
}
```

#### Error Responses

Same as GET endpoint (400, 401, 403, 404)

---

### 4. Delete Form5W2H Project

**DELETE** `/projects/:id`

Delete a Form5W2H project permanently.

#### URL Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Project UUID |

#### Response (204 No Content)

No response body.

#### Error Responses

**404 Not Found**

```json
{
  "error": "Project not found",
  "code": "NOT_FOUND"
}
```

**403 Forbidden**

```json
{
  "error": "Forbidden",
  "code": "FORBIDDEN"
}
```

---

## Examples

### Create a Project

```bash
curl -X POST http://localhost:3001/api/projects/5w2h \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Website Redesign Project",
    "what": "Redesign the company website with modern UI/UX",
    "why": "Improve user engagement and conversion rates",
    "startDate": "2026-04-01",
    "endDate": "2026-06-30",
    "where": "Remote/Cloud",
    "who": ["CEO", "CTO", "PM", "Sales Manager"],
    "how": "Agile methodology with 2-week sprints",
    "howMuch": 150000
  }'
```

### Get a Project

```bash
curl -X GET http://localhost:3001/api/projects/proj-uuid \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

### Update a Project

```bash
curl -X PUT http://localhost:3001/api/projects/proj-uuid \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "howMuch": 175000,
    "endDate": "2026-07-15"
  }'
```

### Delete a Project

```bash
curl -X DELETE http://localhost:3001/api/projects/proj-uuid \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

---

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid JWT token |
| `FORBIDDEN` | 403 | User doesn't have access to resource |
| `NOT_FOUND` | 404 | Project doesn't exist |
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `CREATE_ERROR` | 500 | Failed to create project |
| `FETCH_ERROR` | 500 | Failed to retrieve project |
| `UPDATE_ERROR` | 500 | Failed to update project |
| `DELETE_ERROR` | 500 | Failed to delete project |

---

## Rate Limiting

- **100 requests per minute per user** (enforced by auth middleware)
- **Payload size limit:** 10KB

---

## Data Validation

### Date Validation

- Dates must be in ISO 8601 format: `YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ss.SSSZ`
- `endDate` must be >= `startDate`

### Text Fields

- Whitespace is automatically trimmed
- Special characters are preserved

### Currency Fields

- Stored as decimal (USD)
- Maximum value: $999,999,999.99
- Must be positive

---

## Database Storage

Projects are stored in PostgreSQL with the following structure:

```sql
-- Projects table
projects
├── id (UUID, primary key)
├── userId (UUID, foreign key)
├── name (VARCHAR 255)
├── status (SETUP, PLANNING, EXECUTION, etc.)
├── createdAt (TIMESTAMPTZ)
└── updatedAt (TIMESTAMPTZ)

-- Project Metadata table (contains 5W2H fields)
project_metadata
├── id (UUID, primary key)
├── projectId (UUID, foreign key)
├── what (TEXT)
├── why (TEXT)
├── when_start (TIMESTAMP)
├── when_end (TIMESTAMP)
├── where_location (VARCHAR 255)
├── who_stakeholders (TEXT[], JSON array)
├── how_approach (TEXT)
├── how_much_budget (DECIMAL 12,2)
├── createdAt (TIMESTAMPTZ)
└── updatedAt (TIMESTAMPTZ)
```

Row Level Security (RLS) ensures users can only access their own projects.

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- Project IDs are UUIDs (auto-generated)
- Files are not stored in this API (see Story 2.2 for document generation)
- No rate limiting enforcement yet (planned for production)
