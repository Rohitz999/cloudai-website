import { ToolLogo } from "@/components/ToolLogo";
import { tech } from "@/lib/data";

const tools = [...tech.Cloud, ...tech.DevOps, ...tech.Containers, ...tech["Infrastructure as Code"], ...tech.Monitoring, ...tech.GitOps];
export function ToolStrip() {
  return (
    <div className="band overflow-hidden py-10 text-white">
      <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-widest">Platforms and tools we work with</h2>
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4">
            {tools.map((t) => <li key={t} className="flex items-center gap-3 whitespace-nowrap rounded-xl bg-white px-6 py-3 font-semibold text-blue-900"><ToolLogo name={t} />{t}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
