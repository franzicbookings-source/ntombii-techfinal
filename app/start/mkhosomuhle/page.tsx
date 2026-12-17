import type { Metadata } from "next";
import { Italiana, Jost } from "next/font/google";
import { pageMetadata } from "@/components/site-seo";
import { ProjectBrief } from "@/components/project-brief";

// The two typefaces from her proposal, so the lettering samples and the mini store look like her store.
const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-jost", display: "swap" });

// A private brief for one client's store, shared with her by link. Kept out of search results.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mkhosomuhle Store Brief",
    description: "Brand and store questions for the Mkhosomuhle online store, by Ntombii Tech.",
    path: "/start/mkhosomuhle",
  }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return <div className={`${italiana.variable} ${jost.variable}`}><ProjectBrief flowId="mkhosomuhle" /></div>;
}
