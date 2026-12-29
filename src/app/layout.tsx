import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import Link from "next/link";
import { Header } from "@/components/Header";
import { nav, site } from "@/lib/config";
import "@fontsource-variable/fredoka";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: Cloud, DevOps and AI engineering`, template: `%s | ${site.name}` },
  description: "Cloud infrastructure, software delivery automation and AI-powered operations.",
  openGraph: { siteName: site.name, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="border-t border-slate-200 py-10 text-slate-600">
          <div className="wrap flex flex-wrap justify-between gap-6">
            <p><strong className="text-slate-900">{site.name}</strong><br />{site.tagline}</p>
            <nav className="flex flex-wrap gap-5">{nav.map((n) => <Link key={n} href={`/${n}`} className="capitalize hover:text-blue-600">{n}</Link>)}</nav>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
