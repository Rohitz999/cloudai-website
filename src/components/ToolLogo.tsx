import Image from "next/image";

const logos: Record<string, string> = {"AWS": "/logos/amazonwebservices.svg", "Microsoft Azure": "/logos/azure.svg", "Google Cloud": "/logos/googlecloud.svg", "Jenkins": "/logos/jenkins.svg", "GitHub Actions": "/logos/githubactions.svg", "GitLab CI/CD": "/logos/gitlab.svg", "Docker": "/logos/docker.svg", "Kubernetes": "/logos/kubernetes.svg", "Terraform": "/logos/terraform.svg", "Ansible": "/logos/ansible.svg", "Prometheus": "/logos/prometheus.svg", "Grafana": "/logos/grafana.svg", "Argo CD": "/logos/argocd.svg", "Python": "/logos/python.svg", "Go": "/logos/go.svg", "TypeScript": "/logos/typescript.svg", "JavaScript": "/logos/javascript.svg", "FastAPI": "/logos/fastapi.svg", "Node.js": "/logos/nodejs.svg"};
export function ToolLogo({ name }: { name: string }) {
  return logos[name] ? <Image src={logos[name]} alt="" width={28} height={28} className="size-7 shrink-0 object-contain" /> : null;
}
