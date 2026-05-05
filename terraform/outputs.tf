output "alb_dns_name" {
  description = "DNS name of the load balancer"
  value       = aws_lb.main.dns_name
}

output "alb_arn" {
  description = "ARN of the load balancer"
  value       = aws_lb.main.arn
}

output "ecs_cluster_name" {
  description = "Name of the ECS cluster"
  value       = aws_ecs_cluster.main.name
}

output "ecs_cluster_arn" {
  description = "ARN of the ECS cluster"
  value       = aws_ecs_cluster.main.arn
}

output "ecs_service_name" {
  description = "Name of the ECS service"
  value       = aws_ecs_service.main.name
}

output "rds_endpoint" {
  description = "RDS instance endpoint"
  value       = aws_db_instance.main.endpoint
  sensitive   = false
}

output "rds_database_name" {
  description = "RDS database name"
  value       = aws_db_instance.main.db_name
}

output "rds_port" {
  description = "RDS instance port"
  value       = aws_db_instance.main.port
}

output "vpc_id" {
  description = "ID of the VPC"
  value       = aws_vpc.main.id
}

output "public_subnet_id" {
  description = "ID of the public subnet"
  value       = aws_subnet.public.id
}

output "private_subnet_ids" {
  description = "IDs of the private subnets"
  value       = aws_subnet.private[*].id
}

output "db_subnet_group_name" {
  description = "Name of the DB subnet group"
  value       = aws_db_subnet_group.main.name
}

output "cloudwatch_log_group_name" {
  description = "CloudWatch log group name for ECS"
  value       = aws_cloudwatch_log_group.ecs.name
}

output "autoscaling_group_name" {
  description = "Name of the ECS service autoscaling group"
  value       = aws_appautoscaling_target.ecs_target.service_namespace
}

output "rds_connection_string" {
  description = "PostgreSQL connection string"
  value       = "postgresql://${aws_db_instance.main.username}:PASSWORD@${aws_db_instance.main.address}:${aws_db_instance.main.port}/${aws_db_instance.main.db_name}"
  sensitive   = true
}

output "next_steps" {
  description = "Instructions for completing deployment"
  value = <<-EOT
    Deployment Summary for ${var.environment} environment:

    1. Update application container image in terraform.tfvars:
       container_image = "your-ecr-repo/backend:latest"

    2. Set database password (securely):
       AWS Secrets Manager: /prod/rds/master-password

    3. Configure application environment variables in terraform.tfvars:
       app_environment_variables = {
         DATABASE_URL = "${aws_db_instance.main.address}:${aws_db_instance.main.port}/${aws_db_instance.main.db_name}"
         NODE_ENV     = "${var.environment}"
       }

    4. Point DNS to ALB:
       api.yourdomain.com → ${aws_lb.main.dns_name}

    5. Configure SSL certificate in ACM

    6. Update ALB listener to use HTTPS
  EOT
}
