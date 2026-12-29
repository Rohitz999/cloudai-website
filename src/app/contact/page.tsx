import { site } from "@/lib/config";
import { ContactForm } from "./ContactForm";
export const metadata = { title: "Contact" };
export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service = "" } = await searchParams;
  return (
    <div className="bg-[#f3f7fe] pb-20">
      <div className="band py-16 text-white"><div className="wrap"><h1 className="text-4xl font-semibold md:text-5xl">Start a conversation</h1><p className="mt-3">Tell us about your infrastructure challenge or new initiative.</p></div></div>
      <div className="wrap mt-8 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl bg-white p-6 shadow-lg md:p-10"><ContactForm key={service} service={service} /></div>
        <aside className="band rounded-3xl p-8 text-white">
          <h2 className="text-2xl font-semibold">Direct contact</h2>
          <p className="my-4">Include your current stack, the problem you face and your timeline.</p>
          <p><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-2">LinkedIn: {site.linkedin ? <a className="underline" href={site.linkedin}>Company page</a> : "coming soon"}</p>
        </aside>
      </div>
    </div>
  );
}
