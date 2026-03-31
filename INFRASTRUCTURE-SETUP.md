# ⚙️ Project Infrastructure Setup
**Versão:** 1.0 | **Data:** 2026-03-30 | **Status:** Ready to Execute

---

## 📋 Sumário

Configuração completa do ambiente de desenvolvimento: repositório Git, npm packages, Docker, docker-compose, GitHub Actions CI/CD, ESLint, Prettier, variáveis de ambiente.

---

## 📁 Project Structure

```
projeto-sgp/
├─ frontend/                          # React app
│  ├─ public/
│  ├─ src/
│  │  ├─ pages/
│  │  ├─ components/
│  │  ├─ hooks/
│  │  ├─ store/
│  │  ├─ services/
│  │  ├─ styles/
│  │  ├─ App.tsx
│  │  └─ main.tsx
│  ├─ Dockerfile
│  ├─ .dockerignore
│  ├─ package.json
│  ├─ vite.config.ts
│  ├─ tsconfig.json
│  ├─ tailwind.config.js
│  ├─ postcss.config.js
│  ├─ eslint.config.js
│  └─ .env.example
│
├─ backend/                           # Node.js + Express
│  ├─ src/
│  │  ├─ controllers/
│  │  ├─ services/
│  │  ├─ routes/
│  │  ├─ middleware/
│  │  ├─ types/
│  │  ├─ utils/
│  │  ├─ config/
│  │  └─ app.ts
│  ├─ prisma/
│  │  ├─ schema.prisma
│  │  ├─ seed.ts
│  │  └─ migrations/
│  ├─ tests/
│  │  ├─ unit/
│  │  └─ integration/
│  ├─ Dockerfile
│  ├─ .dockerignore
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ eslint.config.js
│  ├─ jest.config.js
│  ├─ .env.example
│  └─ .github/workflows/
│     ├─ ci.yml
│     ├─ deploy.yml
│     └─ test.yml
│
├─ docs/
│  ├─ architecture/
│  │  └─ SGP-ARCHITECTURE.md
│  ├─ database/
│  │  └─ PRISMA-SCHEMA.md
│  ├─ llm/
│  │  └─ PROMPT-TEMPLATES.md
│  ├─ api/
│  │  └─ API-SPECIFICATION.md
│  └─ ux/
│     └─ MOCKUPS-AND-FLOWS.md
│
├─ docker-compose.yml
├─ .env.example
├─ .gitignore
├─ .dockerignore
├─ README.md
├─ CONTRIBUTING.md
├─ LICENSE (MIT)
└─ .github/
   ├─ workflows/
   │  ├─ ci.yml
   │  └─ deploy.yml
   └─ ISSUE_TEMPLATE/
      └─ bug_report.md
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone & Setup

```bash
# Clone repository
git clone https://github.com/yourusername/sgp.git
cd sgp

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

### 2. Environment Variables

**Backend (.env):**
```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@db:5432/sgp"

# OpenAI
OPENAI_API_KEY="sk-your-key-here"
OPENAI_MODEL="gpt-4-turbo-preview"
GPT_MAX_TOKENS=2000
GPT_TEMPERATURE=0.7

# JWT
JWT_SECRET="your-secret-key-change-in-prod"
JWT_EXPIRATION="30d"

# API
NODE_ENV="development"
PORT=3001
API_BASE_URL="http://localhost:3001/v1"

# Frontend
FRONTEND_URL="http://localhost:3000"

# Logging
LOG_LEVEL="debug"
```

**Frontend (.env):**
```bash
VITE_API_BASE_URL="http://localhost:3001/v1"
VITE_APP_NAME="SGP"
```

### 3. Database Setup

```bash
# Navigate to backend
cd backend

# Install Prisma CLI
npm install --save-dev prisma

# Setup PostgreSQL
docker-compose up -d db

# Wait 5 seconds for DB to start
sleep 5

# Run migrations
npx prisma migrate dev --name init

# Seed database (optional)
npm run db:seed

# Generate Prisma Client
npx prisma generate

# Go back to root
cd ..
```

### 4. Start Services

**Option A: Docker Compose (Recommended)**
```bash
# Start all services
docker-compose up

# Backend: http://localhost:3001
# Frontend: http://localhost:3000
# Database: postgresql://localhost:5432/sgp
# Adminer (DB UI): http://localhost:8080
```

**Option B: Manual (for development)**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

Terminal 3 - Database:
```bash
docker-compose up db
# PostgreSQL on localhost:5432
```

---

## 📦 Docker Compose Configuration

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  db:
    image: postgres:15-alpine
    container_name: sgp-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: sgp
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: sgp-api
    environment:
      DATABASE_URL: "postgresql://postgres:postgres@db:5432/sgp"
      NODE_ENV: development
      OPENAI_API_KEY: ${OPENAI_API_KEY}
      JWT_SECRET: ${JWT_SECRET}
      PORT: 3001
    ports:
      - "3001:3001"
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - ./backend/src:/app/src
    command: npm run dev

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: sgp-web
    environment:
      VITE_API_BASE_URL: "http://localhost:3001/v1"
    ports:
      - "3000:3000"
    depends_on:
      - backend
    volumes:
      - ./frontend/src:/app/src
    command: npm run dev

  adminer:
    image: adminer
    container_name: sgp-adminer
    ports:
      - "8080:8080"
    depends_on:
      - db

volumes:
  postgres_data:

networks:
  default:
    name: sgp-network
```

---

## 🐳 Dockerfile (Backend)

**backend/Dockerfile:**
```dockerfile
# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

RUN npm install --save-dev typescript ts-node
RUN npm run build

# Stage 2: Runtime
FROM node:18-alpine

WORKDIR /app

# Copy node_modules from builder
COPY --from=builder /app/node_modules ./node_modules

# Copy built app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY prisma ./prisma

EXPOSE 3001

CMD ["node", "dist/app.js"]
```

**backend/Dockerfile (Development):**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3001

CMD ["npm", "run", "dev"]
```

---

## 🐳 Dockerfile (Frontend)

**frontend/Dockerfile:**
```dockerfile
# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Runtime (Nginx)
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
```

**frontend/nginx.conf:**
```nginx
events {
  worker_connections 1024;
}

http {
  include /etc/nginx/mime.types;
  default_type application/octet-stream;

  server {
    listen 3000;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
      try_files $uri $uri/ /index.html;
    }

    location /api {
      proxy_pass http://backend:3001;
      proxy_http_version 1.1;
      proxy_set_header Upgrade $http_upgrade;
      proxy_set_header Connection 'upgrade';
      proxy_set_header Host $host;
      proxy_cache_bypass $http_upgrade;
    }
  }
}
```

---

## 📦 npm Dependencies

### Backend

**package.json:**
```json
{
  "name": "sgp-backend",
  "version": "1.0.0",
  "description": "SGP - Sistema de Gerenciamento de Projetos API",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/app.ts",
    "build": "tsc",
    "start": "node dist/app.js",
    "lint": "eslint src --ext .ts",
    "lint:fix": "eslint src --ext .ts --fix",
    "format": "prettier --write src",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "db:migrate": "prisma migrate dev",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "express": "^4.18.2",
    "typescript": "^5.0.0",
    "@prisma/client": "^5.0.0",
    "openai": "^4.0.0",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "helmet": "^7.0.0",
    "express-validator": "^7.0.0",
    "zod": "^3.22.0",
    "winston": "^3.10.0",
    "axios": "^1.6.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/node": "^20.0.0",
    "@types/jsonwebtoken": "^9.0.0",
    "@types/jest": "^29.5.0",
    "ts-node": "^10.9.0",
    "tsx": "^3.14.0",
    "jest": "^29.5.0",
    "ts-jest": "^29.1.0",
    "@testing-library/jest-dom": "^6.1.0",
    "supertest": "^6.3.3",
    "@types/supertest": "^2.0.12",
    "prisma": "^5.0.0",
    "eslint": "^8.40.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "prettier": "^3.0.0"
  }
}
```

### Frontend

**package.json:**
```json
{
  "name": "sgp-frontend",
  "version": "1.0.0",
  "description": "SGP - Sistema de Gerenciamento de Projetos UI",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx",
    "lint:fix": "eslint src --ext .ts,.tsx --fix",
    "format": "prettier --write src",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:coverage": "vitest --coverage"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.0",
    "@reduxjs/toolkit": "^1.9.5",
    "react-redux": "^8.1.2",
    "zustand": "^4.4.0",
    "axios": "^1.6.0",
    "react-hook-form": "^7.45.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "@tanstack/react-query": "^4.32.0",
    "lucide-react": "^0.263.0",
    "tailwindcss": "^3.3.0",
    "classnames": "^2.3.2",
    "react-calendar": "^4.2.0",
    "date-fns": "^2.30.0",
    "react-toastify": "^9.1.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.14",
    "@types/react-dom": "^18.2.6",
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.4.0",
    "typescript": "^5.1.0",
    "eslint": "^8.44.0",
    "eslint-plugin-react": "^7.32.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "prettier": "^3.0.0",
    "postcss": "^8.4.24",
    "autoprefixer": "^10.4.14",
    "vitest": "^0.34.0",
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0"
  }
}
```

---

## 🔧 ESLint & Prettier

### Backend ESLint

**backend/eslint.config.js:**
```javascript
export default [
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: "@typescript-eslint/parser"
    },
    plugins: {
      "@typescript-eslint": "@typescript-eslint/eslint-plugin"
    },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-var": "error",
      "prefer-const": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-function-return-types": [
        "warn",
        { allowExpressions: true }
      ]
    }
  }
];
```

### Prettier Configuration

**.prettierrc:**
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "arrowParens": "always"
}
```

---

## 🔄 GitHub Actions CI/CD

### Test Workflow (.github/workflows/test.yml)

```yaml
name: Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15-alpine
        env:
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: sgp_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        working-directory: ./backend
        run: npm ci

      - name: Setup database
        working-directory: ./backend
        run: |
          npx prisma migrate deploy
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/sgp_test

      - name: Run linter
        working-directory: ./backend
        run: npm run lint

      - name: Run tests
        working-directory: ./backend
        run: npm run test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/sgp_test

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./backend/coverage/lcov.info

  frontend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        working-directory: ./frontend
        run: npm ci

      - name: Run linter
        working-directory: ./frontend
        run: npm run lint

      - name: Run tests
        working-directory: ./frontend
        run: npm run test

      - name: Build
        working-directory: ./frontend
        run: npm run build
```

### Deploy Workflow (.github/workflows/deploy.yml)

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Build Docker images
        run: |
          docker build -t sgp-backend:${{ github.sha }} ./backend
          docker build -t sgp-frontend:${{ github.sha }} ./frontend

      - name: Push to container registry
        run: |
          echo ${{ secrets.REGISTRY_PASSWORD }} | docker login -u ${{ secrets.REGISTRY_USERNAME }} --password-stdin
          docker tag sgp-backend:${{ github.sha }} ${{ secrets.REGISTRY_URL }}/sgp-backend:latest
          docker push ${{ secrets.REGISTRY_URL }}/sgp-backend:latest
          docker tag sgp-frontend:${{ github.sha }} ${{ secrets.REGISTRY_URL }}/sgp-frontend:latest
          docker push ${{ secrets.REGISTRY_URL }}/sgp-frontend:latest

      - name: Deploy to production
        run: |
          # Deploy script (Kubernetes, Docker Swarm, or cloud provider)
          echo "Deploying to production..."
```

---

## 📝 .gitignore

```
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Build
dist/
build/
*.tsbuildinfo

# Logs
logs/
*.log
npm-debug.log*

# Testing
coverage/
.nyc_output/

# Prisma
prisma/migrations/

# Cache
.eslintcache
.prettierignore

# Docker
docker-compose.override.yml
```

---

## 📝 .dockerignore

```
node_modules
npm-debug.log
.git
.gitignore
.env
.env.local
.DS_Store
.vscode
.idea
coverage
dist
build
*.log
```

---

## 📚 README.md

```markdown
# SGP - Sistema de Gerenciamento de Projetos

AI-powered project management system that guides PMs through complete project lifecycle.

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+ (or use Docker)
- OpenAI API key

### Local Development

\`\`\`bash
# Clone
git clone https://github.com/your-org/sgp.git
cd sgp

# Setup
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit .env files with your values
# DATABASE_URL, OPENAI_API_KEY, etc.

# Start
docker-compose up
```

**Services:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database Admin: http://localhost:8080

## Project Structure

```
frontend/     - React 18 + TailwindCSS UI
backend/      - Node.js + Express API
docs/         - Documentation
```

## Development

```bash
# Backend
cd backend
npm run dev           # Start dev server
npm run lint          # Check code style
npm run test          # Run tests
npm run db:migrate    # Database migrations
npm run db:studio     # Prisma Studio (http://localhost:5555)

# Frontend
cd frontend
npm run dev           # Start dev server
npm run build         # Build for production
npm run lint          # Check code style
npm run test          # Run tests
```

## Database

```bash
# Migrate
npx prisma migrate dev --name "your-migration-name"

# Seed
npm run db:seed

# Studio (GUI)
npm run db:studio
```

## API Documentation

See `docs/api/API-SPECIFICATION.md` for full OpenAPI spec.

## Architecture

See `docs/architecture/SGP-ARCHITECTURE.md` for system design.

## Contributing

1. Create feature branch: `git checkout -b feature/xyz`
2. Commit changes: `git commit -am 'Add feature'`
3. Push: `git push origin feature/xyz`
4. Open PR

See `CONTRIBUTING.md` for details.

## License

MIT
```

---

## ✅ Setup Checklist

- [ ] Create GitHub repository
- [ ] Clone locally
- [ ] Copy .env files and fill in values
- [ ] Run `npm install` in all directories
- [ ] Start Docker services: `docker-compose up`
- [ ] Run migrations: `npx prisma migrate dev`
- [ ] Check frontend: http://localhost:3000
- [ ] Check backend: http://localhost:3001/api/health
- [ ] Run tests: `npm test`
- [ ] Setup GitHub Actions (copy workflow files)
- [ ] Configure GitHub secrets (OPENAI_API_KEY, etc)

---

## 🚀 Next: Implementation

Once infrastructure is ready:

1. **Backend Phase 1:** Auth + API endpoints
2. **Frontend Phase 1:** Setup React + routing
3. **Integration:** Connect frontend to backend
4. **Testing:** Unit + integration tests

---

**Status:** Ready for setup 🚀
