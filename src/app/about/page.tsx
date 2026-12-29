import { Compass, Eye, Gem, Settings, Telescope, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui";
export const metadata = { title: "About" };

const main = [
  ["Vision", Eye, "A globally competitive technology company that makes modern, intelligent infrastructure practical for businesses."],
  ["Mission", Target, "Help teams modernize infrastructure, automate delivery, improve security and apply AI to operations."],
  ["Core values", Gem, "Honesty about what we know. Security by default. Clear documentation. Ownership of outcomes."],
  ["Engineering philosophy", Settings, "Prefer simple, observable and reproducible systems. Automate what repeats."],
  ["Long-term vision", Telescope, "Intelligent tools surface problems early, and engineers make the decisions."],
  ["Who we help", Compass, "Startups, SaaS and software companies, SMEs and enterprise teams."],
] as const;
const steps = [["Understand","Learn the goal and the constraint."],["Assess","Review the current system."],["Design","State the options and trade-offs."],["Deliver","Build in small steps, then hand over."]];

export default function About() {
  return (
    <>
      <PageHero title="About CloudAI" intro="A technology engineering company focused on cloud infrastructure, automation and AI." />
      <div className="wrap grid gap-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {main.map(([t, Icon, d]) => (
          <article key={t} className="card p-8">
            <span className="band grid size-14 place-items-center rounded-2xl text-white"><Icon className="size-7" aria-hidden /></span>
            <h2 className="mt-6 text-2xl font-semibold">{t}</h2>
            <p className="mt-3 text-slate-600">{d}</p>
          </article>
        ))}
      </div>
      <div className="bg-[#f3f7fe] py-20">
        <div className="wrap text-center">
          <h2 className="text-3xl font-semibold">How we solve business challenges</h2>
          <ol className="my-10 grid gap-6 text-left md:grid-cols-4">
            {steps.map(([t, d], i) => <li key={t} className="card border-t-4 !border-t-blue-600 bg-white p-6"><span className="text-4xl font-bold text-blue-200">0{i + 1}</span><h3 className="mt-2 text-xl font-medium">{t}</h3><p className="mt-2 text-slate-600">{d}</p></li>)}
          </ol>
          <Button href="/contact">Start a Conversation</Button>
        </div>
      </div>
    </>
  );
}
