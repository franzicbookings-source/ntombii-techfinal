import Link from "next/link";
import { portfolioProjects, type PortfolioProject } from "./portfolio-projects";
import { ProjectMotion } from "./project-motion";
import { WorkCategories } from "./work-categories";
import "./portfolio-index.css";

function firstSentence(text: string) {
  return text.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? text;
}

function ProjectCaption({ project }: { project: PortfolioProject }) {
  return <div className="work-edition-caption">
    <div>
      <h2><Link href={project.caseStudyUrl ?? project.url}>{project.previewName}<span className="sr-only"> project</span></Link></h2>
      <p>{project.category}</p>
      <p className="work-edition-summary">{firstSentence(project.description)}</p>
    </div>
    <a className="work-edition-visit" href={project.url} target="_blank" rel="noreferrer">
      Live site<span className="sr-only"> for {project.previewName}</span>
    </a>
  </div>;
}

export function PortfolioIndex() {
  const [lead, ...projects] = portfolioProjects;

  return <div className="work-edition wrap">
    <header className="work-edition-masthead">
      <h1>Website projects.</h1>
      <WorkCategories active="websites" />
      <p className="work-edition-intro">Websites we have designed and built for businesses and organisations in Newcastle, across KwaZulu-Natal and beyond. Open a project to see what we built and why, or visit the live site.</p>
    </header>

    <section id="portfolio" aria-label="Website projects by Ntombii Tech">
      <article className="work-edition-feature" id={lead.id}>
        <div className="work-edition-diptych">
          <ProjectMotion project={lead} priority />
          <div className="work-edition-detail">
            <img src={lead.detail.src} alt={lead.id === "la-raza" ? "The cream hiring invitation from the La Raza website, tucked into an open envelope" : lead.detail.alt} loading="lazy" decoding="async" />
          </div>
        </div>
        <ProjectCaption project={lead} />
      </article>

      <div className="work-edition-collection">
        {projects.map(project => <article className="work-edition-entry" key={project.id} id={project.id}>
          <ProjectMotion project={project} />
          <ProjectCaption project={project} />
        </article>)}
      </div>
    </section>

    <aside className="work-edition-reading" aria-label="Project stories and planning guide">
      <Link href="/articles/snesenzo-security-company-website-kzn">The Snesenzo Security story</Link>
      <Link href="/articles/friday-consulting-website-pietermaritzburg">The Friday Consulting story</Link>
      <Link href="/articles/keep-newcastle-alive-community-website">The Keep Newcastle Alive story</Link>
      <Link href="/articles/moyandi-scents-ecommerce-website-durban">The Moyandi Scents story</Link>
      <Link href="/articles/website-design-newcastle-business-guide">Read our website planning guide</Link>
    </aside>
  </div>;
}
