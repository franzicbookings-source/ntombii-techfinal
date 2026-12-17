import { businessId, pageMetadata, siteUrl } from "@/components/site-seo";
import { ContactPage } from "@/components/inner-pages";
import { StructuredData } from "@/components/structured-data";
export const metadata = pageMetadata({ title: "Contact Us for a Website Quote", description: "Chat to Ntombii Tech on WhatsApp about a new website, redesign or e-commerce website. Working from Newcastle, KZN, and Pretoria, Gauteng. Meetings by appointment; online across South Africa.", path: "/contact" });
const contactData = {
  "@context": "https://schema.org", "@type": "ContactPage",
  "@id": `${siteUrl}/contact#webpage`,
  url: `${siteUrl}/contact`,
  name: "Contact Ntombii Tech",
  about: { "@id": businessId },
  mainEntity: { "@id": businessId },
};
export default function Page() { return <><StructuredData data={contactData} /><ContactPage /></>; }
