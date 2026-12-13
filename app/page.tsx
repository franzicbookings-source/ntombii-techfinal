import { HomePage } from "@/components/home-page";
import { portfolioSchema } from "@/components/site-seo";
import { StructuredData } from "@/components/structured-data";
import { homeFaqs } from "@/components/home-faqs";
import { siteUrl } from "@/components/site-seo";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const faqData = {
  "@context": "https://schema.org", "@type": "FAQPage", "@id": `${siteUrl}/#faq`,
  mainEntity: homeFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
};

export default function Page() {
  return <><StructuredData data={portfolioSchema("/")} /><StructuredData data={faqData} /><HomePage /></>;
}

