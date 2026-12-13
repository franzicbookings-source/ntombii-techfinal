import type { Metadata } from "next";
import { pageMetadata } from "@/components/site-seo";
import { ProjectBrief } from "@/components/project-brief";

// A private brief for one client's store, shared with her by link. Kept out of search results.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mkhosomuhle Store Brief",
    description: "Brand and store questions for the Mkhosomuhle online store, by Ntombii Tech.",
    path: "/start/mkhosomuhle",
  }),
  robots: { index: false, follow: false },
};

export default function Page() { return <ProjectBrief flowId="mkhosomuhle" />; }
