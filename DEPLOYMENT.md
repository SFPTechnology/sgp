# Deployment Guide

Complete guide for deploying SGP to different environments.

## Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing locally: `npm test`
- [ ] Linting passes: `npm run lint`
- [ ] Type checking passes: `npm run typecheck`
- [ ] No console warnings or errors
- [ ] Code review approved

### CI/CD Pipeline
- [ ] GitHub Actions workflows passing
- [ ] Docker builds completing successfully
- [ ] No security vulnerabilities in dependencies

### Documentation
- [ ] README.md updated
- [ ] CHANGELOG.md updated with release notes
- [ ] API documentation current
- [ ] Database migration scripts tested

## Local Development

### With Docker Compose

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Update .env with your values
# nano .env

# 3. Start all services
docker-compose up -d

# 4. Check status
docker-compose ps

# 5. View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Without Docker

```bash
# Backend
cd backend
npm install
npx prisma migrate deploy
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm start
```

## Staging Deployment

### Prerequisites
- SSH access to staging server
- Staging environment variables configured
- Database backups enabled

### Steps

```bash
# 1. Push to develop branch
git checkout develop
git merge --no-ff feature/your-feature
git push origin develop

# 2. GitHub Actions automatically:
#    - Runs tests
#    - Builds Docker images
#    - Pushes to registry
#    - Deploys to staging (if configured)

# 3. Run smoke tests
./scripts/smoke-tests.sh staging

# 4. Verify in browser
# Frontend: https://staging.sgp.local
# API: https://staging-api.sgp.local
```

## Production Deployment

### Release Process

```bash
# 1. Create release branch
git checkout -b release/v1.2.3 develop

# 2. Update version numbers
npm version minor  # or patch/major

# 3. Update CHANGELOG
# Add release notes

# 4. Create PR to main
git push origin release/v1.2.3
# Create PR via GitHub UI

# 5. After approval and merge:
git checkout main
git pull origin main

# 6. Create tag
git tag -a v1.2.3 -m "Release v1.2.3"
git push origin v1.2.3

# 7. GitHub Actions automatically:
#    - Builds production Docker images
#    - Pushes to registry
#    - Deploys to production
```

### Manual Production Deployment

```bash
# SSH to production server
ssh deploy@production.sgp.local

# Pull latest images
docker pull ghcr.io/your-org/sgp-backend:v1.2.3
docker pull ghcr.io/your-org/sgp-frontend:v1.2.3

# Stop current services
docker-compose down

# Update docker-compose.yml with new image tags
# Run migrations
docker-compose run backend npx prisma migrate deploy

# Start new services
docker-compose up -d

# Verify deployment
docker-compose ps
curl https://api.sgp.local/health
```

## Database Migrations

### Creating Migrations

```bash
cd backend

# Create new migration
npx prisma migrate dev --name add_user_roles

# This creates:
# - Migration file in prisma/migrations/
# - Updates prisma/schema.prisma
# - Applies migration to dev database
```

### Deploying Migrations

```bash
# In Docker container
docker-compose exec backend npx prisma migrate deploy

# Manually on server
npx prisma migrate deploy --skip-generate
```

### Rollback (Emergency Only)

```bash
# This requires manual SQL or prisma reset
# See prisma documentation for safe rollback procedures
```

## Monitoring & Health Checks

### Health Endpoints

```bash
# Backend health check
curl http://localhost:3001/health

# Expected response:
# { "status": "ok", "timestamp": "2026-03-30T12:00:00Z" }
```

### Log Monitoring

```bash
# View backend logs
docker-compose logs -f backend

# View frontend logs
docker-compose logs -f frontend

# View database logs
docker-compose logs -f db
```

### Performance Monitoring

```bash
# Check container resource usage
docker stats

# View application metrics
# Endpoints: /metrics, /health/detailed
```

## Troubleshooting

### Docker Issues

**Container won't start:**
```bash
# Check logs
docker-compose logs backend

# Verify environment variables
docker-compose config | grep -A 20 "backend:"

# Rebuild image
docker-compose build --no-cache backend
```

**Database connection failed:**
```bash
# Check PostgreSQL is running
docker-compose ps db

# Test connection
docker-compose exec db psql -U postgres -c "SELECT 1"

# Check environment variables
echo $DATABASE_URL
```

### Migration Issues

**Migration fails:**
```bash
# Check current migration status
docker-compose exec backend npx prisma migrate status

# View migration history
docker-compose exec backend npx prisma migrate resolve

# Rollback if needed (careful!)
# Contact DevOps team
```

## Backup & Recovery

### Database Backup

```bash
# Manual backup
docker-compose exec db pg_dump -U postgres sgp > backup-$(date +%Y%m%d).sql

# Automated backups (configure cron)
0 2 * * * docker-compose exec db pg_dump -U postgres sgp > /backups/sgp-$(date +\%Y\%m\%d).sql
```

### Restore from Backup

```bash
# Restore database
cat backup-20260330.sql | docker-compose exec -T db psql -U postgres sgp

# Or using Docker
docker-compose exec db psql -U postgres sgp < backup-20260330.sql
```

## Environment-Specific Configuration

### Development
- Hot reload enabled
- Debug logging
- Mock data seeding
- Relaxed CORS

### Staging
- Performance testing enabled
- Comprehensive logging
- Real API integrations
- Strict validation

### Production
- Optimized builds
- Error tracking enabled
- Rate limiting active
- HTTPS enforced
- Backup enabled

## Rollback Plan

If deployment fails:

```bash
# 1. Identify issue
docker-compose logs --tail=100 backend

# 2. Revert to previous version
git revert HEAD

# 3. Redeploy
docker-compose down
docker-compose up -d

# 4. Run smoke tests
./scripts/smoke-tests.sh

# 5. Notify team
# Post to #incidents channel
```

## Post-Deployment Verification

- [ ] Frontend loads successfully
- [ ] API endpoints responding
- [ ] Database accessible
- [ ] User authentication works
- [ ] Core workflows functional
- [ ] Performance acceptable
- [ ] No error logs spike
- [ ] Team notified

## Contacts & Escalation

- **DevOps Issues**: @devops (Gage)
- **Backend Issues**: @dev (Dex)
- **Frontend Issues**: @dev (Dex)
- **Database Issues**: @data-engineer (Dara)
- **Emergencies**: On-call rotation

---

**Last Updated**: March 30, 2026
**Maintained By**: Gage (DevOps)
