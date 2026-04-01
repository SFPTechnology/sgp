# 🚀 Quick Start Guide - SGP Frontend

**Status:** Sprint 1 - Stories 1.1 + 1.2 Implementadas ✅  
**Data:** 2026-03-31

Get SGP running locally in minutes.

## Prerequisites

- **Node.js 18+** (npm)
- **Docker** & **Docker Compose** (para backend + database - opcional)
- **Git**

## Option 1: Docker Compose (Recommended)

Fastest way to get everything running.

### Step 1: Clone & Setup

```bash
# Clone repository
git clone https://github.com/your-org/sgp.git
cd sgp

# Copy environment file
cp .env.example .env
```

### Step 2: Start Services

```bash
# Start all containers (database, backend, frontend)
docker-compose up -d

# Wait 10 seconds for services to be ready
sleep 10

# Check status
docker-compose ps
```

### Step 3: Initialize Database

```bash
# Run database migrations
docker-compose exec backend npx prisma migrate deploy

# Optional: Seed with sample data
docker-compose exec backend npx prisma db seed
```

### Step 4: Access Application

```
Frontend:   http://localhost:3000
Backend:    http://localhost:3001
API Docs:   http://localhost:3001/api/docs
Database:   http://localhost:8080 (Adminer)
```

### Step 5: Verify Setup

```bash
# Check backend health
curl http://localhost:3001/health

# View logs
docker-compose logs -f backend
```

### Useful Docker Commands

```bash
# Stop all services
docker-compose down

# Remove volumes (fresh database)
docker-compose down -v

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Execute commands in container
docker-compose exec backend npm test
docker-compose exec backend npm run lint

# Rebuild images
docker-compose build --no-cache
```

---

## Option 2: Local Node.js Setup

For development without Docker.

### Step 1: Clone Repository

```bash
git clone https://github.com/your-org/sgp.git
cd sgp
```

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Update database URL in .env
# DATABASE_URL=postgresql://postgres:password@localhost:5432/sgp

# Create database
# (Ensure PostgreSQL is running first)

# Run migrations
npx prisma migrate deploy

# Optional: Seed database
npx prisma db seed

# Start development server
npm run dev

# In another terminal, verify:
curl http://localhost:3001/health
```

### Step 3: Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start development server
npm start

# Opens browser at http://localhost:3000
```

### Step 4: Run Tests

```bash
# Backend tests
cd ../backend
npm test
npm run lint
npm run typecheck

# Frontend tests
cd ../frontend
npm test
npm run lint
```

---

## Troubleshooting

### Docker Issues

**"Port 3001 already in use"**
```bash
# Find what's using the port
lsof -i :3001
# Kill the process
kill -9 <PID>

# Or use different port in .env
PORT=3002
```

**"Can't connect to database"**
```bash
# Check PostgreSQL is running
docker-compose ps db

# View database logs
docker-compose logs db

# Restart database
docker-compose restart db
```

**"npm install fails"**
```bash
# Clear cache and reinstall
docker-compose down
docker volume prune
docker-compose up --build
```

### Local Setup Issues

**"psql: command not found"**
- PostgreSQL not installed
- Add PostgreSQL to PATH
- Or use `brew install postgresql`

**"Port 5432 already in use"**
```bash
# Find process using port
lsof -i :5432
# Kill or start PostgreSQL service
```

**"Database connection failed"**
```bash
# Check PostgreSQL is running
pg_isready

# Verify connection string
echo $DATABASE_URL

# Test connection
psql -U postgres
```

### Common Errors

**"ENOENT: no such file or directory, open '.env'"**
```bash
cp .env.example .env
```

**"Cannot find module"**
```bash
npm install
npm ci --legacy-peer-deps  # If issues persist
```

**"Port already in use"**
```bash
# Kill existing process or change port in .env
```

---

## Development Workflow

### Create a Feature Branch

```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/your-feature

# Make changes, test, commit
git add .
git commit -m "feat: add cool feature"
git push origin feature/your-feature

# Create Pull Request on GitHub
```

### Run Tests Before Pushing

```bash
# Backend
cd backend
npm test
npm run lint
npm run typecheck

# Frontend
cd frontend
npm test
npm run lint

# Then push
git push origin feature/your-feature
```

### Commit Message Format

```
feat: add new feature
fix: fix a bug
docs: update documentation
test: add tests
chore: build/dependencies changes
refactor: code reorganization
perf: performance improvements
```

---

## Next Steps

1. **Read the docs**: Check [README.md](./README.md) for overview
2. **Setup Git**: See [CONTRIBUTING.md](./CONTRIBUTING.md) for workflow
3. **Explore code**: Backend in `./backend/src`, Frontend in `./frontend/src`
4. **Join team**: Slack channel #dev or #general
5. **Find tasks**: Check GitHub Issues or task board

---

## Useful Resources

- **Backend README**: [`backend/README.md`](./backend/README.md)
- **Contributing Guide**: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- **API Documentation**: [`docs/api/`](./docs/api/)
- **Architecture**: [`docs/architecture/`](./docs/architecture/)
- **Database Schema**: [`docs/database/`](./docs/database/)

---

## Getting Help

- **Questions**: Post in #dev-help Slack channel
- **Bugs**: Create GitHub Issue with `bug` label
- **Docs**: Check README.md or CONTRIBUTING.md
- **Code Reviews**: See CONTRIBUTING.md for PR process

---

**Happy coding!** 🚀

Last Updated: March 30, 2026
