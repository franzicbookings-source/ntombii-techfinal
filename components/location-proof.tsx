import Link from "next/link";
import { portfolioProjects } from "./portfolio-projects";
import { awardArticlePath } from "./web-design-award";
import { businessPackage } from "./website-packages";

// Three quick facts under a location page's hero, so visitors see proof before they scroll.
export function LocationProof() {
  return <ul className="location-proof" aria-label="Why businesses choose Ntombii Tech">
    <li><strong>{portfolioProjects.length}</strong><Link href="/work">websites launched</Link></li>
    <li><strong>2026</strong><Link href={awardArticlePath}>Web Design Award</Link></li>
    <li><strong>{businessPackage.price}</strong><Link href="/pricing">business sites from</Link></li>
  </ul>;
}
