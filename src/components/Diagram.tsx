"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, GitCommitHorizontal, Package, Rocket, ShieldCheck } from "lucide-react";

const steps = [["Commit", GitCommitHorizontal], ["Build", Package], ["Scan", ShieldCheck], ["Deploy", Rocket], ["Monitor", Activity]] as const;
const checks = ["Images and dependencies scanned", "Gradual rollout to production", "Health checks with rollback ready"];
export function Diagram() {
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 1400);
    return () => clearInterval(id);
  }, [still]);
  return (
    <figure className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-blue-900/10">
      <figcaption className="flex justify-between gap-3"><strong>Release pipeline</strong><span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800">Illustrative</span></figcaption>
      <div className="relative my-6">
        <div aria-hidden className="absolute inset-x-6 top-5 h-1 bg-blue-100">
          <motion.div className="h-full origin-left bg-blue-600" initial={false} animate={{ scaleX: active / (steps.length - 1) }} transition={{ duration: still ? 0 : 0.6 }} />
        </div>
        <ol className="relative flex justify-between">
          {steps.map(([label, Icon], i) => <li key={label} className="flex flex-col items-center gap-2 text-xs text-slate-600"><span className={`grid size-11 place-items-center rounded-full ring-4 transition duration-500 ${i === active ? "scale-110 bg-blue-600 text-white ring-blue-100" : "bg-blue-50 text-blue-600 ring-white"}`}><Icon className="size-5" aria-hidden /></span>{label}</li>)}
        </ol>
      </div>
      <ul className="space-y-2 text-sm">{checks.map((c) => <li key={c} className="rounded-xl bg-blue-50 px-4 py-3"><span className="mr-2 text-emerald-600">✓</span>{c}</li>)}</ul>
    </figure>
  );
}
