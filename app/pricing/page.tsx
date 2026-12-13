import { packagePriceSummary, portfolioPackage, websitePackages } from "@/components/website-packages";
import { businessId, pageMetadata, siteUrl } from "@/components/site-seo";
import { PricingPage } from "@/components/inner-pages";
import { StructuredData } from "@/components/structured-data";
export const metadata = pageMetadata({ title: `Website Prices in South Africa | From ${portfolioPackage.price}`, description: `${packagePriceSummary} Compare features and setup costs.`, path: "/pricing" });
const pricingData = {
  "@context": "https://schema.org", "@type": "Service",
  "@id": `${siteUrl}/pricing#service`,
  name: "Website design packages",
  url: `${siteUrl}/pricing`,
  provider: { "@id": businessId },
  serviceType: "Website design and development",
  areaServed: { "@type": "Country", name: "South Africa" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website packages",
    itemListElement: websitePackages.map(item => ({
      "@type": "Offer",
      name: item.name,
      description: item.note,
      url: `${siteUrl}/pricing#packages`,
      priceSpecification: { "@type": "PriceSpecification", minPrice: Number(item.price.replace(/[^0-9]/g, "")), priceCurrency: "ZAR" },
    })),
  },
};
export default function Page() { return <><StructuredData data={pricingData} /><PricingPage /></>; }
