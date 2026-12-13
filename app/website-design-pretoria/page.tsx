import { LocationProof } from "@/components/location-proof";
import { awardArticlePath } from "@/components/web-design-award";
import { businessPackage, packagePriceSummary, packageSetupNote, packageSupport, shopifyPackage } from "@/components/website-packages";
import { LocationFaq } from "@/components/location-faq";
import Link from "next/link";
import { ContentIllustration } from "@/components/content-illustration";
import { InnerPage } from "@/components/inner-pages";
import { meetingInformation, pretoriaAreas } from "@/components/locations";
import { ProjectMotion } from "@/components/project-motion";
import { projectById } from "@/components/portfolio-projects";
import { breadcrumbSchema, businessId, pageMetadata, siteUrl } from "@/components/site-seo";
import { StructuredData } from "@/components/structured-data";

export const metadata = pageMetadata({
  title: "Website Design in Pretoria & Centurion",
  description: `Website design in Pretoria and Centurion. Business websites from ${businessPackage.price} and Shopify online stores from ${shopifyPackage.price}, planned with you over WhatsApp or in person.`,
  path: "/website-design-pretoria",
});

const quote = "https://wa.me/27812360230?text=" + encodeURIComponent("Hi Ntombii Tech, I'd like a website quote for my business in Pretoria or Centurion. My area is: ");
const service = {
  "@context": "https://schema.org", "@type": "Service",
  "@id": `${siteUrl}/website-design-pretoria#service`,
  name: "Website design in Pretoria and Centurion",
  url: `${siteUrl}/website-design-pretoria`,
  provider: { "@id": businessId },
  serviceType: ["Business websites", "E-commerce websites", "Website redesigns", "Website maintenance", "Local SEO"],
  description: "Website design and digital support for businesses in Pretoria and Centurion, with meetings by appointment and remote planning, review and support.",
  areaServed: pretoriaAreas.map(name => ({ "@type": "Place", name })),
};

const questions = [
  { question: "How much does a website cost in Pretoria?", answer: `${packagePriceSummary} ${packageSetupNote} Packages include two rounds of changes at each stage. Domain, hosting and any third-party costs are confirmed in your quote.` },
  { question: "Can we meet in Pretoria or Centurion?", answer: "Yes, by appointment. Message us with your area and what you need so we can confirm a time and place. You can also handle the whole project over WhatsApp and online calls." },
  { question: "Which areas of Pretoria do you cover?", answer: "We take website enquiries across Pretoria and Centurion, including Pretoria East, Pretoria North, Hatfield, Brooklyn, Lynnwood, Menlyn, Irene and Lyttelton. Tell us your area when you enquire." },
  { question: "How long does a website take to build?", answer: "It depends on the number of pages, the features and how quickly the content is ready. We agree on the timeline with you in the quote, before any work starts." },
  { question: "Can you redesign my existing website?", answer: "Yes. Send us the link and tell us what is not working. We review the content, design and phone layout first, then quote for a redesign or for the specific fixes it needs." },
  { question: "Will my website show up on Google?", answer: "Every package includes a basic search engine optimisation (SEO) setup, so Google can find and understand your pages. We can also review your Google Business Profile and local search details. No company can guarantee a particular ranking." },
  { question: "Can you help after the website launches?", answer: `${packageSupport} We can quote separately for ongoing maintenance, content changes, new pages or local SEO as your business grows.` },
  { question: "Do I need a Google Business Profile as well as a website?", answer: "They do different jobs, so most local businesses should have both. Your Google Business Profile helps you show up on Google Maps when someone nearby searches for your service. Your website gives them the detail, photos and prices that convince them to get in touch. We can link the two and check that your name, number and area match on both." },
  { question: "Can customers contact me on WhatsApp from the website?", answer: "Yes. Every package includes a WhatsApp button, and we can add quote forms that open a WhatsApp message with the customer’s details already filled in, so enquiries arrive where you already reply." },
  { question: "Can you build a website for a business that is just starting?", answer: "Yes. A simple Portfolio or Business website is a good first step. If you still need to register the company or set up a supplier profile, we can help with that too on request." },
  { question: "Do you offer digital tools and training too?", answer: "Yes, on request. We can discuss practical ChatGPT training and digital workflows for your team, online or by appointment. We agree on the task, tools, subscriptions and scope before setup." },
] as const;

export default function PretoriaWebsiteDesignPage() {
  return <InnerPage>
    <StructuredData data={service} />
    <StructuredData data={breadcrumbSchema("/website-design-pretoria", [["Home", "/"], ["Web development", "/services/websites"], ["Website design in Pretoria & Centurion", "/website-design-pretoria"]])} />
    <section className="detail-hero"><div className="wrap detail-hero-grid">
      <div>
        <Link className="inner-back" href="/services/websites">← Website services</Link>
        <h1>Website design in Pretoria and Centurion.</h1>
        <p className="detail-intro">We build business and e-commerce websites for Pretoria and Centurion. Show your services, share your work and let customers request a quote or place an order from their phones.</p>
        <a className="button button-white" href={quote} target="_blank" rel="noreferrer">Discuss your website <span aria-hidden="true">↗</span></a>
        <LocationProof />
      </div>
      <ProjectMotion project={projectById("legend-black-jesus")} />
    </div></section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>Work directly with our team.</h2></div><div className="depth-prose">
      <p>You work with the people designing and building your site. We plan the pages and content with you, agree on the price and timeline, then review the website together before launch.</p>
      <p>{meetingInformation} Send your business name, area and an example of the kind of website you need. If you already have a site, share the link and tell us what you’d like to improve.</p>
    </div></section>

    <section className="kzn-coverage wrap"><div><h2>Websites, stores and ongoing support.</h2></div><div>
      <p>We build service pages with work examples and quote forms, and e-commerce websites with product details and ordering options. If you already have a website, we can review its content, design and phone layout before quoting for a redesign.</p>
      <p>Updates, maintenance and local SEO are available too. We can improve page titles, service information and location details to help search engines understand your site. No particular search ranking is guaranteed.</p>
      <p>We take website enquiries across Pretoria and Centurion, including Pretoria East, Pretoria North, Hatfield, Brooklyn, Lynnwood and Menlyn, as well as Irene and Lyttelton. Tell us your area when you enquire so we can discuss any meeting arrangements.</p>
    </div></section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>Websites for Pretoria and Centurion businesses.</h2></div><div className="depth-prose">
      <p>Pretoria customers compare a few businesses on their phones before they call anyone. Your website has to show what you do, where you work and what it costs to get started, then make it easy to send a WhatsApp message or a quote request.</p>
      <p>We build for service businesses that need quote requests, such as consultants, contractors and security companies, and for shops and clothing brands that want to sell online. Every site is planned around the questions your customers ask before they buy.</p>
    </div></section>

    <section className="depth-points wrap" aria-label="Website project steps">
      <article><ContentIllustration kind="chat" /><h3>Plan the pages</h3><p>We ask what you offer, who your customers are and what they should do on the site. Bring your logo, photos and any existing content.</p></article>
      <article><ContentIllustration kind="review" /><h3>Agree on the work</h3><p>You receive a scope, price and timeline covering the pages, features and content. We confirm domain, hosting and third-party costs in the quote.</p></article>
      <article><ContentIllustration kind="browser" /><h3>Build, review and launch</h3><p>We review the site with you on phones and desktops, check the enquiry or ordering path, and prepare it to go live. Website packages include 14 days of support after launch.</p></article>
    </section>

    <section className="area-grid wrap" aria-labelledby="pretoria-areas">
      <div><h2 id="pretoria-areas">Areas we cover in Pretoria and Centurion.</h2><p>Meetings are by appointment, and everything else can happen over WhatsApp and online calls.</p></div>
      <ul>{pretoriaAreas.map(area => <li key={area}>{area}</li>)}</ul>
    </section>

    <section className="depth-points wrap" aria-label="What a Pretoria business website needs">
      <article><ContentIllustration kind="chat" /><h3>Fast on mobile data</h3><p>Most visitors arrive on a phone, often on mobile data. We compress images and keep pages light so your site opens quickly and does not cost your customers data.</p></article>
      <article><ContentIllustration kind="review" /><h3>Clear prices and services</h3><p>People compare a few businesses before they call. Clear services, starting prices and real photos help them choose you without needing to ask the basics first.</p></article>
      <article><ContentIllustration kind="browser" /><h3>Found on Google</h3><p>We set up page titles, descriptions and location details so Google understands where you work, and we can link your Google Business Profile to the site.</p></article>
    </section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>Some of our website work.</h2></div><div className="depth-prose">
      <p>Snesenzo Security Group’s site explains its services and collects quote enquiries. Legend Black Jesus lets shoppers choose clothing and order on WhatsApp. Friday Consulting presents six service areas and helps visitors prepare a project brief.</p>
      <div className="website-context-links">
        <Link href="/work/snesenzo-security">Snesenzo Security Group <span aria-hidden="true">↗</span></Link>
        <Link href="/work/legend-black-jesus">Legend Black Jesus <span aria-hidden="true">↗</span></Link>
        <Link href="/work/friday-consulting">Friday Consulting <span aria-hidden="true">↗</span></Link>
        <Link href="/articles/snesenzo-security-company-website-kzn">How we planned the Snesenzo Security website <span aria-hidden="true">↗</span></Link>
        <Link href="/articles/friday-consulting-website-pietermaritzburg">How we built the Friday Consulting website <span aria-hidden="true">↗</span></Link>
        <Link href="/articles/get-found-google-ai-search">How local businesses get found on Google <span aria-hidden="true">↗</span></Link>
        <Link href={`${awardArticlePath}#phone-check`}>Check your own website on a phone</Link>
      </div>
    </div></section>

    <LocationFaq heading="Before we start." path="/website-design-pretoria" questions={questions} />
    <section className="wrap"><div className="website-context-links"><Link href="/pricing">Compare website packages <span aria-hidden="true">↗</span></Link><Link href="/services/ai-digital-tools">Explore digital tool support <span aria-hidden="true">↗</span></Link><Link href="/reviews">Read client reviews <span aria-hidden="true">↗</span></Link></div></section>

    <section className="kzn-final"><div className="wrap"><h2>What should your website do?</h2><p>Send your business name, your area in Pretoria or Centurion and what you have in mind. We’ll discuss the pages, features and quote with you.</p><a className="button button-white" href={quote} target="_blank" rel="noreferrer">Ask for a website quote <span aria-hidden="true">↗</span></a><div className="website-context-links"><Link href="/website-design-kzn">Website design in KZN <span aria-hidden="true">↗</span></Link><Link href="/contact">Contact details <span aria-hidden="true">↗</span></Link></div></div></section>
  </InnerPage>;
}
