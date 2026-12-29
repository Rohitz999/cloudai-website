# AWS roadmap (ECS Fargate first; EKS only if Kubernetes is needed)
1. Create an ECR repository; push images tagged with the commit SHA.
2. Run an ECS service in private subnets across two zones, with CloudWatch logs.
3. Put an Application Load Balancer in front, with an ACM certificate (HTTPS).
4. Point Route 53 at the load balancer.
5. Deploy from GitHub Actions using OIDC roles, not stored access keys.
6. Add CloudWatch alarms for 5xx rate, latency and unhealthy tasks.

# Terraform plan
Modules: network, ecr, ecs, alb, dns, monitoring, github-oidc. Use remote S3 state with locking, separate state for staging and production, and run `plan` on pull requests with approval before `apply`.
