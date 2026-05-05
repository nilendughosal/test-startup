# Environment Configuration

This project uses environment variables to manage configuration across development, staging, and production environments.

## Environment Files

- `.env.development` - Local development
- `.env.staging` - Staging environment configuration
- `.env.production` - Production environment configuration
- `.env.example` - Template showing all available variables

## Loading Environment Variables

### Development
```bash
# Automatically loaded when running docker-compose up
# Or manually with local npm scripts
```

### Staging / Production
Use AWS Secrets Manager or environment-specific configuration:
```bash
export NODE_ENV=staging
export DATABASE_URL=postgresql://...
docker-compose -f docker-compose.staging.yml up
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development, staging, production |
| `NEXT_PUBLIC_API_URL` | Backend API URL | http://localhost:3001 |
| `PORT` | Server port | 3001 |
| `LOG_LEVEL` | Logging level | debug, info, warn, error |
| `DATABASE_URL` | PostgreSQL connection | postgresql://user:pass@host/db |
| `STRIPE_KEY` | Stripe publishable key | pk_test_... |
| `STRIPE_SECRET` | Stripe secret key | sk_test_... |
| `GITHUB_TOKEN` | GitHub API token | ghp_... |

## Secrets Management

### Development
Secrets can be stored locally in `.env.development` (never commit).

### Staging / Production
Use AWS Secrets Manager:
```bash
aws secretsmanager get-secret-value --secret-id company/staging/db
```

## Docker Environments

### Development
```bash
docker-compose up
```

### Staging
```bash
docker-compose -f docker-compose.staging.yml up
```

### Production
```bash
docker-compose -f docker-compose.production.yml up
```

## Best Practices

1. ✅ Never commit real secrets to git
2. ✅ Use different secrets per environment
3. ✅ Rotate secrets regularly
4. ✅ Use `.env.example` as template
5. ✅ Document all environment variables
6. ❌ Don't log sensitive values
7. ❌ Don't share secrets in chat/email

## Local Development Setup

1. Copy template: `cp .env.example .env.development`
2. Update values for local development
3. Run: `docker-compose up`
4. Tests use temporary database: `company_test`

