import { LocationProof } from "@/components/location-proof";
import { awardArticlePath } from "@/components/web-design-award";
import { packagePriceSummary, packageSetupNote, packageSupport } from "@/components/website-packages";
import { LocationFaq } from "@/components/location-faq";
import { ContentIllustration } from "@/components/content-illustration";
import { breadcrumbSchema, businessId, pageMetadata, siteUrl } from "@/components/site-seo";
import { StructuredData } from "@/components/structured-data";
import Link from "next/link";
import { ProjectMotion } from "@/components/project-motion";
import { projectById } from "@/components/portfolio-projects";
import { InnerPage } from "@/components/inner-pages";

export const metadata = pageMetadata({
  title: "Website Design in Newcastle, KZN",
  description: "Business and e-commerce websites built in Newcastle for Osizweni, Madadeni and the rest of KwaZulu-Natal. See our Newcastle projects, prices and process.",
  path: "/website-design-kzn",
});

const quote = "https://wa.me/27812360230?text=" + encodeURIComponent("Hi Ntombii Tech, I'd like a quote for a website for my business in KZN.");

const service = {
  "@context": "https://schema.org", "@type": "Service",
  "@id": `${siteUrl}/website-design-kzn#service`,
  name: "Website design in Newcastle and KwaZulu-Natal",
  url: `${siteUrl}/website-design-kzn`,
  provider: { "@id": businessId },
  serviceType: ["Business websites", "E-commerce websites", "Website redesigns", "Website maintenance", "Local SEO"],
  description: "Website design and development from Newcastle for businesses in Newcastle, Madadeni, Osizweni and across KwaZulu-Natal, with meetings by appointment and remote planning, review and support.",
  areaServed: ["Newcastle", "Madadeni", "Osizweni", "Dundee", "Utrecht", "eMadlangeni", "Vryheid", "Nqutu", "KwaZulu-Natal"].map(name => ({ "@type": "Place", name })),
};

const questions = [
  { question: "How much does a website cost in Newcastle?", answer: `${packagePriceSummary} ${packageSetupNote} Domain and hosting costs are confirmed in your quote.` },
  { question: "Can we meet in person in Newcastle?", answer: "Yes. We are based in Newcastle and meet clients by appointment. Send us a WhatsApp message with your area and what you need, and we will arrange a time. You can also do the whole project over WhatsApp and online calls." },
  { question: "Do you build websites for businesses in Madadeni, Osizweni, Dundee or Vryheid?", answer: "Yes. We work with businesses in Madadeni, Osizweni, Dundee, Utrecht, eMadlangeni, Vryheid, Nqutu and the rest of KwaZulu-Natal. Businesses further away, such as in Durban or Pietermaritzburg, can follow the whole process online." },
  { question: "How long does a website take to build?", answer: "It depends on the number of pages, the features and how quickly the content is ready. We agree on the timeline with you in the quote, before any work starts, so you know when to expect each stage." },
  { question: "Do I need to have the words and photos ready?", answer: "Bring what you have. We help organise it and point out what is missing. Your own photos of your business, products and team work best. Extra writing, photography or paid images are agreed in the quote." },
  { question: "Will my website show up on Google?", answer: "Every package includes a basic search engine optimisation (SEO) setup, so Google can find and understand your pages. We can also help you set up your Google Business Profile so you appear on Google Maps in Newcastle. No company can guarantee a particular ranking." },
  { question: "Can customers order from my website?", answer: "Yes. Shopify e-commerce websites take online payments, with products, sizes and stock you can manage yourself. If you prefer, customers can choose products on your site and send the order to you on WhatsApp." },
  { question: "What happens after the website is live?", answer: `${packageSupport} After that we can quote for updates, new pages, maintenance or local SEO as your business grows.` },
] as const;

export default function KznWebsiteDesignPage() {
  return <InnerPage>
    <StructuredData data={service} />
    <StructuredData data={breadcrumbSchema("/website-design-kzn", [["Home", "/"], ["Web development", "/services/websites"], ["Website design in Newcastle, KZN", "/website-design-kzn"]])} />
    <section className="detail-hero"><div className="wrap detail-hero-grid">
      <div>
        <Link className="inner-back" href="/services/websites">← Website services</Link>
        <h1>Website design in Newcastle, KZN, and across KwaZulu-Natal.</h1>
        <p className="detail-intro">Ntombii Tech is a website design studio based in Newcastle. We build business and e-commerce websites for Newcastle, Osizweni, Madadeni and the rest of KZN. Show your services or products, and let customers enquire or order from their phones.</p>
        <a className="button button-white" href={quote} target="_blank" rel="noreferrer">Ask for a website quote <span aria-hidden="true">↗</span></a>
        <LocationProof />
      </div>
      <ProjectMotion project={projectById("snesenzo-security")} />
    </div></section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>Plan and review your website with us.</h2></div><div className="depth-prose"><p>We work from Newcastle, KZN, and Pretoria, Gauteng, and handle projects across KwaZulu-Natal over WhatsApp and online calls. Meetings near Newcastle are by appointment.</p><p>Whether it’s your first site, a redesign or an e-commerce website, we agree on the pages, features, price and timeline before starting. You review the site with us on phones and desktops before launch.</p></div></section>

    <section className="kzn-coverage wrap"><div><h2>Website design in your part of KZN.</h2></div><div><p>A shop may need product pages and orders; a contractor may need service details and a quote form. Tell us about your customers and the work you do so we can recommend the pages you need.</p><p>Businesses in Durban, Pietermaritzburg and other KZN towns can follow the whole process online. Send your town, business details and photos. We’ll plan and review the site with you without you needing to travel to Newcastle.</p></div></section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>Websites we’ve built in Newcastle.</h2></div><div className="depth-prose"><p>La Raza, a new restaurant and cocktail lounge in Newcastle, started with a launch page where guests sign up for news and specials and job seekers apply with their CV. Online ordering comes in phase two.</p><p>Keep Newcastle Alive With Possibilities supports families and creates local work in Newcastle. Its website shows residents how to ask for help and lets supporters volunteer or contribute.</p><div className="website-context-links"><Link href="/work/la-raza">La Raza restaurant launch page <span aria-hidden="true">↗</span></Link><Link href="/work/keep-newcastle-alive">Keep Newcastle Alive website <span aria-hidden="true">↗</span></Link><Link href="/articles/keep-newcastle-alive-community-website">The story behind the Keep Newcastle Alive website <span aria-hidden="true">↗</span></Link><Link href="/articles/la-raza-restaurant-website-in-phases">How we planned La Raza’s website in phases <span aria-hidden="true">↗</span></Link><Link href="/articles/website-design-newcastle-business-guide">What a Newcastle business website needs <span aria-hidden="true">↗</span></Link><Link href="/articles/get-found-google-ai-search">How Newcastle businesses get found on Google <span aria-hidden="true">↗</span></Link></div></div></section>

    <section className="kzn-coverage wrap"><div><h2>Websites for Newcastle businesses.</h2></div><div><p>Most Newcastle customers find a business on their phone, through Google, Facebook or a WhatsApp link a friend shares. A good website gives them your services, prices, photos and location in one place, with a button to message you.</p><p>We build websites for restaurants and venues that want bookings and specials sign-ups, salons and beauty businesses that want to show their prices, contractors and security companies that want quote requests, and clothing brands that want to sell online.</p><p>We cover Newcastle, Madadeni, Osizweni, Dundee, Utrecht, eMadlangeni, Vryheid and Nqutu. Tell us your area when you enquire.</p></div></section>

    <section className="depth-points wrap" aria-label="Website project steps">
      <article><ContentIllustration kind="chat" /><h3>Tell us what you need</h3><p>Share what your business does, your location and what the website should help people do.</p></article>
      <article><ContentIllustration kind="review" /><h3>Agree on a quote</h3><p>We plan the pages and features together. {packagePriceSummary} The final price depends on the scope.</p></article>
      <article><ContentIllustration kind="browser" /><h3>Build and review</h3><p>We create the site, check it with you on phones and desktops, then prepare it to launch.</p></article>
    </section>

    <section className="depth-section wrap"><div className="depth-intro"><h2>See the work for yourself.</h2></div><div className="depth-prose"><p>The Legend Black Jesus store lets shoppers browse clothing and order on WhatsApp. Snesenzo Security Group’s website explains its services and helps visitors request a quote. Explore the projects below.</p><div className="website-context-links"><Link href="/work">Explore our website projects <span aria-hidden="true">↗</span></Link><Link href="/work/snesenzo-security">Security company website <span aria-hidden="true">↗</span></Link><Link href="/website-design-pretoria">Website design in Pretoria and Centurion <span aria-hidden="true">↗</span></Link><Link href="/pricing">View website packages <span aria-hidden="true">↗</span></Link><Link href={`${awardArticlePath}#phone-check`}>Check your own website on a phone</Link></div></div></section>

    <LocationFaq heading="Questions Newcastle businesses ask." path="/website-design-kzn" questions={questions} />

    <section className="kzn-final"><div className="wrap"><h2>Tell us about your business.</h2><p>Send us your town, what you do and the kind of website you have in mind. We’ll discuss the pages and quote with you.</p><a className="button button-white" href={quote} target="_blank" rel="noreferrer">Request a website quote <span aria-hidden="true">↗</span></a></div></section>
  </InnerPage>;
}
