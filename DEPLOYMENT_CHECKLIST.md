# Deployment Checklist

Pre-deployment configuration checklist for production environment setup.

## Critical Path Items

### Phase 1: External Account Setup (Human Actions)
- [ ] **[TES-47] AWS Account Creation**
  - Create AWS account at https://aws.amazon.com/
  - Verify email address
  - Configure payment method
  - Set up billing alerts
  - Create IAM users for deployment and development
  - **Output needed**: AWS Account ID, Access Keys (for Terraform)

- [ ] **[TES-48] Vercel Project Setup**
  - Create account at https://vercel.com
  - Import GitHub repository
  - Configure Next.js build settings
  - Set up environment variables
  - **Output needed**: Vercel project URL, deployment URL

### Phase 2: Application Configuration

#### Backend Application Changes

Before deploying to ECS Fargate, update `apps/backend/src/index.ts`:

```typescript
// BEFORE (current development CORS):
res.header('Access-Control-Allow-Origin', 'http://localhost:3000');

// AFTER (production CORS):
const allowedOrigins = process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'];
const origin = req.get('origin');
if (allowedOrigins.includes(origin)) {
  res.header('Access-Control-Allow-Origin', origin);
}
```

Update environment variable configuration:
```typescript
// Add support for environment-specific configuration
const env = process.env.NODE_ENV || 'development';
const config = {
  development: { corsOrigins: ['http://localhost:3000'] },
  staging: { corsOrigins: ['https://staging-app.yourdomain.com'] },
  production: { corsOrigins: ['https://app.yourdomain.com'] }
};
```

**Configuration variables to set in terraform.tfvars:**
```hcl
app_environment_variables = {
  NODE_ENV       = "production"
  LOG_LEVEL      = "info"
  CORS_ORIGINS   = "https://app.yourdomain.com"
  DATABASE_URL   = "postgresql://user:pass@rds-endpoint:5432/application"
  API_PORT       = "3001"
}
```

#### Frontend Application Changes

In `apps/frontend/next.config.js`, add environment-specific API configuration:

```javascript
const nextConfig = {
  transpilePackages: ["shared"],
  publicRuntimeConfig: {
    API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
  }
};
```

**Configuration variables to set in Vercel:**
```
NEXT_PUBLIC_API_URL = https://api.yourdomain.com
NEXT_PUBLIC_ENV = production
```

### Phase 3: Infrastructure Deployment

#### Terraform Configuration

**File: `terraform/terraform.tfvars`**

Update these required fields:

```hcl
# AWS Configuration
environment = "prod"
aws_region  = "us-east-1"

# Application
container_image = "123456789012.dkr.ecr.us-east-1.amazonaws.com/paperclip/backend:latest"
app_port        = 3001
container_cpu   = 256
container_memory = 512

# RDS Database
db_instance_class = "db.t3.micro"
db_backup_retention = 7
db_multi_az = false  # Set to true for production

# Application Environment
app_environment_variables = {
  NODE_ENV        = "production"
  LOG_LEVEL       = "info"
  CORS_ORIGINS    = "https://app.yourdomain.com"
  ENVIRONMENT     = "prod"
}
```

**Docker Image Setup:**

1. Build backend Docker image:
   ```bash
   cd apps/backend
   docker build -t paperclip-backend:latest .
   ```

2. Push to ECR:
   ```bash
   # First create ECR repository (or run via AWS console)
   aws ecr create-repository --repository-name paperclip/backend --region us-east-1
   
   # Tag and push image
   docker tag paperclip-backend:latest 123456789012.dkr.ecr.us-east-1.amazonaws.com/paperclip/backend:latest
   docker push 123456789012.dkr.ecr.us-east-1.amazonaws.com/paperclip/backend:latest
   ```

#### Terraform Deployment

```bash
# Initialize Terraform
cd terraform/
terraform init

# Plan deployment
terraform plan -out=prod.tfplan

# Review plan and apply
terraform apply prod.tfplan

# Save outputs
terraform output > deployment_outputs.json
```

**Important outputs to save:**
- `alb_dns_name` - Load balancer DNS (update Route53)
- `rds_endpoint` - Database connection (update app config)
- `ecs_cluster_name` - Cluster for future deployments
- `rds_connection_string` - Database URL (already in Secrets Manager)

## Post-Deployment Configuration

### Domain Setup

1. **AWS Route53 (if using AWS for DNS)**:
   ```bash
   # Create record for backend API
   api.yourdomain.com → ALB DNS name (from terraform output)
   
   # Create record for frontend (Vercel handles this typically)
   app.yourdomain.com → Vercel URL
   ```

   Or use external DNS provider:
   - Point `api.yourdomain.com` CNAME to ALB DNS name
   - Update Vercel project settings with custom domain

2. **SSL/HTTPS Configuration**:
   ```bash
   # Request ACM certificate (AWS Console or CLI)
   aws acm request-certificate \
     --domain-name api.yourdomain.com \
     --subject-alternative-names api.yourdomain.com \
     --validation-method DNS
   
   # Update ALB listener to use HTTPS
   # (requires manual update to terraform/ecs.tf)
   ```

### Database Initialization

1. **Connect to RDS**:
   ```bash
   # Get connection string from Secrets Manager
   aws secretsmanager get-secret-value \
     --secret-id /prod/rds/connection-string \
     --query 'SecretString' --output text
   
   # Connect using psql
   psql postgresql://postgres:password@endpoint:5432/application
   ```

2. **Create application schema**:
   - Run migration scripts (create in `apps/backend/migrations/`)
   - Initialize database tables
   - Set up initial data

### ECS Deployment

1. **Deploy initial task**:
   ```bash
   # Push Docker image to ECR
   # Update container_image in terraform.tfvars
   # Re-run: terraform apply
   ```

2. **Monitor deployment**:
   ```bash
   # Check ECS service status
   aws ecs describe-services \
     --cluster paperclip-prod-cluster \
     --services paperclip-prod-service
   
   # View task logs
   aws logs tail /ecs/paperclip-prod --follow
   ```

### Vercel Deployment

1. **Initial deployment**:
   - Vercel should auto-deploy from main branch
   - Verify build succeeded in Vercel dashboard
   - Test frontend at deployment URL

2. **Configure custom domain**:
   - Add custom domain in Vercel project settings
   - Configure DNS CNAME record
   - Enable automatic HTTPS

3. **Set environment variables**:
   ```
   NEXT_PUBLIC_API_URL = https://api.yourdomain.com
   NEXT_PUBLIC_ENV = production
   ```

## Monitoring & Alerts

### CloudWatch Setup

Alarms automatically created for:
- RDS CPU Utilization > 70%
- RDS Free Storage < 5GB
- ECS Task failures
- ALB target health

View in AWS Console:
- CloudWatch → Alarms → All alarms

### Application Monitoring

Add APM (Application Performance Monitoring):
1. Datadog / New Relic / AWS X-Ray integration
2. Error tracking setup
3. Performance baselines

### Logging

- ECS logs: CloudWatch → `/ecs/paperclip-prod`
- RDS logs: CloudWatch → Enhanced Monitoring logs
- Frontend errors: Vercel Web Analytics

## Security Checklist

- [ ] Enable AWS CloudTrail for audit logging
- [ ] Enable VPC Flow Logs
- [ ] Rotate RDS master password (from Secrets Manager)
- [ ] Enable MFA on AWS root account
- [ ] Restrict IAM user permissions (principle of least privilege)
- [ ] Enable encryption for RDS backups
- [ ] Configure Security Groups properly
- [ ] Enable HTTPS only for ALB listener
- [ ] Set up WAF (Web Application Firewall) if needed
- [ ] Enable GuardDuty for threat detection
- [ ] Regular security group audits

## Cost Optimization

- [ ] Review AWS Cost Explorer for unused resources
- [ ] Consider Savings Plans for predictable costs
- [ ] Use RDS Reserved Instances after 1-2 months
- [ ] Enable CloudWatch alarms for cost overruns
- [ ] Review data transfer costs (minimize cross-AZ)
- [ ] Set up budget alerts

## Rollback Procedure

If deployment fails:

1. **Terraform Rollback**:
   ```bash
   # Keep current state
   git checkout HEAD -- terraform/
   terraform destroy -auto-approve
   # OR restore from backup
   terraform apply -var-file=prod.backup.tfvars
   ```

2. **Database Rollback**:
   ```bash
   # RDS has automated backups
   aws rds restore-db-instance-from-db-snapshot \
     --db-instance-identifier paperclip-prod-postgres-restore \
     --db-snapshot-identifier <snapshot-id>
   ```

3. **Application Rollback**:
   ```bash
   # Vercel auto-keeps previous deployments
   # Revert to previous deployment in Vercel dashboard
   
   # ECS: Update task definition to previous version
   aws ecs update-service \
     --cluster paperclip-prod-cluster \
     --service paperclip-prod-service \
     --task-definition <previous-revision>
   ```

## Verification Checklist

After deployment completes:

- [ ] Frontend accessible at https://app.yourdomain.com
- [ ] Backend API accessible at https://api.yourdomain.com/health
- [ ] Health check returns: `{"status":"ok", ...}`
- [ ] Database connectivity working (`/api/users` returns data)
- [ ] SSL/HTTPS working (no mixed content warnings)
- [ ] CloudWatch logs showing expected output
- [ ] Billing alerts configured and notifications working
- [ ] Auto-scaling policies active
- [ ] Backups running on schedule
- [ ] Monitoring dashboards populated with data

## Timeline

| Phase | Task | Duration | Owner |
|-------|------|----------|-------|
| 1 | AWS Account Setup | 30-45 min | Human |
| 1 | Vercel Project Setup | 15-20 min | Human |
| 2 | Application Configuration | 1-2 hours | Developer |
| 3 | Terraform Deployment | 10-15 min | DevOps/CTO |
| 3 | Database Initialization | 30 min | Developer |
| 4 | Monitoring & Testing | 1-2 hours | QA/Developer |
| **Total** | **Production Ready** | **3-5 hours** | **Team** |

## Support & Troubleshooting

See TROUBLESHOOTING.md for common issues and solutions.

Last updated: 2026-05-05
