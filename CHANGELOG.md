# Changelog

All notable changes to SGP (AI-Powered Project Management System) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- GitHub repository initialization
- CI/CD pipeline setup with GitHub Actions
- Backend Phase 1: Authentication API and database schema
- Frontend Phase 1: Project structure and component setup (in progress)
- Docker configuration for backend and frontend
- Documentation structure (architecture, database, API specs)

### Changed
- N/A

### Deprecated
- N/A

### Removed
- N/A

### Fixed
- N/A

### Security
- N/A

## [0.1.0] - 2026-03-30

### Added
- Initial project setup
- Core infrastructure
  - PostgreSQL database
  - Node.js backend server
  - React frontend application
  - Docker containerization
  - GitHub Actions workflows

- Backend features:
  - User authentication (JWT-based)
  - Project management endpoints
  - Task management system
  - Database schema with Prisma ORM
  - Input validation and error handling
  - Comprehensive test suite

- Development tools:
  - ESLint for code quality
  - Jest for unit testing
  - TypeScript for type safety
  - Prettier for code formatting
  - Docker for consistent environments

- Documentation:
  - README.md with quick start guide
  - CONTRIBUTING.md with development guidelines
  - API documentation structure
  - Architecture documentation
  - Database schema documentation

- CI/CD:
  - Backend automated tests
  - Frontend automated tests (framework ready)
  - Docker image building
  - Code quality checks
  - Type checking automation

---

## Release Notes

### v0.1.0 (Initial Release)

**Highlights:**
- Full backend authentication system
- Project and task management APIs
- PostgreSQL database with schema
- GitHub Actions CI/CD pipeline
- Docker containerization
- Comprehensive documentation

**What's Next:**
- Frontend Phase 1 completion (Q2 2026)
- LLM integration for AI-powered insights
- Advanced task scheduling
- Team collaboration features
- Real-time notifications

---

## Versioning Scheme

This project uses Semantic Versioning:
- **MAJOR** version for incompatible API changes
- **MINOR** version for backward-compatible new features
- **PATCH** version for backward-compatible bug fixes

Example: `v1.2.3`
- 1 = Major version
- 2 = Minor version (new features)
- 3 = Patch version (bug fixes)

## Release Schedule

- **Sprint releases**: Every 2 weeks to `develop` branch
- **Production releases**: Monthly to `main` branch
- **Hotfixes**: As needed to `main` branch

## How to Report Changes

When making commits, use conventional commit messages:

```
feat(scope): description          # New feature
fix(scope): description           # Bug fix
docs(scope): description          # Documentation
test(scope): description          # Tests
chore(scope): description         # Build/dependencies
refactor(scope): description      # Code reorganization
perf(scope): description          # Performance
```

Example:
```
feat(auth): implement JWT token refresh mechanism
Implements automatic token refresh to improve UX.
Closes #123
```

## Backlog for Future Releases

### v0.2.0 (Q2 2026)
- [ ] Frontend Phase 1 completion
- [ ] Real-time notifications
- [ ] Team collaboration features
- [ ] Advanced project templates

### v0.3.0 (Q3 2026)
- [ ] LLM integration
- [ ] AI-powered task suggestions
- [ ] Predictive analytics
- [ ] Advanced reporting

### v1.0.0 (Q4 2026)
- [ ] Production-ready release
- [ ] Mobile app support
- [ ] Enterprise features
- [ ] Advanced security features

---

**Last Updated**: March 30, 2026
**Maintained By**: Morgan (PM), River (SM)
