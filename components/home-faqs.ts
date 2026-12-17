import { packagePriceSummary, shopifyPackage, shopifyCosts } from "./website-packages";
import { meetingInformation } from "./locations";

// The homepage questions, kept outside the client component so the page can also publish them as FAQ data for Google.
export const homeFaqs: readonly (readonly [string, string])[] = [
  ["How much does a website cost?", `${packagePriceSummary} You pay these once, for the design and setup. Your final quote depends on how many pages you need, your content and any extra features. Ongoing costs, such as hosting or a Shopify subscription, are separate and we confirm them in your quote.`],
  ["What do I need to get started?", "Tell us what your business does and what you want the website to do. Send your logo, photos and any words you already have, plus a few websites you like. We’ll help you plan the pages."],
  ["How long does a website take?", "It depends on the number of pages, the features and how much of your content is ready. We agree on a timeline before we start and keep you updated along the way."],
  ["Can you redesign my current website?", "Yes. Send us the link and tell us what isn’t working. We’ll look at the layout, the words and how it works on phones, then send you a quote for the changes."],
  ["Do you build e-commerce websites?", `Yes. Our Shopify e-commerce package starts at ${shopifyPackage.price}. It includes up to 10 products to start with, a payment provider so customers can pay online, and standard delivery settings. ${shopifyCosts}`],
  ["Can I update the website myself?", "With the Business package, yes. It includes a content management system (CMS): a simple editor where you change your services, projects, photos and contact details. We show you how to use it. Portfolio websites are static, so we quote for changes. Shopify has its own dashboard for products, stock and orders. Custom operational dashboards are quoted separately."],
  ["Where are you based, and can we meet?", meetingInformation],
  ["Will my website work on phones and show up on Google?", "Yes. Every website we build works on phones. We also set up basic search engine optimisation (SEO), which helps Google understand what your business does. We offer local SEO in Newcastle, KZN, Pretoria and Centurion too. Nobody can guarantee a top position on Google, so we don’t promise one."],
  ["What happens after my website launches?", "Every package includes 14 days of support after your website goes live. After that, updates, new pages and ongoing maintenance are quoted separately."],
];
