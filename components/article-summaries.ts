import { awardArticleSlug } from "./web-design-award";

export type ArticleSummary = {
  slug: string; title: string; seoTitle: string; description: string; category: string;
  summary: string; datePublished: string; author: string; readingMinutes: number;
  image: string; imageAlt: string; imageProjectID?: string;
  imageCaption?: string; imageWidth?: number; imageHeight?: number;
  imagePresentation?: "product";
};

export const awardStory: ArticleSummary = {
  slug: awardArticleSlug,
  title: "Ntombii Tech wins a 2026 Web Design Award",
  seoTitle: "Ntombii Tech Wins a 2026 Web Design Award",
  description: "ntombii.tech has won a 2026 Web Design Award from Web-Design.co.za. How the award is judged, what it took to qualify and how to check your own website.",
  category: "Studio notes",
  summary: "Web-Design.co.za has given ntombii.tech, our studio’s own website, a 2026 Web Design Award. Websites are scored on design, ease of use and speed, and only those that score 90% or more win.",
  datePublished: "2026-11-25",
  author: "Ntombii Tech",
  readingMinutes: 3,
  image: "/images/ntombii-2026-web-design-award.jpg",
  imageAlt: "The 2026 Web Design Award winner badge beside Ntombii Tech’s homepage on a phone",
  imageCaption: "The award is for ntombii.tech, our studio’s own website.",
  imageWidth: 1200,
  imageHeight: 630,
};

export const laRazaStory: ArticleSummary = {
  "slug": "la-raza-restaurant-website-in-phases",
  "title": "How we’re building the La Raza restaurant website",
  "seoTitle": "La Raza Restaurant Website in Newcastle, KZN",
  "description": "How we're building La Raza's website in Newcastle, KZN: a launch page with a countdown, email and WhatsApp sign-ups and CV applications now, and online ordering next.",
  "category": "Web development",
  "summary": "La Raza restaurant and cocktail lounge is in Newcastle, KwaZulu-Natal. We started with a launch page where guests can sign up for news and job seekers can apply. Online ordering comes in phase two.",
  "datePublished": "2026-11-25",
  "author": "Ntombii Tech",
  "image": "/images/work-new/la-raza-desktop.webp",
  "imageAlt": "La Raza launch page with its gold logo, the line ‘Something extraordinary is coming to Newcastle’ and a countdown",
  "imageProjectID": "la-raza",
  "imageWidth": 1440,
  "imageHeight": 1000,
  "readingMinutes": 4
};

export const snesenzoStory: ArticleSummary = {
  "slug": "snesenzo-security-company-website-kzn",
  "title": "A security company website built on trust: Snesenzo Security Group",
  "seoTitle": "Security Company Website in KZN | Snesenzo Security",
  "description": "How we built the Snesenzo Security Group website: proof of registration up front, ten services with their own quote buttons, a three-step quote request and a 24/7 number on every page.",
  "category": "Web development",
  "summary": "Snesenzo Security Group protects people, property and operations across KwaZulu-Natal, Mpumalanga and Gauteng from its base in Utrecht. Here’s how we built a website that earns a buyer’s trust before the first phone call.",
  "datePublished": "2026-12-13",
  "author": "Ntombii Tech",
  "image": "/images/work-security-detail.jpg",
  "imageAlt": "Snesenzo Security Group service page presenting its protection services",
  "imageProjectID": "snesenzo-security",
  "imageWidth": 1440,
  "imageHeight": 1000,
  "readingMinutes": 5
};

export const fridayStory: ArticleSummary = {
  "slug": "friday-consulting-website-pietermaritzburg",
  "title": "A consulting website that explains itself: Friday Consulting",
  "seoTitle": "Consulting Company Website, Pietermaritzburg | Friday",
  "description": "How we built the Friday Consulting website in Pietermaritzburg: six clear service areas, project experience with the company’s role named, and an enquiry form that drafts the email for you.",
  "category": "Web development",
  "summary": "Friday Consulting is a Pietermaritzburg company working in business advice, project management, town planning, GIS and more. We built a website that makes a wide-ranging firm easy to understand and easy to brief.",
  "datePublished": "2026-12-13",
  "author": "Ntombii Tech",
  "image": "/images/work-new/friday-consulting-detail.webp",
  "imageAlt": "Friday Consulting service areas and specialist support",
  "imageProjectID": "friday-consulting",
  "imageWidth": 1440,
  "imageHeight": 973,
  "readingMinutes": 5
};

export const keepNewcastleAliveStory: ArticleSummary = {
  "slug": "keep-newcastle-alive-community-website",
  "title": "A community website for Newcastle: Keep Newcastle Alive With Possibilities",
  "seoTitle": "Community Organisation Website, Newcastle KZN | KNAWP",
  "description": "How we built the Keep Newcastle Alive website in Newcastle, KZN: real community stories, a respectful way to ask for help, and simple ways to volunteer, sponsor or donate.",
  "category": "Web development",
  "summary": "Keep Newcastle Alive With Possibilities brings neighbours together to support families, teach skills and create paid local work. Here’s how we built a website for two very different visitors: people who need help, and people who want to give it.",
  "datePublished": "2026-12-13",
  "author": "Ntombii Tech",
  "image": "/images/work-new/keep-newcastle-alive-detail.webp",
  "imageAlt": "Keep Newcastle Alive’s Get involved page with links to sponsor, volunteer or donate and a sponsorship enquiry form",
  "imageProjectID": "keep-newcastle-alive",
  "imageWidth": 1440,
  "imageHeight": 1000,
  "readingMinutes": 6
};

export const articleSummaries: readonly ArticleSummary[] = [
  awardStory,
  laRazaStory,
  {
    "slug": "moyandi-scents-ecommerce-website-durban",
    "title": "Building an online shop for a Durban candle brand: Moyandi Scents",
    "seoTitle": "E-commerce Website for a Durban Candle Brand | Moyandi",
    "description": "How we built the Moyandi Scents e-commerce website in Durban: shopping by scent, a gift box builder, two-step guest checkout, courier delivery and a private store dashboard.",
    "category": "E-commerce",
    "summary": "Moyandi Scents sells candles, reed diffusers, linen sprays and car diffusers from Durban. Here’s what went into its online shop, and what other small product brands can take from it.",
    "datePublished": "2026-11-20",
    "author": "Ntombii Tech",
    "image": "/images/work-new/moyandi-scents-detail.webp",
    "imageAlt": "Moyandi Scents gift box builder with gift combinations, prices and scent choices",
    "imageProjectID": "moyandi-scents",
    "imageWidth": 1440,
    "imageHeight": 1000,
    "readingMinutes": 4
  },
  snesenzoStory, fridayStory, keepNewcastleAliveStory,
  {
    "slug": "website-design-newcastle-business-guide",
    "title": "Website design in Newcastle, KZN: pages, features and quotes",
    "description": "Website design for Newcastle, Osizweni and Madadeni businesses in KZN. See useful pages, WhatsApp enquiries, mobile features and what to ask in a quote.",
    "category": "Web development",
    "summary": "Planning a business website in Newcastle, Osizweni or Madadeni? Here’s how to choose the pages and features you need, prepare your content and compare quotes.",
    "datePublished": "2026-10-12",
    "author": "Ntombii Tech",
    "image": "/images/work-security-desktop.jpg",
    "imageAlt": "Snesenzo Security Group website built by Ntombii Tech, with service information and a quote enquiry path",
    "imageProjectID": "snesenzo-security",
    "seoTitle": "Website Design in Newcastle, KZN | Pages & Quotes",
    "readingMinutes": 5
  },
  {
    "slug": "get-found-google-ai-search",
    "title": "Local SEO in Newcastle, KZN: Google and AI search",
    "description": "Local SEO for Newcastle, Osizweni and Madadeni businesses in KZN. Improve service pages, Google Business details and useful content for Google and AI search.",
    "category": "SEO",
    "summary": "How service pages, accurate location details and examples of your work help customers find your business on Google and understand what you offer.",
    "datePublished": "2026-10-12",
    "author": "Ntombii Tech",
    "image": "/images/web-demo-home.jpg",
    "imageAlt": "Legend Black Jesus website built by Ntombii Tech, showing the clothing collection and clear product browsing",
    "imageProjectID": "legend-black-jesus",
    "seoTitle": "Local SEO in Newcastle, KZN | Google & AI Search",
    "readingMinutes": 4
  },
  {
    "slug": "signage-newcastle-kzn-quote-guide",
    "title": "Signage in Newcastle, KZN: shop signs, artwork and quotes",
    "seoTitle": "Signage in Newcastle, KZN | Shop Signs & Quotes",
    "description": "Signage in Newcastle, KZN. Ntombii Tech welcomes Osizweni and Madadeni business enquiries. Send measurements, artwork and location details for a quote.",
    "category": "Signage & branding",
    "summary": "Ordering a sign for your shop or office? Here’s what to measure, what artwork to send and what to check before approving a quote.",
    "datePublished": "2026-10-12",
    "author": "Ntombii Tech",
    "image": "/images/signage-shopfront-mockup.webp",
    "imageAlt": "Ntombii Tech shop-sign and pavement-sign design mockup on a business frontage",
    "imageCaption": "Business signage design mockup using the Ntombii Tech logo.",
    "imageWidth": 1536,
    "imageHeight": 1024,
    "readingMinutes": 3
  },
  {
    "slug": "business-printing-newcastle-kzn-guide",
    "title": "Printing in Newcastle, KZN: business cards, flyers and T-shirts",
    "seoTitle": "Business Printing Guide for Newcastle, KZN",
    "description": "Business cards, flyers and T-shirt printing in Newcastle, KZN. Ntombii Tech welcomes Osizweni and Madadeni enquiries. Send artwork and quantities for a quote.",
    "category": "Printing",
    "summary": "A guide to ordering business cards, flyers and branded T-shirts: quantities, artwork, finishes and the details that affect your quote.",
    "datePublished": "2026-10-12",
    "author": "Ntombii Tech",
    "image": "/images/business-printing-mockup.webp",
    "imageAlt": "Ntombii Tech branded business cards, flyers and a white T-shirt in a print design mockup",
    "imageCaption": "Business-card, flyer and branded T-shirt design mockup.",
    "imageWidth": 1536,
    "imageHeight": 1024,
    "readingMinutes": 3
  },
  {
    "slug": "printer-toner-ink-newcastle-kzn-guide",
    "title": "Toner and ink in Newcastle, KZN: printer cartridges and orders",
    "seoTitle": "Toner & Ink in Newcastle, KZN | Printer Cartridges",
    "description": "Need toner or ink in Newcastle, Osizweni or Madadeni, KZN? Send your printer model and cartridge code to Ntombii Tech for an availability check and quote.",
    "category": "Ink & toner",
    "summary": "Find your printer model and cartridge code, check ink and toner options, and know what to confirm before ordering a replacement.",
    "datePublished": "2026-10-12",
    "author": "Ntombii Tech",
    "image": "/images/ink-toner-product-illustration.webp",
    "imageAlt": "Illustrative toner cartridge, ink cartridge and ink bottles for a guide to printer supply enquiries",
    "imageCaption": "Product illustration. Supply type, stock and compatibility are checked for each enquiry.",
    "imageWidth": 1536,
    "imageHeight": 1024,
    "imagePresentation": "product",
    "readingMinutes": 3
  }
];
