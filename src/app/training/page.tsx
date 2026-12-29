import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui";
export const metadata = { title: "Training" };

const tracks = [
  { name: "Linux System Engineering (RHCSA topics)", modules: [
    ["Foundations", "Installation, shell commands, filesystem hierarchy, Vim and Nano, links, archiving"],
    ["Users and security", "Users, groups, permissions, ACLs, umask, sudo, SELinux, SSH"],
    ["Storage", "Partitioning, LVM, mounting, fstab, filesystem repair, backups with rsync"],
    ["Operations", "Processes, systemd, cron, boot process, troubleshooting"],
    ["Packages and scripting", "RPM, YUM and DNF, Bash scripting, Ansible basics"],
    ["Networking", "Interfaces, DNS, routing, NAT, ports and protocols"],
  ] },
  { name: "Linux Infrastructure Services", modules: [
    ["File services", "NFS, FTP, SFTP, Samba"],
    ["Network services", "DHCP, DNS, firewalld and iptables, TCP Wrappers, OpenVPN"],
    ["Web and data", "Apache, Nginx, Tomcat, MySQL, MongoDB, Postfix"],
    ["Availability and storage", "RAID, SAN and NAS, NIC bonding, clustering, HAProxy"],
    ["Monitoring and hardening", "Nagios, Zabbix, operating system hardening"],
  ] },
  { name: "DevOps Automation", modules: [
    ["Code and builds", "Git, GitHub, GitLab, Maven, Gradle, npm, Jira and Agile"],
    ["CI/CD and quality", "Jenkins, GitHub Actions, GitLab CI, SonarQube, Trivy, Nexus, Artifactory"],
    ["Servers and automation", "Nginx, Tomcat, TLS certificates, Ansible, Terraform"],
    ["Containers", "Docker, Docker Compose, Kubernetes, Helm"],
    ["Observability", "Prometheus, Grafana, Loki, ELK Stack"],
    ["Career preparation", "Resume and profile reviews, project explanation, mock interviews"],
  ] },
];

export default function Training() {
  return (
    <>
      <PageHero title="Training" intro="Hands-on learning paths in Linux, infrastructure services and DevOps automation." />
      {tracks.map((t, i) => (
        <section key={t.name} className={i % 2 ? "bg-[#f3f7fe] py-16" : "py-16"}>
          <div className="wrap">
            <h2 className="text-3xl font-semibold">{t.name}</h2>
            <ul className="my-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {t.modules.map(([title, topics]) => <li key={title} className="card bg-white p-6"><h3 className="text-xl font-medium text-blue-700">{title}</h3><p className="mt-2 text-slate-600">{topics}</p></li>)}
            </ul>
            <Button href="/contact?service=training">Enquire about this track</Button>
          </div>
        </section>
      ))}
    </>
  );
}
