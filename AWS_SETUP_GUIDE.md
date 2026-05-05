# AWS Infrastructure Setup Guide

## Phase 1: AWS Account Creation & Billing

### 1.1 Create AWS Account
- [ ] Go to https://aws.amazon.com/
- [ ] Click "Create an AWS Account"
- [ ] Enter email address: nghosal.external@klaviyo.com
- [ ] Create strong password
- [ ] Verify email address
- [ ] Complete account creation with billing information

### 1.2 AWS Billing Configuration
- [ ] Set up AWS Billing Alerts:
  - Go to AWS Billing Dashboard
  - Navigate to Billing Preferences
  - Enable "Receive Billing Alerts"
  - Set up CloudWatch billing alarms:
    - Alert threshold: $50/month (warning)
    - Alert threshold: $100/month (critical)
- [ ] Enable Cost Explorer for spending visibility
- [ ] Create AWS Budget:
  - Budget limit: $200/month (MVP phase)
  - Alert at 80% ($160) and 100% ($200)

### 1.3 IAM Security Setup
- [ ] Enable MFA on root account
- [ ] Create IAM user for application deployment:
  - Username: `app-deploy`
  - Enable Programmatic Access (create access keys)
  - Attach policy: `AmazonECS_FullAccess` + `AmazonRDSFullAccess`
- [ ] Create IAM user for development:
  - Username: `dev-user`
  - Enable both Console and Programmatic Access
  - Attach policy: `PowerUserAccess` (limited to non-security critical resources)
- [ ] Store credentials securely in AWS Secrets Manager

## Phase 2: VPC & Networking

### 2.1 VPC Setup
- [ ] Create VPC named `production-vpc`
  - CIDR block: `10.0.0.0/16`
  - Enable DNS hostnames
  - Enable DNS resolution

### 2.2 Subnets
- [ ] Create public subnet (for load balancer):
  - Name: `public-subnet-1`
  - CIDR: `10.0.1.0/24`
  - Availability Zone: us-east-1a
- [ ] Create private subnet (for ECS tasks):
  - Name: `private-subnet-1`
  - CIDR: `10.0.2.0/24`
  - Availability Zone: us-east-1a
- [ ] Create private subnet (for RDS):
  - Name: `db-subnet-1`
  - CIDR: `10.0.3.0/24`
  - Availability Zone: us-east-1b

### 2.3 Internet Gateway & Routing
- [ ] Create Internet Gateway: `prod-igw`
- [ ] Attach to VPC
- [ ] Create Route Table for public subnet
  - Route: 0.0.0.0/0 → IGW
- [ ] Associate public subnet with public route table

### 2.4 Security Groups
- [ ] Create security group: `alb-sg` (Application Load Balancer)
  - Inbound: HTTP (80), HTTPS (443) from 0.0.0.0/0
  - Outbound: All traffic to 10.0.0.0/16
- [ ] Create security group: `ecs-sg` (ECS tasks)
  - Inbound: Port 3000-3100 from alb-sg
  - Outbound: All traffic
- [ ] Create security group: `rds-sg` (RDS database)
  - Inbound: Port 5432 from ecs-sg only
  - Outbound: None needed (DB doesn't initiate)

## Phase 3: ECS Fargate Cluster

### 3.1 ECS Cluster
- [ ] Create ECS cluster:
  - Name: `production-cluster`
  - Cluster template: Networking only (Fargate)
  - VPC: `production-vpc`
  - Subnets: `private-subnet-1`

### 3.2 CloudWatch Logs
- [ ] Create CloudWatch Log Groups:
  - `/ecs/production/backend`
  - `/ecs/staging/backend`

### 3.3 Task Execution Role
- [ ] Create IAM role: `ecs-task-execution-role`
  - Trusted by: ecs-tasks.amazonaws.com
  - Attach: AmazonECSTaskExecutionRolePolicy
  - Add inline policy for CloudWatch Logs and ECR access

## Phase 4: RDS PostgreSQL

### 4.1 RDS DB Subnet Group
- [ ] Create DB Subnet Group:
  - Name: `production-db-subnet`
  - Subnets: `db-subnet-1`, `db-subnet-2` (create second AZ subnet)

### 4.2 RDS Instance
- [ ] Create RDS PostgreSQL instance:
  - Identifier: `production-postgres`
  - Engine: PostgreSQL 15.x
  - Instance class: db.t3.micro (free tier eligible)
  - Storage: 20 GB, gp2, auto-scaling enabled
  - VPC: `production-vpc`
  - DB Subnet Group: `production-db-subnet`
  - Security group: `rds-sg`
  - Backup retention: 7 days
  - Multi-AZ: No (cost optimization for MVP)
  - Enable automated backups
  - Enhanced monitoring: Disabled initially

### 4.3 Database
- [ ] Create initial database: `application`
- [ ] Generate secure master password (store in Secrets Manager)

## Phase 5: AWS Secrets Manager

### 5.1 Store Secrets
- [ ] RDS Master Password:
  - Name: `/prod/rds/master-password`
  - Value: [secure password from RDS setup]
- [ ] RDS Connection String:
  - Name: `/prod/rds/connection-string`
  - Value: `postgresql://app:password@db-endpoint:5432/application`
- [ ] Application Secrets (to be populated):
  - `/prod/app/jwt-secret`
  - `/prod/app/api-keys`

### 5.2 Enable Rotation
- [ ] Enable automatic rotation for RDS credentials
  - Rotation period: 30 days

## Phase 6: Cost Monitoring & Alerts

### 6.1 AWS Cost Optimization
- [ ] Enable Reserved Instance recommendations
- [ ] Review Compute Optimizer recommendations
- [ ] Enable S3 Intelligent-Tiering (if using S3)

### 6.2 CloudWatch Alarms
- [ ] Create alarms for:
  - RDS CPU Utilization > 70%
  - RDS Storage Space < 5GB available
  - ECS Task failures
  - Application error rates

## Estimated Cost (Monthly)

| Service | Cost | Notes |
|---------|------|-------|
| EC2/Fargate | $15-30 | Based on utilization |
| RDS PostgreSQL | $0 | Free tier first 12 months, then ~$20-30 |
| Data Transfer | $0-5 | Minimal inter-AZ traffic |
| Secrets Manager | $0.40 | $0.40 per secret per month |
| CloudWatch | $0-5 | Logs and monitoring |
| **Total** | **$15-70/month** | MVP phase estimate |

## Security Best Practices

- [ ] Enable CloudTrail for audit logging
- [ ] Enable VPC Flow Logs
- [ ] Disable public RDS endpoint
- [ ] Use VPC endpoints for S3 access (if needed)
- [ ] Regularly rotate access keys
- [ ] Enable GuardDuty for threat detection (optional, paid)

## Next Steps After AWS Setup

1. Vercel project creation (parallel track)
2. Configure Terraform to provision this infrastructure (IaC)
3. Set up CI/CD pipeline to deploy ECS tasks
4. Configure RDS for application use
5. Set up monitoring and logging dashboards
