# Contributing to SGP

Thank you for contributing to the AI-Powered Project Management System! This document provides guidelines and instructions for developers, QA, and DevOps team members.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Report issues respectfully

## Getting Started

### 1. Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/your-org/sgp.git
cd sgp

# Create feature branch
git checkout -b feature/your-feature develop

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Local Development

**Backend:**
```bash
cd backend

# Start development server
npm run dev

# Database migrations
npx prisma migrate dev

# Run tests
npm test

# Lint code
npm run lint
```

**Frontend:**
```bash
cd frontend

# Start development server
npm run dev

# Run tests
npm test

# Lint code
npm run lint
```

## Commit Guidelines

### Conventional Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style (formatting, semicolons)
- `refactor` - Code refactoring
- `perf` - Performance optimization
- `test` - Adding/updating tests
- `chore` - Build, dependencies, tooling

**Examples:**
```bash
git commit -m "feat(auth): add JWT token refresh mechanism"
git commit -m "fix(tasks): resolve task deletion race condition"
git commit -m "docs(api): update endpoint documentation"
```

### Commit Message Best Practices

- Use imperative mood ("add feature" not "added feature")
- Keep subject line under 50 characters
- Reference issues when relevant: "Closes #123"
- Include context in body for complex changes

## Pull Request Process

### Before Creating PR

1. **Update your branch** with latest `develop`:
   ```bash
   git fetch origin
   git rebase origin/develop
   ```

2. **Run all tests locally**:
   ```bash
   npm test
   npm run lint
   npm run typecheck
   ```

3. **Ensure no console errors** in development

### PR Template

```markdown
## Description
Brief description of changes and why they're needed.

## Related Issues
Closes #123

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe testing approach:
- Unit tests added
- Manual testing on localhost
- Coverage maintained above 80%

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No new warnings generated
- [ ] Changes don't break existing functionality
```

### PR Review Criteria

**Code Quality:**
- Clear, readable code
- Follows project conventions
- Proper error handling
- No duplicate code

**Testing:**
- Unit tests for new features
- Edge cases covered
- Tests pass locally and in CI

**Documentation:**
- Code comments for complex logic
- README updated if needed
- API docs updated if applicable

**Performance:**
- No performance regressions
- Efficient database queries
- Reasonable bundle size

## Code Style Guide

### TypeScript

```typescript
// Use explicit types
const userId: string = user.id;

// Use interfaces for object shapes
interface User {
  id: string;
  name: string;
  email: string;
}

// Use async/await over promises
async function fetchUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}

// Use const for non-reassigned variables
const maxRetries = 3;
let currentRetry = 0;

// Use arrow functions for callbacks
const items = data.map((item) => item.name);

// Use destructuring
const { name, email } = user;
```

### React Components

```typescript
// Use functional components with hooks
interface UserCardProps {
  userId: string;
  onDelete?: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ userId, onDelete }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId).then((data) => {
      setUser(data);
      setLoading(false);
    });
  }, [userId]);

  if (loading) return <LoadingSpinner />;
  if (!user) return <ErrorMessage message="User not found" />;

  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      {onDelete && <button onClick={onDelete}>Delete</button>}
    </div>
  );
};
```

### Naming Conventions

- **Files**: `kebab-case` (auth-service.ts)
- **Components**: `PascalCase` (UserCard.tsx)
- **Functions**: `camelCase` (fetchUser)
- **Constants**: `UPPER_SNAKE_CASE` (MAX_RETRIES)
- **Private methods**: prefix with `_` (_handleError)

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run specific file
npm test -- users.test.ts

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

### Test Structure

```typescript
describe('UserService', () => {
  describe('getUser', () => {
    it('should return user by ID', async () => {
      const user = await userService.getUser('123');
      expect(user.id).toBe('123');
    });

    it('should throw error for non-existent user', async () => {
      await expect(userService.getUser('invalid')).rejects.toThrow();
    });
  });
});
```

## Database Changes

### Migrations

```bash
cd backend

# Create new migration
npx prisma migrate dev --name add_user_roles

# Deploy migrations (production)
npx prisma migrate deploy

# Reset database (dev only)
npx prisma migrate reset
```

### Schema Changes

1. Update `prisma/schema.prisma`
2. Create migration: `npx prisma migrate dev --name descriptive_name`
3. Test migrations locally
4. Commit both schema and migration files

## Git Workflow

### Feature Branch

```bash
# Create from develop
git checkout develop
git pull origin develop
git checkout -b feature/your-feature

# Make changes, commit, push
git push origin feature/your-feature

# Create PR on GitHub
```

### Hotfix Branch

```bash
# Create from main for critical fixes
git checkout main
git pull origin main
git checkout -b hotfix/bug-description

# Fix, test, commit
# Create PR against main
```

### Branch Naming

- `feature/user-authentication`
- `bugfix/task-deletion-race-condition`
- `hotfix/critical-security-patch`
- `refactor/simplify-auth-service`

## CI/CD Pipeline

### What Runs on Each Push

1. **Lint check**: Code style validation
2. **Type check**: TypeScript compilation
3. **Unit tests**: All test suites
4. **Coverage check**: Maintain coverage threshold
5. **Docker build**: Container image build
6. **Deploy (main only)**: Production deployment

### Common CI Failures

**Linting errors:**
```bash
npm run lint -- --fix
git add .
git commit -m "style: fix linting issues"
git push
```

**Type errors:**
```bash
npm run typecheck
# Fix reported issues
git commit -m "fix: resolve TypeScript errors"
git push
```

**Test failures:**
```bash
npm test
# Fix failing tests or update snapshots
npm test -- -u
git commit -m "test: update test snapshots"
git push
```

## Issue Reporting

### Bug Reports

Include:
- Clear title
- Step-by-step reproduction
- Expected vs actual behavior
- Screenshots/logs if applicable
- Environment info (OS, Node version, etc.)

### Feature Requests

Include:
- Clear description of desired feature
- Use cases and benefits
- Acceptance criteria
- Acceptance criteria
- Potential implementation approaches

## Documentation

### Code Comments

```typescript
// Good: explains WHY, not WHAT
// We cache user permissions for 5 minutes to reduce database load
const PERMISSION_CACHE_TTL = 5 * 60 * 1000;

// Bad: restates the obvious
// Set the variable to 5 minutes
const PERMISSION_CACHE_TTL = 5 * 60 * 1000;
```

### README Updates

Update `backend/README.md` and `frontend/README.md` for:
- New dependencies
- New configuration options
- Changed development workflow
- New major features

### API Documentation

Update `docs/api/` when:
- Adding new endpoints
- Changing response format
- Adding new query parameters
- Changing authentication requirements

## Questions?

- **Development questions**: Reach out to Dex
- **Architecture questions**: Ask Aria (Architect)
- **DevOps/Infrastructure**: Contact Gage
- **Product/Requirements**: Talk to Morgan (PM)

---

Happy coding! Thanks for contributing to SGP.
