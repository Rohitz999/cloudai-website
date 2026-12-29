import { PageHero } from "@/components/PageHero";
import { TechList } from "@/components/blocks";
export const metadata = { title: "Technology" };
export default function Technology() {
  return (
    <>
      <PageHero title="Technology" intro="The tools we design and build with, from cloud foundations to intelligent monitoring." />
      <div className="bg-[#f3f7fe] py-20"><div className="wrap"><h2 className="sr-only">Technology categories</h2><TechList /></div></div>
    </>
  );
}
