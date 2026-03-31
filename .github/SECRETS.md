# GitHub Secrets Configuration

This document describes the secrets and environment variables required for GitHub Actions CI/CD pipelines.

## Required Secrets

### For Authentication & Registry Access

**`GITHUB_TOKEN`** (Automatic)
- Used for Docker registry authentication
- Automatically provided by GitHub Actions
- Allows push to ghcr.io (GitHub Container Registry)

### Optional: Docker Registry Secrets

If using external registry (Docker Hub, ECR, etc.):

```bash
# Docker Hub
DOCKER_USERNAME
DOCKER_PASSWORD

# AWS ECR
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_REGION

# Azure Container Registry
AZURE_REGISTRY_USERNAME
AZURE_REGISTRY_PASSWORD
```

### Deployment Secrets (Production)

```bash
# Staging Deployment
DEPLOY_KEY_STAGING         # SSH private key for staging server
DEPLOY_HOST_STAGING        # Staging server IP/hostname
DEPLOY_USER_STAGING        # Deployment user on staging

# Production Deployment
DEPLOY_KEY_PROD            # SSH private key for production server
DEPLOY_HOST_PROD           # Production server IP/hostname
DEPLOY_USER_PROD           # Deployment user on production
```

### Notifications (Optional)

```bash
SLACK_WEBHOOK              # Slack webhook URL for notifications
DISCORD_WEBHOOK            # Discord webhook URL (alternative)
```

### Code Quality & Monitoring

```bash
CODECOV_TOKEN              # For coverage reports
SENTRY_AUTH_TOKEN          # For error tracking
SONAR_TOKEN                # For SonarQube analysis (if used)
```

## How to Add Secrets

### Via GitHub UI

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Enter secret name and value
4. Click **Add secret**

### Via GitHub CLI

```bash
# Create a secret
gh secret set SLACK_WEBHOOK -b "https://hooks.slack.com/services/..."

# List all secrets
gh secret list

# Remove a secret
gh secret delete SLACK_WEBHOOK
```

## Secret Rotation

Secrets should be rotated periodically:

**Monthly:**
- Deploy keys
- API tokens
- Webhook URLs

**Quarterly:**
- Registry credentials
- Database connection strings
- Third-party API keys

## Using Secrets in Workflows

### Basic Usage

```yaml
env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}/sgp-backend

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
```

### Sensitive Secret Handling

```yaml
# Good: Don't print secrets
- name: Deploy
  env:
    DEPLOY_KEY: ${{ secrets.DEPLOY_KEY_PROD }}
  run: |
    # DEPLOY_KEY is masked in logs
    echo "Deploying to production"

# Bad: Avoid in script output
- name: Debug (INSECURE)
  run: echo "Key is ${{ secrets.DEPLOY_KEY }}"  # Don't do this!
```

## Security Best Practices

1. **Minimize Access**: Only grant secrets to workflows that need them
2. **Use Environments**: Different secrets for staging vs production
3. **Rotate Regularly**: Change keys and tokens periodically
4. **Never Commit**: Secrets should never be in code or git history
5. **Audit Access**: Review who has access to secrets
6. **Monitor Changes**: Log all secret modifications

## Environment Secrets

For additional protection, use Environment-specific secrets:

### Setup

1. Go to **Settings** → **Environments**
2. Create environment (e.g., "production", "staging")
3. Add secrets specific to that environment
4. Configure protection rules (require approval, etc.)

### Using Environment Secrets

```yaml
deploy:
  environment:
    name: production
  steps:
    - uses: deploy-action@v1
      with:
        api-key: ${{ secrets.DEPLOY_API_KEY }}
        # This secret is only available in 'production' environment
```

## Troubleshooting

### Secret Not Available in Workflow

1. Check secret name matches exactly (case-sensitive)
2. Verify secret is added to repository (not organization)
3. Ensure workflow file has access to the secret
4. Check if using correct syntax: `${{ secrets.SECRET_NAME }}`

### Secret Accidentally Exposed

1. **Immediately invalidate the secret** (rotate it)
2. Create a new secret with safe value
3. Update workflows to use new secret
4. Scan git history: `git log -p -S "secret-value"`
5. Notify security team if credentials were exposed

### Secrets Not Masked in Logs

GitHub automatically masks known secrets, but:
- Partial values may leak
- Complex values might not be detected
- Use `::add-mask::` for custom masking

```yaml
- name: Mask custom value
  run: |
    echo "::add-mask::${{ secrets.CUSTOM_SECRET }}"
    echo "Secret: ${{ secrets.CUSTOM_SECRET }}"  # Will be masked
```

## Testing Workflows Locally

Use `act` tool to test workflows locally:

```bash
# Install act
brew install act

# Run workflow locally
act -s GITHUB_TOKEN=ghp_xxxx push

# Use secrets from .env file
act -s SLACK_WEBHOOK=https://... push
```

## Reference

- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [GitHub Environments](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)
- [Security Best Practices](https://docs.github.com/en/actions/security-guides)

---

**Last Updated**: March 30, 2026
**Managed By**: Gage (DevOps)
