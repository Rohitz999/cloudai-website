export const services = [
  { id: "cloud", title: "Cloud Infrastructure", text: "Architect, migrate and run dependable environments on AWS and Azure.", items: ["AWS cloud architecture","Azure infrastructure","Cloud migration","Infrastructure optimization","Backup and disaster recovery","Cloud monitoring"] },
  { id: "devops", title: "DevOps Engineering", text: "Repeatable pipelines that take code to production safely.", items: ["CI/CD pipelines","Jenkins","GitHub Actions","Docker","Kubernetes","Amazon ECS and EKS","Terraform","Ansible","GitOps and Argo CD"] },
  { id: "aiops", title: "AI & AIOps Automation", text: "Turn logs, metrics and alerts into signals your team can act on.", items: ["AI-powered monitoring","Anomaly detection","Intelligent log analysis","Incident summarization","Alert noise reduction","Automated incident reporting","AI workflow integration","LLM-based operational assistants"] },
  { id: "security", title: "Cloud Security", text: "Least-privilege access, hardened networks and tested recovery.", items: ["IAM architecture","Security hardening","Security monitoring","Vulnerability management","Network security","Backup and recovery planning"] },
  { id: "software", title: "Software Engineering", text: "Cloud-native applications and platforms built to be operated.", items: ["Cloud-native applications","API development","SaaS architecture","Microservices","Application deployment"] },
  { id: "consulting", title: "Cloud Consulting", text: "Assess where you are and plan a practical route forward.", items: ["Architecture assessment","Technology strategy","Cost optimization","DevOps transformation","Cloud modernization"] },
  { id: "linux", title: "Linux Infrastructure", text: "Set up, secure and run the Linux servers your applications depend on.", items: ["Linux administration","File and network services","Web and database servers","Load balancing and clustering","OS hardening","Server monitoring"] },
];
export const tech: Record<string, string[]> = {
  Cloud: ["AWS","Microsoft Azure","Google Cloud"], DevOps: ["Jenkins","GitHub Actions","GitLab CI/CD"],
  Containers: ["Docker","Kubernetes","Amazon ECS","Amazon EKS"], "Infrastructure as Code": ["Terraform","Ansible"],
  Monitoring: ["Prometheus","Grafana","Amazon CloudWatch"], GitOps: ["Argo CD"],
  Programming: ["Python","Go","TypeScript","JavaScript"], Backend: ["FastAPI","Node.js"],
  AI: ["LLM APIs","AI automation","Anomaly detection","Intelligent monitoring"],
};
type Project = { title: string; overview: string; flow: string[]; stack: string; details: string; repo?: string };
export const projects: Project[] = [
  { title: "AWS Cloud Infrastructure Architecture", overview: "A multi-zone web application foundation.", flow: ["Route 53","Load balancer","Private compute","Multi-AZ database"], stack: "AWS, Terraform, CloudWatch", details: "Private subnets, least-privilege roles and encrypted storage." },
  { title: "Automated CI/CD Deployment Platform", overview: "Commit-to-deployment pipeline with quality gates.", flow: ["Commit","Test","Build image","Deploy"], stack: "GitHub Actions, Docker, Amazon ECR", details: "Immutable image tags, approvals and a rollback path." },
  { title: "Kubernetes Application Deployment", overview: "Declarative delivery of a containerized service.", flow: ["Git","Argo CD","EKS","Ingress"], stack: "Kubernetes, Amazon EKS, Argo CD", details: "Health probes, resource limits and autoscaling." },
  { title: "Terraform Infrastructure Automation", overview: "Reusable modules for consistent environments.", flow: ["Pull request","Plan","Review","Apply"], stack: "Terraform, GitHub Actions", details: "Remote locked state and separate environments." },
  { title: "AI-Powered AIOps Monitoring Platform", overview: "A design for summarizing and triaging incidents.", flow: ["Telemetry","Detection","LLM summary","Human review"], stack: "Python, FastAPI, Prometheus, LLM APIs", details: "Sensitive data is redacted; actions need human approval." },
  { title: "Cloud Monitoring and Disaster Recovery", overview: "Observability paired with a rehearsed recovery plan.", flow: ["Metrics","Alerts","Backups","Restore test"], stack: "CloudWatch, Grafana, AWS Backup", details: "Defined recovery objectives and scheduled restore drills." },
];
