import { Section } from "@/components/ui";
import { ProjectGrid } from "@/components/blocks";
export const metadata = { title: "Projects" };
export default function Projects() {
  return <Section page title="Engineering demonstrations" intro="These are illustrative designs. None is a verified customer engagement."><ProjectGrid /></Section>;
}
