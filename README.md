# SGP - AI-Powered Project Management System

An intelligent project management platform leveraging AI-driven insights for team collaboration, task automation, and predictive project analytics.

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- PostgreSQL 15+ (or use Docker)
- Git

### Local Development

```bash
# Clone repository
git clone https://github.com/your-org/sgp.git
cd sgp

# Start services with Docker Compose
docker-compose up -d

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Setup database (backend)
cd ../backend
npx prisma migrate deploy
npx prisma db seed

# Start development servers
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Using Docker Compose (Production-like)

```bash
docker-compose up

# Access services:
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001
# PostgreSQL: localhost:5432
```

## Project Structure

```
sgp/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── auth/              # Authentication & authorization
│   │   ├── projects/          # Project management
│   │   ├── tasks/             # Task & subtask management
│   │   ├── users/             # User profiles & teams
│   │   └── middleware/        # Express middleware
│   ├── prisma/                # Database schema & migrations
│   ├── tests/                 # Unit & integration tests
│   ├── Dockerfile             # Container definition
│   ├── package.json
│   └── README.md              # Backend docs
│
├── frontend/                   # React application (in development)
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── package.json
│   └── README.md              # Frontend docs
│
├── docs/                      # Project documentation
│   ├── architecture/          # System architecture diagrams
│   ├── database/              # Database schema & ERD
│   ├── api/                   # API specification
│   ├── ux/                    # UX design & wireframes
│   ├── prd/                   # Product requirements
│   ├── sprints/               # Sprint planning & reviews
│   └── deployment/            # Deployment guides
│
├── docker-compose.yml         # Multi-container configuration
├── .gitignore
├── LICENSE                    # MIT License
└── .github/
    └── workflows/             # GitHub Actions CI/CD
        ├── ci.yml             # Backend tests
        ├── frontend-ci.yml    # Frontend tests
        └── deploy.yml         # Docker build & publish
```

## Development Workflow

### Branches

- **`main`** - Production-ready code (protected branch)
- **`develop`** - Integration branch for next release
- **`feature/*`** - Feature branches from `develop`
- **`bugfix/*`** - Bug fix branches from `develop`
- **`hotfix/*`** - Critical fixes from `main`

### Pull Request Process

1. Create feature branch: `git checkout -b feature/your-feature develop`
2. Make changes, commit with conventional commits: `feat:`, `fix:`, `docs:`, `test:`
3. Push to GitHub: `git push origin feature/your-feature`
4. Create PR against `develop`
5. Ensure CI/CD passes (tests, lint, build)
6. Request code review
7. Merge after approval

### Conventional Commits

```bash
feat: add new feature
fix: fix a bug
docs: documentation changes
test: add or update tests
chore: build, dependencies, etc.
refactor: code reorganization
perf: performance improvements
```

## Running Tests

### Backend

```bash
cd backend

# Run all tests
npm test

# Run specific test file
npm test -- users.test.ts

# Run with coverage
npm test -- --coverage

# Run linter
npm run lint

# Type checking
npm run typecheck
```

### Frontend

```bash
cd frontend

# Run all tests
npm test

# Run linter
npm run lint

# Build for production
npm run build
```

## CI/CD Pipeline

Automated workflows on GitHub Actions:

- **Backend CI** (`ci.yml`): Runs on push/PR to any branch
  - Install dependencies
  - Run migrations
  - Linter check
  - Unit tests
  - Docker build

- **Frontend CI** (`frontend-ci.yml`): Runs on push/PR to any branch
  - Install dependencies
  - Linter check
  - Unit tests
  - Build verification
  - Docker build

- **Deploy** (`deploy.yml`): Runs on `main` branch push
  - Build Docker images
  - Push to container registry
  - Deploy to staging/production

## API Documentation

See `docs/api/` for detailed API specifications.

**Quick endpoints:**
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /projects` - List user projects
- `POST /projects` - Create new project
- `GET /projects/:id/tasks` - List project tasks
- `POST /projects/:id/tasks` - Create task

Full API docs: [OpenAPI Spec](./docs/api/openapi.yaml)

## Team

| Role | Name | Responsibilities |
|------|------|------------------|
| **Scrum Master** | River | Sprint planning, ceremonies, impediment removal |
| **Backend Dev** | Dex | API implementation, database design |
| **Frontend Dev** | Dex | React components, UI implementation |
| **QA Lead** | Quinn | Test strategy, quality assurance |
| **DevOps** | Gage | CI/CD, infrastructure, deployments |
| **Product Manager** | Morgan | Requirements, roadmap, stakeholder alignment |

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on:
- Code style and standards
- PR review process
- Commit conventions
- Development setup
- Common issues and solutions

## Database

PostgreSQL 15+

**Key tables:**
- `users` - User accounts and profiles
- `projects` - Project metadata
- `tasks` - Project tasks and subtasks
- `project_members` - Team membership
- `audit_log` - Activity tracking

See [docs/database/](./docs/database/) for schema details.

## Deployment

### Docker

```bash
# Build images
docker build -t sgp-backend:latest ./backend
docker build -t sgp-frontend:latest ./frontend

# Run containers
docker run -d --name sgp-backend -p 3001:3001 sgp-backend:latest
docker run -d --name sgp-frontend -p 3000:3000 sgp-frontend:latest
```

### Production Deployment

See [docs/deployment/](./docs/deployment/) for:
- Environment configuration
- Kubernetes manifests
- Database migrations
- Monitoring setup

## Support & Issues

- **Report bugs**: GitHub Issues (with `bug` label)
- **Request features**: GitHub Discussions
- **Documentation**: See `docs/` folder
- **Architecture questions**: See `docs/architecture/`

## License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for release notes and version history.

---

**Last Updated**: March 30, 2026
**Maintainers**: Gage (DevOps), Morgan (PM)
