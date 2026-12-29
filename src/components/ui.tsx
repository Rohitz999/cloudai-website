import Link from "next/link";
import type { ReactNode } from "react";

export function Button({ href, children, ghost }: { href: string; children: ReactNode; ghost?: boolean }) {
  return <Link href={href} className={ghost ? "btn border border-slate-300 hover:border-blue-600" : "btn bg-blue-600 text-white hover:bg-blue-500"}>{children}</Link>;
}
export function Section({ title, intro, children, page }: { title: string; intro?: string; children?: ReactNode; page?: boolean }) {
  const H = page ? "h1" : "h2";
  return (
    <section className="wrap py-20">
      <H className={page ? "text-4xl font-semibold tracking-tight md:text-6xl" : "text-3xl font-semibold tracking-tight"}>{title}</H>
      {intro && <p className="mt-4 max-w-2xl text-lg text-slate-600">{intro}</p>}
      {children && <div className="mt-10">{children}</div>}
    </section>
  );
}
