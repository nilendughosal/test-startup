# Terraform Infrastructure as Code

This directory contains Terraform configuration for deploying the Paperclip application infrastructure on AWS.

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Internet                         │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
        ┌─────────────────────────────┐
        │  Application Load Balancer  │ (ALB)
        │   (HTTP/HTTPS on :80/:443)  │
        └──────────────┬──────────────┘
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
    ┌──────────────┐      ┌──────────────┐
    │  Public Subnet 1   │  Private Subnet 1
    │                    │  ┌────────────┐
    │  NAT Gateway       │  │  ECS Task  │
    └──────────────┘     │  │  (Fargate) │
            │            │  └────────────┘
            │            └──────────────┘
            │                    │
            │            ┌───────┴────────┐
            │            ▼                ▼
            │     ┌──────────────┐  ┌──────────────┐
            │     │  Private DB  │  │  Private DB  │
            │     │  Subnet 1    │  │  Subnet 2    │
            │     └──────────────┘  └──────────────┘
            │            │                │
            │            └────────┬───────┘
            │                     ▼
            │            ┌──────────────────┐
            │            │   RDS PostgreSQL │
            │            │   (db.t3.micro)  │
            │            └──────────────────┘
            │
            └─────────► Secrets Manager
```

## File Structure

```
terraform/
├── main.tf                    # Provider and terraform configuration
├── variables.tf               # Variable definitions
├── outputs.tf                 # Output values
├── vpc.tf                     # VPC, subnets, security groups
├── ecs.tf                     # ECS cluster, service, task definition
├── rds.tf                     # RDS PostgreSQL database
├── terraform.tfvars.example   # Example variable values
└── README.md                  # This file
```

## Prerequisites

1. **AWS Account**: Create AWS account at https://aws.amazon.com/
2. **AWS CLI**: Install and configure [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
3. **Terraform**: Install [Terraform](https://www.terraform.io/downloads) (v1.0+)
4. **IAM Permissions**: User must have permissions to create VPC, ECS, RDS, and related resources

### AWS CLI Configuration

```bash
# Configure AWS credentials
aws configure

# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Default region: us-east-1
# Default output format: json
```

### Verify Installation

```bash
terraform version
aws --version
```

## Quick Start

### 1. Initialize Terraform

```bash
cd terraform/
terraform init
```

This downloads required providers and sets up the working directory.

### 2. Create Variables File

```bash
cp terraform.tfvars.example terraform.tfvars
```

Edit `terraform.tfvars` and update:
- `environment`: dev, staging, or prod
- `container_image`: Your Docker image URI from ECR
- `app_environment_variables`: Application-specific env vars

### 3. Plan Deployment

```bash
terraform plan -out=tfplan
```

Review the planned changes. This shows all resources that will be created.

### 4. Apply Configuration

```bash
terraform apply tfplan
```

This deploys the infrastructure to AWS. Estimated time: 10-15 minutes.

### 5. Verify Deployment

```bash
# Get outputs
terraform output

# Test ALB endpoint
curl http://$(terraform output -raw alb_dns_name)
```

## Configuration

### Environment Variables

Edit `terraform.tfvars` to customize:

```hcl
environment = "prod"              # dev, staging, or prod
container_cpu = 256               # CPU units (256, 512, 1024, 2048, 4096)
container_memory = 512            # Memory in MB (512-30720)
desired_count = 1                 # Initial ECS task count
ecs_min_capacity = 1              # Min for auto-scaling
ecs_max_capacity = 4              # Max for auto-scaling
db_instance_class = "db.t3.micro" # RDS instance type
db_multi_az = false               # Multi-AZ for production
```

### Production Recommendations

For production deployments, update:

```hcl
environment = "prod"
db_multi_az = true                    # Enable high availability
db_backup_retention = 30              # 30-day backups
enable_https_only = true              # Enforce HTTPS
log_retention_days = 30               # Longer log retention
ecs_max_capacity = 10                 # Higher auto-scaling ceiling
```

## Deployment Workflow

### Development Environment

```bash
terraform workspace new dev
terraform plan -var="environment=dev" -out=dev.plan
terraform apply dev.plan
```

### Staging Environment

```bash
terraform workspace new staging
terraform plan -var="environment=staging" -out=staging.plan
terraform apply staging.plan
```

### Production Environment

```bash
terraform workspace new prod
terraform plan -var="environment=prod" -out=prod.plan
terraform apply prod.plan
```

## Managing Infrastructure

### View Current State

```bash
terraform state list
terraform state show aws_db_instance.main
```

### Update Configuration

```bash
# Edit terraform.tfvars
terraform plan
terraform apply
```

### Scale ECS Tasks

```bash
# Update desired_count in terraform.tfvars
terraform plan
terraform apply
```

### Destroy Infrastructure

```bash
# WARNING: This will delete all resources
terraform plan -destroy
terraform destroy
```

## Secrets Management

### RDS Password

The RDS master password is automatically:
1. Generated with 32 characters
2. Stored in AWS Secrets Manager at `/{environment}/rds/master-password`
3. Used for connection string in `/{environment}/rds/connection-string`

### Retrieve Secrets

```bash
# Get RDS password
aws secretsmanager get-secret-value \
  --secret-id /prod/rds/master-password \
  --region us-east-1

# Get connection string
aws secretsmanager get-secret-value \
  --secret-id /prod/rds/connection-string \
  --region us-east-1
```

## Monitoring & Alerts

CloudWatch alarms are automatically created for:
- RDS CPU Utilization > 70%
- RDS Free Storage < 5GB
- RDS Database Connections > 80

View alarms in AWS Console:
- CloudWatch → Alarms → All alarms

## Cost Optimization

### Recommendations

1. **Use Fargate Spot Instances**: Reduce compute costs by 70%
   ```hcl
   launch_type = "FARGATE_SPOT"
   ```

2. **RDS Free Tier**: Use `db.t3.micro` for first 12 months

3. **Auto-scaling**: Configured to scale down during low traffic

4. **Reserved Instances**: Consider for predictable workloads

### Estimated Monthly Costs

| Resource | Cost |
|----------|------|
| ECS Fargate | $15-30 |
| RDS PostgreSQL | $0 (first year), $20-30 (after) |
| Data Transfer | $0-5 |
| CloudWatch Logs | $0-5 |
| **Total** | **$15-70/month** |

## Troubleshooting

### Terraform Plan Fails

```bash
# Check AWS credentials
aws sts get-caller-identity

# Refresh state
terraform refresh

# Validate syntax
terraform validate
```

### ECS Tasks Not Starting

```bash
# Check task logs
aws logs tail /ecs/paperclip-prod --follow

# Check task definition
terraform show aws_ecs_task_definition.main
```

### RDS Connection Issues

```bash
# Test connection (requires psql installed)
psql -h $(terraform output -raw rds_endpoint | cut -d: -f1) \
     -U postgres \
     -d application

# Check security group
aws ec2 describe-security-groups --filters "Name=tag:Name,Values=*rds*"
```

## State Management

### Remote State (Recommended for Production)

```hcl
# Uncomment in main.tf
terraform {
  backend "s3" {
    bucket         = "your-company-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"
  }
}
```

Create S3 bucket and DynamoDB table:

```bash
# S3 bucket
aws s3api create-bucket \
  --bucket your-company-terraform-state \
  --region us-east-1

# Enable versioning
aws s3api put-bucket-versioning \
  --bucket your-company-terraform-state \
  --versioning-configuration Status=Enabled

# DynamoDB table for state locks
aws dynamodb create-table \
  --table-name terraform-locks \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5
```

## Security

### Best Practices

1. ✅ RDS encryption enabled (AES-256)
2. ✅ VPC isolation (private subnets for ECS/RDS)
3. ✅ Security groups restrict traffic
4. ✅ IAM roles with least privilege
5. ✅ Secrets Manager for credentials
6. ✅ CloudWatch Logs for audit trail
7. ❌ TODO: Enable SSL/TLS for HTTPS (requires ACM certificate)
8. ❌ TODO: Enable VPC Flow Logs
9. ❌ TODO: Enable GuardDuty

## Next Steps

1. **Deploy Infrastructure**:
   - Run `terraform apply`
   - Wait for completion (~10-15 minutes)

2. **Configure Application**:
   - Update container image in `terraform.tfvars`
   - Update environment variables
   - Run `terraform apply` again

3. **Set Up Custom Domain**:
   - Purchase domain via Route53
   - Create DNS record pointing to ALB
   - Request SSL certificate via ACM
   - Update ALB listener to HTTPS

4. **Deploy Application**:
   - Build Docker image
   - Push to ECR
   - Update `container_image` in `terraform.tfvars`
   - Run `terraform apply`

5. **Monitor & Alert**:
   - View CloudWatch dashboards
   - Configure SNS notifications for alarms
   - Set up log aggregation

## Support

For issues or questions:
- Check Terraform error messages
- Review AWS CloudFormation events
- Check application logs in CloudWatch
- Consult AWS documentation

## References

- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [AWS ECS on Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ECS_on_Fargate.html)
- [AWS RDS PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html)
- [Terraform Best Practices](https://www.terraform.io/cloud-docs/recommended-practices)
