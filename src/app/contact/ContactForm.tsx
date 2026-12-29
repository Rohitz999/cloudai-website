"use client";
import { useState, type FormEvent } from "react";
import { services } from "@/lib/data";

const api = process.env.NEXT_PUBLIC_CONTACT_API_URL;
export function ContactForm({ service }: { service: string }) {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!api) return;
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    setState("loading");
    try {
      const res = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(15000) });
      setState(res.ok ? "success" : "error");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      {!api && <p role="status" className="border-l-2 border-blue-500 pl-3 text-slate-600">Online delivery is not connected yet, so this form cannot send messages. Please email us instead.</p>}
      <label className="block">Name<input className="field" name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
      <label className="block">Business email<input className="field" name="email" type="email" autoComplete="email" required /></label>
      <label className="block">Company<input className="field" name="company" autoComplete="organization" maxLength={120} /></label>
      <label className="block">Service<select className="field" name="service" required defaultValue={service}><option value="">Select a service</option>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}<option value="training">Training</option></select></label>
      <label className="block">Project description<textarea className="field" name="description" rows={5} required minLength={20} maxLength={3000} /></label>
      <button className="btn bg-blue-600 text-white disabled:opacity-50" disabled={!api || state === "loading"}>{state === "loading" ? "Sending…" : "Send enquiry"}</button>
      <p aria-live="polite">{state === "success" && "Your enquiry was sent."}{state === "error" && "Your enquiry was not sent. Try again or email us."}</p>
    </form>
  );
}
