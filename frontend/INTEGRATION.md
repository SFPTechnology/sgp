# Frontend Integration Guide

## Backend API Integration

### Projeto Service

The `projectService` module handles all communication with the backend API for project operations.

#### CreateProject

**Endpoint:** `POST /api/projects`

**Request Body:**
```typescript
{
  name: string           // 1-255 characters (required)
  description: string    // 1-1000 characters (required)
  objective: string      // 1-1000 characters (required)
}
```

**Response (201 Created):**
```typescript
{
  id: string
  name: string
  description: string
  objective: string
  createdAt: ISO8601
  status: string
}
```

**Error Responses:**
- 400 Bad Request - Validation errors
- 500 Internal Server Error - Server errors

#### Usage Example

```typescript
import { projectService } from '@/services/projectService'

try {
  const result = await projectService.createProject({
    name: 'My Project',
    description: 'Project description',
    objective: 'Project objective'
  })

  console.log('Project created:', result.id)
} catch (error) {
  console.error('Failed to create project:', error.message)
}
```

## Component Integration

### ProjectForm Component

The main form component for creating new projects. It handles:
- Form state management with React Hook Form
- Validation with Zod schemas
- Error display and messages
- Character count tracking
- Loading states
- Success/error notifications

**Props:**
```typescript
interface ProjectFormProps {
  onSuccess?: (projectId: string) => void  // Optional callback after creation
}
```

**Usage:**
```tsx
<ProjectForm onSuccess={(projectId) => {
  // Redirect or handle success
  window.location.href = `/projects/${projectId}/scope`
}} />
```

## Environment Configuration

Set these environment variables in `.env`:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_NAME=SGP
```

## API Error Handling

The service automatically:
1. Catches Axios errors
2. Extracts error messages from API responses
3. Provides user-friendly error messages via toast notifications

Common error scenarios:
- Missing required fields → Validation error from backend
- Name too long → 400 Bad Request
- Server error → 500 Internal Server Error

## Testing the Integration

### Manual Testing

1. Start backend: `npm run dev` (in backend folder)
2. Start frontend: `npm run dev` (in frontend folder)
3. Navigate to `http://localhost:3000`
4. Fill the form and submit
5. Check browser console for API calls in Network tab

### Automated Testing

Run tests to verify API integration:
```bash
npm test
```

## Next Steps

- [ ] Implement Project Scope form (Story 1.2)
- [ ] Add Project list view
- [ ] Implement project edit/delete operations
- [ ] Add authentication/authorization
