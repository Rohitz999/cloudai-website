import Link from "next/link";
import { ToolLogo } from "@/components/ToolLogo";
import { ToolStrip } from "@/components/ToolStrip";
import { Diagram } from "@/components/Diagram";
import { ProjectGrid, ServiceGrid, TechList } from "@/components/blocks";
import { Button, Section } from "@/components/ui";

const why = [["Automation first","Infrastructure and releases are defined in code."],["Scalable architecture","Designed around your expected load and growth."],["Security focused","Access, networking and recovery are considered from the start."],["Modern DevOps","Small, tested changes with clear rollback."],["Operational intelligence","AI assists engineers, who stay in control."],["Reliable engineering","Monitoring and documentation are part of delivery."]];
export default function Home() {
  return (
    <>
      <div className="band p-3 md:px-8 md:pb-8">
      <div className="rounded-b-[4rem] bg-white py-16">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">Engineering <span className="bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Intelligent Cloud</span> Infrastructure.</h1>
          <p className="my-8 text-lg text-slate-600">We help businesses build scalable cloud infrastructure, automate software delivery and unlock the potential of AI through intelligent engineering solutions.</p>
          <ul className="mb-8 space-y-2 text-slate-700">{["Infrastructure defined as code","Security checks in every pipeline","Monitoring with a rollback plan"].map((t) => <li key={t}><span aria-hidden className="mr-3 text-blue-600">✓</span>{t}</li>)}</ul>
          <div className="flex flex-wrap gap-4"><Button href="/services">Explore Our Services</Button><Button href="/contact" ghost>Let’s Talk</Button></div>
        </div>
        <div className="relative rounded-[3rem] bg-blue-50 p-4 md:p-10">
          {["AWS","Kubernetes","Terraform","Grafana"].map((t, i) => <span key={t} style={{ animationDelay: `${i * 0.7}s` }} className={`float flex items-center gap-2 absolute z-10 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-lg ${["left-2 top-1","right-2 top-1","bottom-1 left-2","bottom-1 right-2"][i]}`}><ToolLogo name={t} />{t}</span>)}
          <Diagram />
        </div>
      </div>
      </div>
      </div>
      <ToolStrip />
      <Section title="An engineering company for modern operations" intro="CloudAI focuses on cloud infrastructure, automation and AI, transforming how software is delivered and run." />
      <Section title="Services"><ServiceGrid /></Section>
      <div className="bg-[#f3f7fe]"><Section title="How it works" intro="A clear path from first conversation to day-to-day operations.">
        <ol className="grid gap-6 md:grid-cols-4">{[["Understand","We learn your goals and constraints."],["Assess","We review architecture, delivery and risk."],["Improve","We build changes in small, tested steps."],["Operate","We monitor, document and hand over."]].map(([t, d], i) => <li key={t} className="card bg-white p-6"><span className="band grid size-10 place-items-center rounded-full font-semibold text-white">{i + 1}</span><h3 className="mt-4 text-xl font-medium">{t}</h3><p className="mt-2 text-slate-600">{d}</p></li>)}</ol>
      </Section></div>
      <Section title="Why CloudAI"><ul className="grid gap-8 md:grid-cols-3">{why.map(([t, d]) => <li key={t} className="border-t border-blue-500 pt-4"><h3 className="font-medium">{t}</h3><p className="text-slate-600">{d}</p></li>)}</ul></Section>
      <Section title="Technology ecosystem"><TechList /></Section>
      <Section title="Engineering capabilities" intro="From architecture assessment through infrastructure as code, delivery pipelines, observability and incident response." />
      <Section title="Featured demo projects"><ProjectGrid limit={3} /></Section>
      <div className="wrap my-16"><div className="band rounded-[2.5rem] px-6 py-16 text-center text-white">
        <h2 className="text-4xl font-semibold">Let’s Build What’s Next.</h2>
        <p className="mx-auto my-6 max-w-xl">Have an infrastructure challenge or a new technology initiative? Let’s discuss how we can engineer the right solution.</p>
        <Link href="/contact" className="btn bg-white text-blue-700">Start a Conversation →</Link>
      </div></div>
    </>
  );
}
