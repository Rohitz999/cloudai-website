import { ToolLogo } from "@/components/ToolLogo";
import Link from "next/link";
import { Cloud, GitBranch, BrainCircuit, ShieldCheck, Code2, Compass, Terminal, Boxes, FileCode, Activity, RefreshCw, Server } from "lucide-react";
import { projects, services, tech } from "@/lib/data";

export const serviceIcons = [Cloud, GitBranch, BrainCircuit, ShieldCheck, Code2, Compass, Terminal];
export function ServiceGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => { const Icon = serviceIcons[i]; return (
        <Link key={s.id} href={`/services#${s.id}`} className="card group p-8">
          <span className="band grid size-14 place-items-center rounded-2xl text-white"><Icon className="size-7" aria-hidden /></span>
          <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
          <p className="mt-2 text-slate-600">{s.text}</p>
          <span className="mt-4 inline-block text-blue-600 group-hover:underline">Learn more →</span>
        </Link>); })}
    </div>
  );
}
const techIcons = [Cloud, GitBranch, Boxes, FileCode, Activity, RefreshCw, Code2, Server, BrainCircuit];
export function TechList() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Object.entries(tech).map(([k, v], i) => { const Icon = techIcons[i]; return (
        <div key={k} className="card bg-white p-7">
          <div className="flex items-center gap-4">
            <span className="band grid size-12 shrink-0 place-items-center rounded-2xl text-white"><Icon className="size-6" aria-hidden /></span>
            <h3 className="text-xl font-semibold">{k}</h3>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">{v.map((t) => <li key={t} className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-blue-900"><ToolLogo name={t} />{t}</li>)}</ul>
        </div>); })}
    </div>
  );
}
export function ProjectGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {projects.slice(0, limit).map((p) => (
        <article key={p.title} className="card p-6">
          <p className="text-sm text-blue-700">Illustrative demonstration, not a customer engagement</p>
          <h3 className="mt-3 text-xl font-medium">{p.title}</h3>
          <p className="mt-2 text-slate-600">{p.overview}</p>
          <ol aria-label="Architecture flow" className="my-4 list-inside list-decimal border-l border-blue-500 pl-4 text-slate-600">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
          <p className="text-sm"><strong>Stack:</strong> {p.stack}</p>
          <p className="mt-2 text-sm text-slate-600">{p.details}</p>
          <p className="mt-4 text-sm">{p.repo ? <a href={p.repo} className="text-blue-600 underline">View on GitHub</a> : "Repository not yet published"}</p>
        </article>
      ))}
    </div>
  );
}
