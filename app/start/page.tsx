import type { Metadata } from "next";
import { pageMetadata } from "@/components/site-seo";
import { ProjectBrief } from "@/components/project-brief";

// A brief for new clients to fill in before a quote. Shared by link, so it stays out of search results.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Plan Your Website",
    description: "Answer a few quick questions about your business and website. Your answers go to Ntombii Tech on WhatsApp for a plan and a quote.",
    path: "/start",
  }),
  robots: { index: false, follow: true },
};

export default function Page() { return <ProjectBrief />; }
