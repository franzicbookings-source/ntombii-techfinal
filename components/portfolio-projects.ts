export type PortfolioProject = {
  id: string;
  name: string;
  previewName: string;
  kind: string;
  category: string;
  description: string;
  tags: readonly string[];
  tagDescriptions: readonly string[];
  url: string;
  caseStudyUrl?: string;
  desktop: { src: string; alt: string; label: string };
  detail: { src: string; alt: string; label: string };
  mobile: { src: string; alt: string };
};

/**
 * Editorial film cut from a project's desktop, mobile and detail captures.
 * Rendered from real captures by scripts/motion (see its README to add a project).
 */
export function projectMotion(id: string) {
  const base = `/videos/work/${id}`;
  const revision = id === "friday-consulting" ? "?cut=4" : "?cut=3";
  return {
    src: `${base}.mp4${revision}`,
    poster: `${base}-poster.webp${revision}`,
    thumbnail: `${base}-thumb.webp${revision}`,
    width: 1200,
    height: 960,
  } as const;
}

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: "la-raza",
    caseStudyUrl: "/work/la-raza",
    name: "La Raza",
    previewName: "La Raza restaurant",
    kind: "Launch page (phase one)",
    category: "Restaurant & cocktail lounge · Newcastle, KZN",
    description: "La Raza is a new restaurant and cocktail lounge in Newcastle, KZN. We're building its website in two phases. Phase one is live: a launch page with a countdown to the big announcement, a sign-up for news and specials by email or WhatsApp, and a hiring page where people apply with their CV. Phase two will be the full website, where guests can order online and see their orders.",
    tags: ["Launch countdown", "Email & WhatsApp sign-ups", "CV applications"],
    tagDescriptions: ["Build excitement before opening.", "Let guests choose how to hear from you.", "Hire the team from one page."],
    url: "https://laraza.co.za/",
    desktop: { src: "/images/work-new/la-raza-desktop.webp", alt: "La Raza launch page with its gold logo, the line ‘Something extraordinary is coming to Newcastle’ and a countdown", label: "laraza.co.za" },
    detail: { src: "/images/work-new/la-raza-detail.webp", alt: "La Raza hiring section: an invitation card listing four roles beside a job application form", label: "A closer look / Hiring" },
    mobile: { src: "/images/work-new/la-raza-mobile.webp", alt: "La Raza launch page on a phone" },
  },
  {
    id: "moyandi-scents",
    caseStudyUrl: "/work/moyandi-scents",
    name: "Moyandi Scents",
    previewName: "Moyandi Scents",
    kind: "E-commerce website",
    category: "Home fragrance · Durban, South Africa",
    description: "Moyandi Scents is a Durban home-fragrance brand founded by Nokwanda Cele. We built an e-commerce website where shoppers browse candles, reed diffusers, linen sprays and car diffusers, build a gift box and check out without creating an account. A private store dashboard lets the owner manage products, stock, orders, discounts and delivery.",
    tags: ["Online shop", "Gift box builder", "Store dashboard"],
    tagDescriptions: ["Shop by product and scent.", "Put together a gift in one place.", "Run the shop without a developer."],
    url: "https://moyandiscents.co.za/",
    desktop: { src: "/images/work-new/moyandi-scents-desktop.webp", alt: "Moyandi Scents homepage with candles, a reed diffuser and linen spray under the line ‘The art of pleasant air’", label: "moyandiscents.co.za" },
    detail: { src: "/images/work-new/moyandi-scents-detail.webp", alt: "Moyandi Scents gift box builder with gift combinations, prices and scent choices", label: "A closer look / Gift boxes" },
    mobile: { src: "/images/work-new/moyandi-scents-mobile.webp", alt: "Moyandi Scents homepage on a phone" },
  },
  {
    id: "keep-newcastle-alive",
    caseStudyUrl: "/work/keep-newcastle-alive",
    name: "Keep Newcastle Alive With Possibilities",
    previewName: "Keep Newcastle Alive",
    kind: "Community initiative website",
    category: "Community development · Newcastle, KZN",
    description: "Keep Newcastle Alive With Possibilities brings neighbours together to support families, teach skills and create paid local work. We built a website where residents can find out how to ask for help and supporters can see the work, volunteer or contribute.",
    tags: ["Community programmes", "Get help", "Volunteer and donate"],
    tagDescriptions: ["See how local projects work.", "Find out who can apply for support.", "Choose how to get involved."],
    url: "https://www.keepnnalive.org.za/",
    desktop: { src: "/images/work-new/keep-newcastle-alive-desktop.webp", alt: "Keep Newcastle Alive homepage with the Explore our work button over a photo of a community visit", label: "keepnnalive.org.za" },
    detail: { src: "/images/work-new/keep-newcastle-alive-detail.webp", alt: "Keep Newcastle Alive’s Get involved page with links to sponsor, volunteer or donate and a sponsorship enquiry form", label: "A closer look / Get involved" },
    mobile: { src: "/images/work-new/keep-newcastle-alive-mobile.webp", alt: "Keep Newcastle Alive homepage on a phone with a Donate button in the header and an Explore our work button over the opening photo" },
  },
  {
    "id": "friday-consulting",
    "caseStudyUrl": "/work/friday-consulting",
    "name": "Friday Consulting",
    "previewName": "Friday Consulting",
    "kind": "Business website",
    "category": "Consulting & project support · South Africa",
    "description": "Friday Consulting offers business advice and project support across six service areas. Its website explains each service, presents project experience with the company’s role identified, and helps visitors prepare an enquiry for the team.",
    "tags": [
      "Service pages",
      "Project experience",
      "Email enquiries"
    ],
    "tagDescriptions": [
      "Find the right specialist service.",
      "Explore selected project experience.",
      "Prepare a clear project brief."
    ],
    "url": "https://www.fridayconsulting.co.za/",
    "desktop": {
      "src": "/images/work-new/friday-consulting-desktop.webp",
      "alt": "Friday Consulting homepage introducing consulting and project support",
      "label": "fridayconsulting.co.za"
    },
    "detail": {
      "src": "/images/work-new/friday-consulting-detail.webp",
      "alt": "Friday Consulting service areas and specialist support",
      "label": "A closer look / Services"
    },
    "mobile": {
      "src": "/images/work-new/friday-consulting-mobile.webp",
      "alt": "Friday Consulting website adapted for a phone"
    }
  },
  {
    "id": "fezile-security",
    "caseStudyUrl": "/work/fezile-security",
    "name": "Fezile Security Services",
    "previewName": "Fezile Security Services",
    "kind": "Business website",
    "category": "Security services · South Africa",
    "description": "Fezile Security Services offers guarding, response, monitoring and specialist protection. We built service pages and branch information so visitors can find the protection they need, request a quote or contact the right office.",
    "tags": [
      "Service pages",
      "Branch contacts",
      "Quote enquiries"
    ],
    "tagDescriptions": [
      "Service pages",
      "Branch contacts",
      "Quote enquiries"
    ],
    "url": "https://fezile-security-services.vercel.app/",
    "desktop": {
      "src": "/images/work-new/fezile-security-desktop.webp",
      "alt": "Fezile Security Services website homepage",
      "label": "fezile-security-services.vercel.app"
    },
    "detail": {
      "src": "/images/work-new/fezile-security-detail.webp",
      "alt": "Fezile Security Services website content and services",
      "label": "A closer look"
    },
    "mobile": {
      "src": "/images/work-new/fezile-security-mobile.webp",
      "alt": "Fezile Security Services website on a phone"
    }
  },
  {
    id: "legend-black-jesus",
    name: "Legend Black Jesus",
    previewName: "Legend Black Jesus",
    kind: "E-commerce website",
    category: "Fashion & lifestyle · South Africa",
    description: "Legend Black Jesus is a South African clothing brand. We built a website where shoppers can explore the collections, choose a size and colour, and continue their order on WhatsApp.",
    tags: ["Web design", "Web development", "Responsive design"],
    tagDescriptions: ["Give the brand its own space.", "Bring the products into focus.", "Browse comfortably on a phone."],
    url: "https://legendblackjesus.co.za/",
    caseStudyUrl: "/work/legend-black-jesus",
    desktop: { src: "/images/web-demo-home.jpg", alt: "Legend Black Jesus homepage with its clothing collection and brand photography", label: "legendblackjesus.co.za" },
    detail: { src: "/images/web-demo-product.jpg", alt: "Signature Tee product page with photographs, size and colour choices", label: "A closer look / Signature Tee" },
    mobile: { src: "/images/web-demo-mobile.jpg", alt: "Legend Black Jesus collection adapted for a mobile screen" },
  },
  {
    id: "snesenzo-security",
    name: "Snesenzo Security Group",
    previewName: "Snesenzo Security Group",
    kind: "Business website",
    category: "Security services · South Africa",
    description: "Snesenzo Security Group provides protection services across KwaZulu-Natal, Mpumalanga and Gauteng. We built a website that introduces the company, explains its services and helps visitors request a quote.",
    tags: ["Business website", "Service pages", "Quote enquiries"],
    tagDescriptions: ["A clear first introduction.", "Show customers what you offer.", "Make the next conversation easy."],
    url: "https://www.snesenzosecuritygroup.co.za/",
    caseStudyUrl: "/work/snesenzo-security",
    desktop: { src: "/images/work-security-desktop.jpg", alt: "Snesenzo Security Group homepage showing its team, vehicles and quote request button", label: "snesenzosecuritygroup.co.za" },
    detail: { src: "/images/work-security-detail.jpg", alt: "Snesenzo Security Group service page presenting its protection services", label: "A closer look / Security services" },
    mobile: { src: "/images/work-security-mobile.jpg", alt: "Snesenzo Security Group homepage adapted for a phone" },
  },
];

export function projectById(id: string): PortfolioProject {
  const project = portfolioProjects.find(item => item.id === id);
  if (!project) throw new Error(`Unknown portfolio project: ${id}`);
  return project;
}
