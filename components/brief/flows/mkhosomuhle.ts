// ntombii.tech/start/mkhosomuhle: a private brief for the Mkhosomuhle store.
// Built from what we already know: the 11 Dec proposal screens, and what she told Sabelo on WhatsApp
// (she loves Ayana because it's user friendly, she doesn't want Wix, and she wants a fully working cart and checkout).
// Settled already, so never asked: PayFast, The Courier Guy, the 20% deposit and the launch date.
import { firstName, picked, type Answers, type Flow, type Option } from "../engine";

const brand = "Mkhosomuhle";
const screen = (file: string) => `/clients/mkhosomuhle/screens/${file}.webp`;
const serif = "var(--font-italiana),'Didot','Bodoni 72',Georgia,serif";
const sans = "var(--font-jost),'Futura','Century Gothic',Arial,sans-serif";
const proposalSwatch = ["#f6f4f2", "#ead8cd", "#8b7d75", "#1b1715"];

/** The three ways to react to a proposal screen. */
const reactions: Option[] = [
  { label: "Love it", detail: "Build it like this", cheer: "Great, I’ll build it like this." },
  { label: "Love it, with tweaks", detail: "Close, but I want a few changes", cheer: "Cool. Tell me what to change below." },
  { label: "Let’s rethink it", detail: "This isn’t me", cheer: "No problem. Tell me what doesn’t feel right." },
];
const changes = (id: string) => ({
  label: "What would you change?", placeholder: "Bigger photos, less text, a softer colour", long: true,
  showWhen: (answers: Answers) => Boolean(answers[id]) && !picked(answers, id, "Love it"),
});
const name = (answers: Answers) => firstName(answers);

const accountOptions = (who: string): Option[] => [
  { label: "Yes, it’s open", cheer: "Great, that saves us time." },
  { label: "I’ve applied, it’s being checked" },
  { label: "Not yet, I’ll open it this week" },
  { label: "Ntombii, help me set it up", cheer: `No stress. I’ll help you set up ${who} step by step.` },
];

export const mkhosomuhleFlow: Flow = {
  id: "mkhosomuhle",
  storageKey: "ntombii-brief-mkhosomuhle-v2",
  path: "ntombii.tech/start/mkhosomuhle",
  intro: {
    title: `Sawubona, ${brand}.`,
    lead: "This is where we plan your online store together. I build every store from scratch, so there’s no Wix and no templates. You said you like Ayana because it’s easy to use, so I’ll keep that easy feel and make the rest look like you. You can stop any time and carry on later.",
    start: "Let’s start",
    logo: { src: "/clients/mkhosomuhle/logo-light.png", alt: brand, width: 520, height: 167 },
  },
  sections: [
    { id: "hello", title: "Hello", blurb: "Two quick questions first.", icon: "people" },
    { id: "ayana", title: "About Ayana", blurb: "What you like about Ayana, so I can use the same ideas.", icon: "review" },
    { id: "look", title: "Your look", blurb: "Your colours, lettering and style. The little store changes as you choose.", icon: "palette" },
    { id: "home", title: "Your home page", blurb: "The first page your customers see.", icon: "browser" },
    { id: "shopping", title: "Shopping and paying", blurb: "The cart and checkout, so customers can pay on the site.", icon: "shield" },
    { id: "after", title: "After she pays", blurb: "What your customer sees once she has paid.", icon: "chat" },
    { id: "dashboard", title: "Your dashboard", blurb: "Where you manage orders and stock.", icon: "settings" },
    { id: "pieces", title: "Your pieces", blurb: "Your clothes, prices and photos.", icon: "bag" },
    { id: "finish", title: "Last bits", blurb: "Your contact details, then you’re done.", icon: "phone" },
  ],
  steps: [
    // Hello
    {
      id: "name", label: "Name", section: "hello", kind: "text", question: "What should I call you?",
      placeholder: "Your first name", autoComplete: "given-name",
    },
    {
      id: "tagline", label: "“collectiv” in the logo", section: "hello", kind: "single",
      question: answers => `${name(answers) ? `Quick one, ${name(answers)}. ` : "Quick one. "}Your logo says “collectiv”, without an e at the end. Is that on purpose?`,
      media: { src: "/clients/mkhosomuhle/logo-light.png", alt: `The ${brand} logo`, width: 520, height: 167, frame: "logo" },
      options: [
        { label: "Yes, it’s on purpose", cheer: "Nice, I’ll leave it as it is." },
        { label: "No, please add the e", cheer: "Thanks, I’ll add it." },
        { label: "Let’s chat about it" },
      ],
    },

    // About Ayana
    {
      id: "ayana", label: "How much Ayana", section: "ayana", kind: "scale",
      question: "You said you like Ayana because it’s easy to use. How close should your store feel to Ayana?",
      aside: "I’ll use the easy feel, not their look or logo. Your store will still look like your brand.",
      link: { href: "https://ayana.co.za/", label: "Look at Ayana again" },
      stops: [
        { label: "Just a hint", cheer: "Mostly your own style, then." },
        { label: "A little", cheer: "Easy to use, with your own style." },
        { label: "Half and half", cheer: "A good mix." },
        { label: "A lot", cheer: "Close to Ayana, in your colours." },
        { label: "As easy as Ayana, but mine", cheer: "Ayana’s easy feel, with your brand." },
      ],
    },
    {
      id: "ayana_bits", label: "Ayana bits she wants", section: "ayana", kind: "multi",
      question: "These are the things that make Ayana easy to shop on. Tick the ones you want.",
      note: "Tick as many as you like.",
      options: [
        { label: "Search bar right at the top", detail: "She types “satin” and finds it", art: "search" },
        { label: "Shop by category tiles", detail: "Dresses, sets, tops, one tap away", art: "cat-tiles" },
        { label: "A wishlist heart", detail: "Save it now, buy it on payday", art: "heart" },
        { label: "A note bar at the top", detail: "For news like your Christmas order cut-off", art: "notes-bar" },
        { label: "Matching sets get their own page", detail: "Ayana calls theirs “Sets For Everywhere”", art: "sets" },
        { label: "Free delivery over an amount", detail: "Ayana does it from R500", art: "free-delivery" },
        { label: "“Only 2 left” on low stock", detail: "So customers don’t wait too long", art: "low-stock" },
        { label: "Customer reviews", detail: "Stars and comments from real buyers", art: "reviews" },
        { label: "Newsletter with a welcome discount", detail: "Ayana gives 20% off a first order", art: "newsletter" },
        { label: "A bag that slides in from the side", detail: "She keeps shopping without losing her place", art: "drawer" },
      ],
    },
    {
      id: "free_from", label: "Free delivery from", section: "ayana", kind: "single", when: answers => picked(answers, "ayana_bits", "Free delivery over an amount"),
      question: "Free delivery from how much?", aside: "Ayana starts at R500. Pick what works for your prices.",
      options: [
        { label: "From R500", detail: "Same as Ayana" },
        { label: "From R800" }, { label: "From R1,000" }, { label: "Another amount" },
      ],
      extra: { label: "Which amount?", placeholder: "R650", required: true, showWhen: answers => picked(answers, "free_from", "Another amount") },
    },
    {
      id: "welcome_gift", label: "Newsletter gift", section: "ayana", kind: "single", when: answers => picked(answers, "ayana_bits", "Newsletter with a welcome discount"),
      question: "When someone signs up for your emails, what do they get?",
      options: [
        { label: "10% off" }, { label: "15% off" }, { label: "20% off", detail: "Same as Ayana" },
        { label: "Free delivery on the first order" },
      ],
    },

    // Your look
    {
      id: "words", label: "Brand words", section: "look", kind: "multi", max: 3,
      question: `Pick three words that describe ${brand}.`, aside: "They’ll show up on your board.",
      options: [
        { label: "Elegant" }, { label: "Bold" }, { label: "Soft and feminine" }, { label: "Minimal" },
        { label: "Warm" }, { label: "Luxurious" }, { label: "Playful" }, { label: "Confident" },
        { label: "Earthy" }, { label: "Modern" }, { label: "Rooted in culture" }, { label: "Effortless" },
      ],
    },
    {
      id: "persona", label: "Brand as a person", section: "look", kind: "longtext",
      question: `If ${brand} walked into a room, how would people describe her?`,
      aside: "There’s no wrong answer. Think about how she dresses, talks and carries herself.",
      placeholder: "Calm and confident. Everyone wants to know where she got her dress.",
    },
    {
      id: "first_feel", label: "First five seconds", section: "look", kind: "multi", max: 2,
      question: "When someone opens your store, what should she feel in the first five seconds?", aside: "Pick up to two.",
      options: [
        { label: "Wow, this is classy" }, { label: "Calm and relaxed" }, { label: "Excited to shop" },
        { label: "This was made for me" }, { label: "Proud, it feels local" }, { label: "I can trust this store" },
      ],
      extra: { label: "Or say it in your own words", placeholder: "Like walking into a boutique where they know your name" },
    },
    {
      id: "colours", label: "Colours", section: "look", kind: "single", preview: true,
      question: "Which colours feel like your brand? Tap one and the little store changes.",
      options: [
        { label: "Keep the proposal’s cream and cocoa", swatch: proposalSwatch },
        { label: "Warm neutrals", swatch: ["#f1e9de", "#cdb79c", "#7a5640", "#2b221c"] },
        { label: "Black and white", swatch: ["#ffffff", "#c9c9c9", "#5c5c5c", "#151515"] },
        { label: "Earthy", swatch: ["#f3e7d8", "#c4683f", "#7b7d4e", "#3f2e24"] },
        { label: "Soft blush", swatch: ["#fbf3ef", "#f1d3ca", "#d69f92", "#8c5a50"] },
        { label: "Bold and bright", swatch: ["#fff6e8", "#f3b23a", "#e2402f", "#1b2a33"] },
      ],
      extra: { label: "Colours you love, or never want", placeholder: "Love olive green. Never bright pink." },
    },
    {
      id: "lettering", label: "Lettering", section: "look", kind: "single", preview: true,
      question: "Now pick a lettering style. Your name changes as you tap.",
      options: [
        { label: "Light and elegant", detail: "Like the proposal", sample: { font: serif, upper: true } },
        { label: "Clean and modern", sample: { font: sans, weight: 400, upper: true } },
        { label: "Bold statement", sample: { font: sans, weight: 600, upper: true } },
        { label: "Soft and stylish", sample: { font: "'Iowan Old Style','Palatino Linotype',Georgia,serif", italic: true } },
        { label: "You choose for me", cheer: "Okay, I’ll pick one that suits you." },
      ],
    },

    // Your home page
    {
      id: "home_screen", label: "Home page", section: "home", kind: "single", layout: "react",
      question: "This is the home page from the proposal. What do you think?",
      media: { src: screen("01-home"), alt: "The home page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Your logo, one big photo, your categories, then new arrivals." },
      options: reactions, extra: changes("home_screen"),
    },
    {
      id: "hero", label: "Opening picture", section: "home", kind: "single",
      question: "At the top of the home page, do you want one big photo, a slideshow like Ayana, or a short video?",
      options: [
        { label: "One bold photo", detail: "Like the proposal", art: "hero-photo" },
        { label: "A slideshow", detail: "Like Ayana", art: "hero-slides" },
        { label: "A short video", detail: "Your clothes moving, slowly", art: "hero-video" },
      ],
    },
    {
      id: "headline", label: "Headline", section: "home", kind: "single", preview: true,
      question: "The proposal says “Made to be worn often”. Keep it, or write your own?",
      options: [{ label: "Keep it" }, { label: "Write my own" }],
      extra: { label: "Your headline", placeholder: "Soft tailoring for busy women", required: true, showWhen: answers => picked(answers, "headline", "Write my own") },
    },
    {
      id: "categories", label: "Selling", section: "home", kind: "multi", preview: true,
      question: "I guessed New in, Dresses, Sets, Tops and Skirts. What do you actually sell?",
      options: [
        { label: "New in" }, { label: "Dresses" }, { label: "Sets" }, { label: "Tops" }, { label: "Skirts" },
        { label: "Pants" }, { label: "Jackets and coats" }, { label: "Knitwear" }, { label: "Accessories" }, { label: "Shoes" },
      ],
      extra: { label: "Anything I missed?", placeholder: "Traditional wear, kids’ matching outfits" },
    },

    // Shopping and paying
    {
      id: "product_screen", label: "Product page", section: "shopping", kind: "single", layout: "react",
      question: "This is the product page, with big photos, colours and sizes. What do you think?",
      media: { src: screen("02-product"), alt: "The product page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Sold-out sizes are crossed out, so nobody orders something you don’t have." },
      options: reactions, extra: changes("product_screen"),
    },
    {
      id: "sizes", label: "Sizes", section: "shopping", kind: "multi",
      question: "The proposal shows XS to XL. Which sizes do you actually stock?",
      options: [
        { label: "Letters, XS to XL", art: "sizes-letters" },
        { label: "Numbers, 6 to 18", detail: "Like Ayana", art: "sizes-numbers" },
        { label: "Plus sizes", detail: "XXL and up" },
        { label: "One size fits most" },
      ],
      extra: { label: "Anything about fit?", placeholder: "My pieces run small, so I tell people to size up" },
    },
    {
      id: "bag_screen", label: "Shopping bag", section: "shopping", kind: "single", layout: "react",
      question: "This is the shopping bag. Customers can change sizes here and see how they can pay before checkout. Happy with it?",
      media: { src: screen("03-bag"), alt: "The shopping bag from the proposal", width: 520, height: 1011, frame: "phone", caption: "Under the bag there’s “You might also like”, for one more item." },
      options: reactions, extra: changes("bag_screen"),
    },
    {
      id: "checkout_screen", label: "Checkout", section: "shopping", kind: "single", layout: "react",
      question: "You asked if the store will have a working cart and checkout. Yes, it will. This is the checkout.",
      aside: "Customers pay right on the site. No more “DM me to order”.",
      media: { src: screen("04-checkout"), alt: "The checkout from the proposal", width: 520, height: 1011, frame: "phone", caption: "Three short steps: details, delivery, then payment with PayFast." },
      options: reactions, extra: changes("checkout_screen"),
    },
    {
      id: "pay_ways", label: "Ways to pay", section: "shopping", kind: "multi",
      question: "Payments go through PayFast. Which ways to pay do you want?",
      media: { src: screen("05-payment"), alt: "The PayFast payment page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Card details go straight to PayFast. The store never sees them." },
      note: "Some of these must be switched on in your PayFast account first. I’ll help with that.",
      options: [
        { label: "Card", detail: "Visa and Mastercard" }, { label: "Apple Pay" }, { label: "Samsung Pay" },
        { label: "Instant EFT", detail: "All major SA banks" }, { label: "SnapScan" },
      ],
    },
    {
      id: "payfast", label: "PayFast account", section: "shopping", kind: "single",
      question: "Do you have a PayFast business account yet?",
      aside: "PayFast is where your money comes in. They check your ID and bank details first, and that can take a few working days. If we start now, we keep the launch date.",
      options: accountOptions("PayFast"),
    },
    {
      id: "courier", label: "Courier Guy account", section: "shopping", kind: "single",
      question: "Do you have a business account with The Courier Guy?",
      aside: "With your own account, the store works out delivery from the customer’s address, you book a collection in one tap, and she gets her tracking number by email. No more quoting every parcel by hand.",
      options: accountOptions("The Courier Guy"),
    },
    {
      id: "delivery_fee", label: "Delivery fee", section: "shopping", kind: "single",
      question: "How should customers pay for delivery?",
      options: [
        { label: "Worked out from her address", detail: "Like the proposal" },
        { label: "One flat fee everywhere" },
        { label: "Not sure, advise me", cheer: "Sure. I’ll show you what each option costs you." },
      ],
      extra: { label: "How much?", placeholder: "R99", required: true, showWhen: answers => picked(answers, "delivery_fee", "One flat fee everywhere") },
    },

    // After she pays
    {
      id: "confirm_screen", label: "Order confirmed page", section: "after", kind: "single", layout: "react",
      question: "After paying, your customer sees this page, with her order number and what happens next.",
      media: { src: screen("06-confirmation"), alt: "The order confirmation page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Order received, being packed, with The Courier Guy, then at her door." },
      options: reactions, extra: changes("confirm_screen"),
    },
    {
      id: "email_voice", label: "Order email voice", section: "after", kind: "single",
      question: "The order email says “We have your order” and ends with “With love, Mkhosomuhle”. How do you want it to sound?",
      media: { src: screen("07-order-email"), alt: "The order email from the proposal", width: 520, height: 1011, frame: "phone" },
      options: [
        { label: "Keep it, that’s me" },
        { label: "Warmer, like a friend" },
        { label: "Short and classy" },
        { label: "I’ll write my own" },
      ],
      extra: { label: "Your words", placeholder: "Hi love, we got your order and we’re packing it now", long: true, required: true, showWhen: answers => picked(answers, "email_voice", "I’ll write my own") },
    },
    {
      id: "packing", label: "Packing time", section: "after", kind: "single",
      question: "The proposal says orders get packed within 1 to 2 working days. Does that work for you?",
      options: [
        { label: "Yes, 1 to 2 days" },
        { label: "Make it 2 to 3 days" },
        { label: "Same day if she orders early" },
      ],
    },
    {
      id: "returns", label: "Returns and exchanges", section: "after", kind: "longtext",
      question: "What are your rules for returns and exchanges? Use your own words.",
      note: "Rough notes are fine, I’ll tidy them up. Ayana, for example, takes returns within 30 days.",
      placeholder: "Exchanges within 7 days, tags still on, no refunds on sale items",
    },

    // Your dashboard
    {
      id: "admin_screen", label: "Dashboard", section: "dashboard", kind: "single", layout: "react",
      question: "This is your dashboard, where you manage the store. What do you think?",
      media: { src: screen("09-admin-dashboard"), alt: "The store dashboard from the proposal", width: 900, height: 632, frame: "wide", caption: "Sales this month, orders to pack and sizes running low. It works on your phone or laptop." },
      options: reactions, extra: changes("admin_screen"),
    },
    {
      id: "morning", label: "First thing on the dashboard", section: "dashboard", kind: "multi", max: 3,
      question: "When you open your dashboard, what do you want to see first?", aside: "Pick up to three.",
      options: [
        { label: "Sales this month" }, { label: "Orders waiting to pack" }, { label: "Sizes running low" },
        { label: "Best sellers" }, { label: "New customers" }, { label: "Who came back to buy again" },
      ],
    },
    {
      id: "team", label: "Who runs it", section: "dashboard", kind: "single",
      question: "Who will pack orders and update stock?",
      options: [
        { label: "Just me", cheer: "Then I’ll keep it simple for you." },
        { label: "Me and a helper" }, { label: "A small team" },
      ],
    },

    // Your pieces
    {
      id: "count", label: "Pieces at launch", section: "pieces", kind: "single", question: "About how many pieces will you have when the store opens?",
      options: [{ label: "Under 20" }, { label: "20 to 50" }, { label: "50 to 100" }, { label: "More than 100" }],
    },
    {
      id: "prices", label: "Price range", section: "pieces", kind: "single",
      question: "The proposal used sample prices from R749 to R999. What do your pieces actually cost?",
      options: [{ label: "Under R400" }, { label: "R400 to R700" }, { label: "R700 to R1,000" }, { label: "Over R1,000" }, { label: "A wide mix" }],
    },
    {
      id: "photos", label: "Product photos", section: "pieces", kind: "single",
      question: "The proposal used sample photos. Your store will use your own. Do you have photos?",
      options: [
        { label: "Ready to send", cheer: "Great, send them when you can." },
        { label: "I have some, I need more" },
        { label: "I need a proper shoot" },
      ],
    },
    {
      id: "socials", label: "Where to see her pieces", section: "pieces", kind: "text", optional: true, skipLabel: "Not online yet",
      question: `I couldn’t find ${brand} online. Where can I see your clothes?`,
      placeholder: "@mkhosomuhle on Instagram",
    },
    {
      id: "pictures", label: "Pictures", section: "pieces", kind: "uploads", optional: true, max: 6,
      question: "Do you have photos of your clothes, or looks you like? Add them here.", note: "Up to six pictures. Screenshots are fine.",
    },
    {
      id: "links", label: "Websites she loves", section: "pieces", kind: "links", optional: true, max: 3,
      question: "Share three websites you love. Ayana counts.", note: "Any websites, not only clothing stores. Paste the links.", placeholder: "store.co.za",
    },
    {
      id: "site_dislike", label: "A website she can’t stand", section: "pieces", kind: "longtext", optional: true,
      question: "And one website you can’t stand? Tell me what puts you off.",
      aside: "This helps just as much. Now I know what to stay away from.",
      placeholder: "somestore.co.za. Too many pop-ups and I can’t find my size.",
    },

    // Last bits
    { id: "contact", label: "Contact", section: "finish", kind: "contact", question: "Where can I reach you?" },
    {
      id: "notes", label: "What nobody has asked", section: "finish", kind: "longtext", optional: true,
      question: "Last one. Is there anything you’ve always wanted to say about your brand that nobody has asked you?",
      aside: "Big or small, it’s all welcome. Or anything else you want me to know.",
      placeholder: "The story behind the name, who I make clothes for, a colour I never want to see",
    },
  ],
  board: {
    title: "Your board",
    brand: brand.toUpperCase(),
    colours: "colours",
    lettering: "lettering",
    headline: { id: "headline", fallback: "Made to be worn often" },
    categories: "categories",
    words: "words",
    chips: ["ayana_bits"],
    loves: ["home_screen", "product_screen", "bag_screen", "checkout_screen", "confirm_screen", "admin_screen"],
    love: "Love it",
    products: [
      { name: "Zola ruched midi", price: "R 899" }, { name: "Lerato skirt set", price: "R 999" },
      { name: "Amahle satin maxi", price: "R 849" }, { name: "Naledi halter mini", price: "R 749" },
    ],
    topBar: "Delivered to your door by The Courier Guy",
    fallbackSwatch: proposalSwatch,
    fallbackFont: serif,
  },
  messageIntro: answers => `Hi Sabelo, it’s ${firstName(answers) || "me"} from ${brand}. Here’s my store brief.`,
  sheetTitle: () => `${brand}: store brief`,
  reviewNote: "Check your answers. Tap Change to fix anything, then send it to me.",
  consent: "By sending, you agree that Ntombii Tech may keep these answers and pictures to design and build your store.",
  sent: { title: "Thank you, it’s sent.", lead: "I have your answers and your board. I’ll go through them and get back to you on WhatsApp with the next step." },
};
