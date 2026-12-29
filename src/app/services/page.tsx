import { ToolLogo } from "@/components/ToolLogo";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid, serviceIcons } from "@/components/blocks";
import { Button } from "@/components/ui";
import { services } from "@/lib/data";
export const metadata = { title: "Services" };

const tools: Record<string, string[]> = {
  cloud: ["AWS", "Microsoft Azure", "Google Cloud"], devops: ["Jenkins", "GitHub Actions", "Docker", "Kubernetes", "Terraform", "Ansible", "Argo CD"],
  aiops: ["Python", "Prometheus", "Grafana"], security: ["AWS", "Microsoft Azure"], software: ["TypeScript", "Node.js", "FastAPI", "Go"], linux: ["Ansible", "Prometheus", "Grafana"], consulting: ["AWS", "Microsoft Azure", "Terraform"],
};

export default function Services() {
  return (
    <>
      <PageHero title="Services" intro="From cloud foundations to intelligent operations. Choose an area to see what it covers." />
      <div className="wrap py-20"><h2 className="sr-only">All services</h2><ServiceGrid /></div>
      {services.map((s, i) => { const Icon = serviceIcons[i]; return (
        <section key={s.id} id={s.id} className={i % 2 ? "py-16" : "bg-[#f3f7fe] py-16"}>
          <div className="wrap grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="band grid size-20 place-items-center rounded-3xl text-white shadow-lg"><Icon className="size-10" strokeWidth={1.5} aria-hidden /></span>
              <h2 className="mt-6 text-3xl font-semibold">{s.title}</h2>
              <p className="my-4 text-slate-600">{s.text}</p>
              <ul aria-label="Tools" className="mb-6 flex flex-wrap gap-3">{(tools[s.id] ?? []).map((t) => <li key={t} className="card flex items-center gap-2 bg-white px-3 py-2 text-sm"><ToolLogo name={t} />{t}</li>)}</ul>
              <Button href={`/contact?service=${s.id}`}>Discuss this service</Button>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">{s.items.map((t) => <li key={t} className="card bg-white px-4 py-3"><span aria-hidden className="mr-2 text-blue-600">✓</span>{t}</li>)}</ul>
          </div>
        </section>); })}
    </>
  );
}
