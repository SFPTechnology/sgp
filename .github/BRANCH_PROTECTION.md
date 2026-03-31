# Branch Protection Configuration

## Overview

This document describes the branch protection rules for SGP repository to ensure code quality, CI/CD integrity, and team collaboration standards.

## Branches Protected

### Main Branch (`main`)

**Purpose**: Production-ready code

**Protection Rules**:
- [ ] Require a pull request before merging
  - Require at least 1 approval
- [ ] Require status checks to pass before merging
  - Backend CI (backend-ci.yml)
  - Frontend CI (frontend-ci.yml)
  - Build & Deploy (deploy.yml)
- [ ] Require branches to be up to date before merging
- [ ] Require code reviews from code owners
- [ ] Require approval of the most recent reviewable push
- [ ] Restrict who can push to matching branches
  - Allow: DevOps (@devops)
  - Allow: Team leads
- [ ] Include administrators in restrictions

**Admin Exceptions**:
- Gage (DevOps) can force push for emergency hotfixes
- Requires post-deployment notification

### Develop Branch (`develop`)

**Purpose**: Integration branch for next release

**Protection Rules**:
- [ ] Require a pull request before merging
  - Require at least 1 approval
- [ ] Require status checks to pass before merging
  - Backend CI
  - Frontend CI
- [ ] Require branches to be up to date before merging
- [ ] Allow force pushes from: Gage (DevOps)

## How to Enable Protection Rules

### Via GitHub UI

1. Go to Settings → Branches
2. Click "Add rule" for each protected branch
3. Configure rules as described above
4. Click "Create"

### Via GitHub CLI

```bash
# Protect main branch
gh api repos/{owner}/{repo}/branches/main/protection \
  --input - << 'EOF'
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["Backend CI", "Frontend CI"]
  },
  "enforce_admins": true,
  "require_code_owner_reviews": true,
  "dismiss_stale_reviews": true,
  "require_linear_history": false,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

## Deployment Flow

### To Develop

```
feature/xxx → PR to develop
            → 1 approval required
            → CI passes
            → Merge to develop
            → Deploy to staging
```

### To Main

```
develop → PR to main (release PR)
        → 2 approvals required
        → All CI passes
        → Merge to main
        → Deploy to production
```

## Code Review Requirements

### Minimum Reviewers

- **feature branches** → 1 reviewer
- **hotfixes** → 1 reviewer + DevOps approval
- **releases** → 2 reviewers minimum

### Review Focus Areas

Reviewers should check:
- Code quality and standards compliance
- Test coverage (>80% required)
- Security vulnerabilities
- Performance implications
- Documentation completeness

## CI/CD Status Checks

### Required Checks

All of these must pass before merging:

1. **Backend CI** (backend-ci.yml)
   - Dependencies installed
   - Database migrations
   - Linting passes
   - Type checking passes
   - Tests pass (>80% coverage)
   - Docker build succeeds

2. **Frontend CI** (frontend-ci.yml)
   - Dependencies installed
   - Linting passes
   - Type checking passes
   - Tests pass (>80% coverage)
   - Build succeeds
   - Docker build succeeds

3. **Build & Deploy** (deploy.yml)
   - Docker images build successfully
   - Images pushed to registry

### Timeout Rules

- Each check: 30 minutes maximum
- Total PR workflow: 1 hour maximum
- If exceeded, re-run workflow or investigate failure

## Dismissing Stale Reviews

When new commits are pushed:
- Previous reviews are automatically dismissed
- New review required for approval
- Exception: Minor formatting/documentation changes

## Admin Override

**When can admins force push to protected branches?**
- Emergency hotfixes (security patches)
- Critical production bugs
- Must notify team immediately

**Process**:
1. Create hotfix branch from main
2. Get approval from team lead
3. Force merge if CI blocked
4. Notify team via Slack/email
5. Post-merge: create issue for investigation

## Protecting Other Branches

### Optional: Release Branches (`release/*`)

```
release/v1.x → Similar protection as main
             → Require 1 approval
             → All CI checks
```

### Optional: Feature Branches (`feature/*`)

Limited protection (informational):
- Require status checks (non-blocking)
- Allow force pushes
- Auto-delete after merge

## Updating Protection Rules

Protection rules can be updated by:
- GitHub Organization Admins
- Repository Admins
- DevOps team (@devops)

**Process for changes**:
1. Propose change in team Slack
2. Get consensus from team leads
3. Update this document
4. Apply changes via GitHub UI/CLI
5. Notify team of new requirements

## Troubleshooting

### "Status check is required but not available"

**Cause**: Check was not run (branch filter didn't match)

**Fix**:
- Ensure you're on correct branch
- Trigger workflow manually
- Wait for workflow to complete

### "This branch is out of date"

**Cause**: Branch needs to be updated with target branch

**Fix**:
```bash
git fetch origin
git rebase origin/develop  # if merging to develop
git push origin feature/xxx --force-with-lease
```

### "Merge blocked by code owner review"

**Cause**: CODEOWNERS file requires specific reviewer

**Fix**: Request review from code owner in PR

---

**Last Updated**: March 30, 2026
**Managed By**: Gage (DevOps)
