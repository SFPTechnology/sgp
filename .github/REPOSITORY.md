# Repository Guide

Complete reference for the SGP GitHub repository structure and conventions.

## Repository Overview

**Repository Name**: `sgp` or `projeto-1-sgp`
**Description**: AI-Powered Project Management System
**Visibility**: Public/Private (configured during setup)
**License**: MIT

## Key Statistics

- **Language**: TypeScript/JavaScript
- **Backend**: Node.js + Express
- **Frontend**: React
- **Database**: PostgreSQL
- **Infrastructure**: Docker + Docker Compose

## Directory Structure

```
sgp/
├── .github/                          # GitHub configuration
│   ├── workflows/                    # CI/CD pipelines
│   │   ├── backend-ci.yml           # Backend testing & build
│   │   ├── frontend-ci.yml          # Frontend testing & build
│   │   └── deploy.yml               # Docker build & deploy
│   ├── BRANCH_PROTECTION.md         # Branch rules
│   ├── CI-CD.md                     # Pipeline documentation
│   ├── CODEOWNERS                   # Code ownership mapping
│   ├── SECRETS.md                   # Secret management
│   ├── pull_request_template.md     # PR template
│   └── agents/                      # AIOS agent config
│
├── backend/                          # Node.js API
│   ├── src/
│   │   ├── auth/                    # Authentication
│   │   ├── projects/                # Project endpoints
│   │   ├── tasks/                   # Task endpoints
│   │   └── middleware/              # Express middleware
│   ├── prisma/
│   │   ├── schema.prisma            # Database schema
│   │   └── migrations/              # DB migrations
│   ├── tests/                       # Unit tests
│   ├── Dockerfile                   # Container config
│   ├── package.json                 # Dependencies
│   └── README.md                    # Backend docs
│
├── frontend/                         # React app
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── package.json
│   └── README.md
│
├── docs/                            # Project documentation
│   ├── architecture/                # System design
│   ├── database/                    # Schema & ERD
│   ├── api/                         # API specs
│   ├── ux/                          # Design files
│   ├── prd/                         # Product requirements
│   ├── sprints/                     # Sprint plans
│   ├── deployment/                  # Deploy guides
│   └── guides/                      # User guides
│
├── .env.example                     # Environment template
├── .gitignore                       # Ignored files
├── .gitattributes                   # Git attributes
├── docker-compose.yml               # Local stack
├── package.json                     # Root package
├── tsconfig.json                    # TypeScript config
├── README.md                        # Overview
├── QUICKSTART.md                    # Setup guide
├── CONTRIBUTING.md                  # Dev guidelines
├── CHANGELOG.md                     # Version history
├── DEPLOYMENT.md                    # Deploy guide
└── LICENSE                          # MIT License
```

## Branch Strategy

### Protected Branches

| Branch | Protection | Purpose | Owner |
|--------|-----------|---------|-------|
| `main` | Strict | Production | DevOps |
| `develop` | Moderate | Integration | Team |

### Branch Types

```
main/
├── hotfix/bug-description          # Urgent production fixes
│
develop/
├── feature/feature-name            # New features
├── bugfix/bug-description          # Bug fixes
└── refactor/area-name              # Code improvements
```

### Naming Convention

- `feature/user-authentication`
- `bugfix/task-deletion-race-condition`
- `hotfix/critical-security-patch`
- `refactor/simplify-auth-service`

## Pull Request Workflow

### 1. Create Feature Branch
```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature
```

### 2. Make Changes & Commit
```bash
git add .
git commit -m "feat: add cool feature"
git push origin feature/your-feature
```

### 3. Create PR
- Go to GitHub
- Create PR: feature → develop
- Use template from `.github/pull_request_template.md`
- Ensure CI passes

### 4. Code Review
- At least 1 approval required
- Address feedback
- Re-request review

### 5. Merge
- Squash or rebase + merge
- Delete branch
- Close related issues

## Commit Conventions

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `test`: Tests
- `style`: Formatting
- `refactor`: Code changes
- `perf`: Performance
- `chore`: Build/dependencies

### Examples
```bash
git commit -m "feat(auth): implement JWT refresh"
git commit -m "fix(tasks): resolve deletion race condition"
git commit -m "docs(api): update endpoint specs"
```

## Code Quality Standards

### Linting
```bash
npm run lint        # Check code style
npm run lint:fix    # Auto-fix issues
```

**Standards**: ESLint + Prettier

### Type Checking
```bash
npm run typecheck   # TypeScript validation
```

**Minimum Coverage**: 85%

### Testing
```bash
npm test            # Run tests
npm test:coverage   # With coverage report
```

**Minimum Coverage**: 80%

## CI/CD Workflows

### On Every Push
1. Backend CI runs (if backend/* changed)
2. Frontend CI runs (if frontend/* changed)
3. Status checks required for merge

### On PR to develop/main
All CI checks must pass:
- Dependencies install
- Migrations run
- Linting passes
- Type checking passes
- Tests pass (>80% coverage)
- Docker builds successfully

### On Merge to develop
1. Build Docker images
2. Push to container registry
3. Deploy to staging environment (if configured)

### On Merge to main
1. Build Docker images (production tag)
2. Push to container registry
3. Deploy to production (manual approval recommended)

## Secrets & Environment Variables

### Required Secrets
- `GITHUB_TOKEN` (automatic)
- `DEPLOY_KEY_STAGING` (deployment)
- `DEPLOY_HOST_STAGING`
- `DEPLOY_USER_STAGING`
- `DEPLOY_KEY_PROD`
- `DEPLOY_HOST_PROD`
- `DEPLOY_USER_PROD`

Setup: Settings → Secrets and variables → Actions

See `.github/SECRETS.md` for details.

## Code Owners

| Area | Owner | Backup |
|------|-------|--------|
| Backend | @dex-dev | @gage-devops |
| Frontend | @dex-dev | @uma-ux |
| Database | @dara-engineer | @gage-devops |
| DevOps/CI | @gage-devops | — |
| Documentation | @morgan-pm | @river-sm |

See `.github/CODEOWNERS` for details.

## Local Development

### Quick Start
```bash
docker-compose up -d
docker-compose exec backend npx prisma migrate deploy
```

See `QUICKSTART.md` for full setup.

### Common Tasks
```bash
# Install dependencies
npm install

# Run tests
npm test

# Start dev server
npm run dev

# Build for production
npm run build

# Format code
npm run format

# Check linting
npm run lint
```

## Deployment

### Staging
```bash
# Merge to develop
# GitHub Actions automatically deploys
```

### Production
```bash
# 1. Create release PR develop → main
# 2. Get approval
# 3. Merge
# 4. Tag release: v1.2.3
# 5. GitHub Actions deploys
```

See `DEPLOYMENT.md` for details.

## Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview |
| `QUICKSTART.md` | Setup guide |
| `CONTRIBUTING.md` | Dev guidelines |
| `DEPLOYMENT.md` | Deploy guide |
| `CHANGELOG.md` | Release notes |
| `.github/CI-CD.md` | Pipeline docs |
| `.github/SECRETS.md` | Secret management |
| `.github/BRANCH_PROTECTION.md` | Branch rules |
| `backend/README.md` | Backend docs |
| `frontend/README.md` | Frontend docs |
| `docs/**` | Technical documentation |

## Access & Permissions

### Repository Access
- **Admin**: Gage (DevOps)
- **Maintainer**: Dex (Dev Lead), Morgan (PM)
- **Developer**: All team members

### Secret Access
- Only CI/CD workflows
- Admin: Manual secret management

### Deployment
- **DevOps only**: Push to registry
- **DevOps only**: Deploy to production

## Repository Settings

### General
- Visibility: Public/Private
- Default branch: `develop`
- Template repository: No

### Features
- Issues: Enabled
- Discussions: Enabled
- Wiki: Enabled
- Projects: Enabled

### Advanced
- Vulnerability alerts: Enabled
- Dependabot: Enabled
- Auto-merge: Disabled
- Require branches up to date: Yes

## Monitoring & Health

### GitHub Insights
- **Traffic**: Stars, forks, clones
- **Network**: Contributor activity
- **Pulse**: Weekly activity summary
- **Code frequency**: Commits over time

### Actions Dashboard
```
Settings → Actions → General
```

View workflow runs, logs, and statistics.

## Common Tasks

### Add a New Feature
```bash
# 1. Create branch
git checkout -b feature/my-feature develop

# 2. Make changes
# 3. Test locally
npm test && npm run lint

# 4. Commit and push
git commit -m "feat: my feature"
git push origin feature/my-feature

# 5. Create PR on GitHub
# 6. Wait for approval and CI
# 7. Merge
```

### Create a Release
```bash
# 1. Create release branch
git checkout -b release/v1.2.3 develop

# 2. Update version and CHANGELOG
npm version minor

# 3. Create PR and merge to main
# 4. Tag release
git tag -a v1.2.3
git push origin v1.2.3

# 5. GitHub Actions auto-deploys
```

### Fix Critical Bug (Hotfix)
```bash
# 1. Create hotfix branch
git checkout -b hotfix/critical-bug main

# 2. Fix and test
npm test

# 3. Commit and create PR to main
git push origin hotfix/critical-bug

# 4. Merge to main and develop
```

## Troubleshooting

### Workflows Not Running
- Check `.github/workflows/` files exist
- Verify paths filters match changed files
- Check branch protection requirements

### Status Checks Failing
- Run locally: `npm test && npm run lint && npm run typecheck`
- Fix issues
- Push again

### Cannot Push to Protected Branch
- Verify CI passes
- Check approvals (for main branch)
- Ensure branch is up-to-date

## Support

- **Questions**: Ask team in Slack #dev
- **Issues**: Create GitHub Issue
- **Docs**: Check README.md, CONTRIBUTING.md
- **Help**: Reach out to team lead

---

**Last Updated**: March 30, 2026
**Maintained By**: Gage (DevOps), Morgan (PM)
