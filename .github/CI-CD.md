# CI/CD Pipeline Documentation

Complete guide to SGP's GitHub Actions workflows.

## Overview

Three automated workflows ensure code quality and deployment:

| Workflow | Trigger | Purpose | Branches |
|----------|---------|---------|----------|
| **Backend CI** | push, pull_request | Test backend code | all |
| **Frontend CI** | push, pull_request | Test frontend code | all |
| **Build & Deploy** | push on main/develop | Build images, deploy | main, develop |

## Workflow Details

### 1. Backend CI (`.github/workflows/backend-ci.yml`)

Runs on every push and PR affecting backend code.

#### Jobs

**test**
- Install dependencies
- Generate Prisma client
- Run database migrations
- Execute linter
- Type checking
- Run unit tests with coverage
- Build Docker image

**lint-check**
- Code formatting validation
- Prettier check

**security-check**
- NPM audit for vulnerabilities
- Dependency scanning

**type-coverage**
- TypeScript type coverage validation
- Minimum 85% threshold

#### Configuration

```yaml
on:
  push:
    branches: [ main, develop, 'feature/**', 'bugfix/**' ]
    paths:
      - 'backend/**'
  pull_request:
    branches: [ main, develop ]
    paths:
      - 'backend/**'
```

Only runs when `backend/` files change (optimization).

### 2. Frontend CI (`.github/workflows/frontend-ci.yml`)

Runs on every push and PR affecting frontend code.

#### Jobs

**test**
- Install dependencies
- Linting
- Type checking
- Unit tests with coverage
- Build application
- Docker image build

**lint-check**
- Code formatting validation

**security-check**
- NPM audit
- Vulnerability scanning

**accessibility-check**
- Accessibility rules validation
- ESLint jsx-a11y plugin

### 3. Build & Deploy (`.github/workflows/deploy.yml`)

Automatically builds and pushes Docker images on main/develop pushes.

#### Jobs

**build-backend**
- Multi-stage Docker build
- Push to GitHub Container Registry
- Image tags: `branch-sha`, `latest` (for main/develop)

**build-frontend**
- Multi-stage Docker build
- Push to GitHub Container Registry

**deploy-staging** (on develop push)
- Deployment to staging environment
- Requires `DEPLOY_KEY_STAGING`, `DEPLOY_HOST_STAGING`, etc.

**deploy-production** (on main push)
- Deployment to production environment
- Requires production secrets

**notify**
- Slack notification
- Build status updates

## Status Checks

### Required for PR Merge

All of these must pass before merging to main/develop:

1. Backend CI (all jobs)
2. Frontend CI (all jobs)
3. Build & Deploy (image builds)

### Viewing Check Status

**On PR:**
```
✓ Backend CI — Passed
✓ Frontend CI — Passed
✓ Build & Deploy — Passed
```

**In GitHub UI:**
Settings → Branch protection rules → Require status checks

## Environment Variables

### Backend

```
DATABASE_URL         # PostgreSQL connection
NODE_ENV            # development/test/production
JWT_SECRET          # JWT signing key
OPENAI_API_KEY      # LLM API key
PORT                # Server port (3001)
LOG_LEVEL           # debug/info/warn/error
```

### Frontend

```
REACT_APP_API_URL   # Backend API URL
REACT_APP_ENV       # development/production
```

## Secrets Required

Add these to GitHub repository settings:

```
GITHUB_TOKEN        # Automatic (for registry auth)
DEPLOY_KEY_STAGING  # SSH key for staging
DEPLOY_HOST_STAGING # Staging server IP
DEPLOY_USER_STAGING # SSH user for staging
DEPLOY_KEY_PROD     # SSH key for production
DEPLOY_HOST_PROD    # Production server IP
DEPLOY_USER_PROD    # SSH user for production
SLACK_WEBHOOK       # Slack notifications (optional)
```

Setup: Settings → Secrets and variables → Actions

## Troubleshooting

### Workflow Failed

**Steps:**
1. Click on failed workflow run
2. Expand failed job
3. Review error output
4. Common issues below

### Common Issues

**"Tests failed"**
```bash
# Run tests locally
cd backend && npm test

# Check coverage
npm test -- --coverage

# Fix issues and push
```

**"Linting errors"**
```bash
# Auto-fix
npm run lint -- --fix

# Or manually fix
git add .
git commit -m "style: fix linting issues"
git push
```

**"Docker build failed"**
```bash
# Build locally
docker build -t sgp-backend:test ./backend

# Check Dockerfile
cat backend/Dockerfile

# View logs
docker logs <container-id>
```

**"Type checking failed"**
```bash
# Check types locally
npm run typecheck

# Fix TypeScript errors
# Push fixed code
```

**"Database migration failed"**
```bash
# Check migration file
ls backend/prisma/migrations/

# Test locally
npx prisma migrate dev

# Verify schema.prisma
```

### Rerun Failed Workflow

```bash
# Via GitHub UI:
# 1. Go to failed workflow run
# 2. Click "Re-run failed jobs"

# Via CLI:
gh run rerun <run-id>
```

### View Workflow Logs

```bash
# CLI
gh run view <run-id> --log

# Or in GitHub UI:
# Actions → Select workflow → Click run → View logs
```

## Performance Optimization

### Caching

Workflows use caching to speed up builds:

- Node modules cache (based on `package-lock.json`)
- Docker layer caching
- Codecov cache

### Parallelization

Jobs run in parallel (except dependent jobs):
- Backend CI jobs run together
- Frontend CI jobs run together
- Deploy jobs wait for build jobs

Typical run time: 5-10 minutes

## Best Practices

### For Developers

1. **Run tests locally before pushing**
   ```bash
   npm test
   npm run lint
   npm run typecheck
   ```

2. **Use conventional commits**
   ```bash
   git commit -m "feat: add feature"
   ```

3. **Create feature branches**
   ```bash
   git checkout -b feature/your-feature
   ```

4. **Keep PRs focused**
   - One feature per PR
   - Small, reviewable diffs

### For Code Owners

1. **Require status checks**: Already configured
2. **Require reviews**: Set in branch protection
3. **Dismiss stale reviews**: Enabled
4. **Enforce up-to-date branches**: Enabled

## Monitoring

### GitHub Actions Dashboard

```
https://github.com/your-org/sgp/actions
```

Displays all workflow runs with status.

### Slack Notifications (if configured)

Slack channel receives notifications:
- Workflow started
- Workflow completed (success/failure)
- Deployment status

### Email Notifications

GitHub sends emails for:
- Workflow failures
- Required review notifications
- Action required (manual approval, etc.)

## Maintenance

### Updating Workflows

To modify workflows:

1. Edit `.github/workflows/xxx.yml`
2. Test changes locally with `act` tool
3. Create PR with changes
4. Merge after review

### Updating Actions

Actions use specific versions (security):

```yaml
uses: actions/checkout@v4  # v4 is specific version
```

Update periodically:
```yaml
uses: actions/checkout@v5  # or latest
```

## Limits

### GitHub Actions Quotas

Free tier:
- 2,000 free minutes/month
- After that: $0.25 per minute

Enterprise:
- Unlimited with subscription

### Workflow Timeout

Default: 6 hours per job
Configurable up to 24 hours

Current limit: ~1 hour for build jobs

## Security

### Secret Management

- Secrets are masked in logs
- Use `${{ secrets.SECRET_NAME }}`
- Never print secrets
- Rotate regularly

### Docker Registry Security

- Uses GitHub OIDC token
- No hardcoded credentials
- Automatic registry cleanup

### Code Scanning (Optional)

Can enable:
- CodeQL analysis
- Dependabot alerts
- Secret scanning

## Related Documents

- [SECRETS.md](./SECRETS.md) - Secret management
- [BRANCH_PROTECTION.md](./BRANCH_PROTECTION.md) - Branch rules
- [DEPLOYMENT.md](../DEPLOYMENT.md) - Deployment guide
- [GitHub Actions Docs](https://docs.github.com/en/actions)

---

**Last Updated**: March 30, 2026
**Maintained By**: Gage (DevOps)
