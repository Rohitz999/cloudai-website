"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/config";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="text-xl font-semibold">{site.name}</Link>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <nav id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 bg-white p-6 lg:static lg:flex lg:flex-row lg:gap-7 lg:p-0`}>
          {nav.map((n) => (
            <Link key={n} href={`/${n}`} onClick={() => setOpen(false)} aria-current={path === `/${n}` ? "page" : undefined} className="capitalize text-slate-600 hover:text-blue-600 aria-[current=page]:text-blue-600">{n}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn bg-blue-600 !py-2 text-white lg:-my-2">Let’s Talk →</Link>
        </nav>
      </div>
    </header>
  );
}
