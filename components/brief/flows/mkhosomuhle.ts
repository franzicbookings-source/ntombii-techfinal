// ntombii.tech/start/mkhosomuhle: a private, playful brief for the Mkhosomuhle store.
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
  { label: "Love it", detail: "Build it like this", cheer: "Yes! It’s pinned to your board." },
  { label: "Love it, with tweaks", detail: "Mostly there, a few changes", cheer: "Perfect. Tell us the tweaks below." },
  { label: "Let’s rethink it", detail: "Not quite me", cheer: "Good, that’s why we ask. Tell us what feels off." },
];
const changes = (id: string) => ({
  label: "What would you change?", placeholder: "Bigger photos, less text, a softer colour…", long: true,
  showWhen: (answers: Answers) => Boolean(answers[id]) && !picked(answers, id, "Love it"),
});
const name = (answers: Answers) => firstName(answers);

const accountOptions = (who: string): Option[] => [
  { label: "Yes, it’s open", cheer: "Look at you, ahead of schedule." },
  { label: "I’ve applied, it’s being checked" },
  { label: "Not yet, I’ll open it this week" },
  { label: "Ntombii, help me set it up", cheer: `Sorted. We’ll walk you through ${who} step by step.` },
];

export const mkhosomuhleFlow: Flow = {
  id: "mkhosomuhle",
  storageKey: "ntombii-brief-mkhosomuhle-v2",
  path: "ntombii.tech/start/mkhosomuhle",
  intro: {
    title: `Sawubona, ${brand}. Let’s design your store.`,
    lead: "No Wix. No templates. Nothing off the shelf. Your store is being built from scratch, around you. You told us you love Ayana because it’s easy to use, so we’ll borrow that feeling and make the rest all yours. Tap, react, and watch your store take shape.",
    start: "Let’s make it mine",
    logo: { src: "/clients/mkhosomuhle/logo-light.png", alt: brand, width: 520, height: 167 },
  },
  sections: [
    { id: "hello", title: "Hello", blurb: "Two quick ones to warm up.", icon: "people" },
    { id: "ayana", title: "The Ayana effect", blurb: "You said Ayana is easy to use. Let’s borrow the good bits, never the branding.", icon: "review" },
    { id: "look", title: "Your look", blurb: "Colours, lettering and words. Your mini store changes as you tap.", icon: "palette" },
    { id: "home", title: "Your home page", blurb: "The first thing she sees. Make it count.", icon: "browser" },
    { id: "shopping", title: "Shopping and paying", blurb: "A real cart and a real checkout, like you asked.", icon: "shield" },
    { id: "after", title: "After she pays", blurb: "The bit that turns a buyer into a regular.", icon: "chat" },
    { id: "dashboard", title: "Your dashboard", blurb: "Where you run the whole show.", icon: "settings" },
    { id: "pieces", title: "Your pieces", blurb: "The stars of the store.", icon: "bag" },
    { id: "finish", title: "Last bits", blurb: "Then you’re done. Promise.", icon: "phone" },
  ],
  steps: [
    // Hello
    {
      id: "name", label: "Name", section: "hello", kind: "text", question: "Your store carries your name. What should we call you?",
      placeholder: "Mkhosomuhle, or what your friends call you", autoComplete: "given-name",
    },
    {
      id: "tagline", label: "“collectiv” in the logo", section: "hello", kind: "single",
      question: answers => `${name(answers) ? `Quick one, ${name(answers)}: ` : "Quick one: "}your logo says “collectiv”, with no e at the end. On purpose?`,
      aside: "We notice the small things. It’s kind of our job.",
      media: { src: "/clients/mkhosomuhle/logo-light.png", alt: `The ${brand} logo`, width: 520, height: 167, frame: "logo" },
      options: [
        { label: "Yes, it’s on purpose", cheer: "Love that. We’ll never “fix” it." },
        { label: "No, please add the e", cheer: "Sharp eye on our side then. We’ll sort it." },
        { label: "Let’s chat about it" },
      ],
    },

    // The Ayana effect
    {
      id: "ayana", label: "How much Ayana", section: "ayana", kind: "scale",
      question: "You said Ayana is the one you like most because it’s user friendly. How much Ayana should your store have?",
      aside: "Relax, we borrow the feeling, never the logo. Your store will look like you, not like a copy.",
      link: { href: "https://ayana.co.za/", label: "Peek at Ayana again" },
      stops: [
        { label: "Just a hint", cheer: "A whisper of Ayana. Mostly you." },
        { label: "A little", cheer: "Easy to use, with your own personality on top." },
        { label: "Half and half", cheer: "Best of both. Nice." },
        { label: "A lot", cheer: "That calm, easy feel, in your colours." },
        { label: "Ayana-easy, but mine", cheer: "Got it. Ayana’s ease, your name on the door." },
      ],
    },
    {
      id: "ayana_bits", label: "Ayana bits she wants", section: "ayana", kind: "multi",
      question: "These are the things that make Ayana easy. Tick the ones you want in your store.",
      note: "We studied Ayana’s home and product pages properly, so you don’t have to.",
      options: [
        { label: "Search bar right at the top", detail: "She types “satin” and finds it", art: "search", cheer: "Shoppers who search usually know what they want. Good call." },
        { label: "Shop by category tiles", detail: "Dresses, sets, tops, one tap away", art: "cat-tiles" },
        { label: "A wishlist heart", detail: "Save it now, buy it on payday", art: "heart", cheer: "The payday heart. Every woman needs one." },
        { label: "A note bar at the top", detail: "Like Ayana’s Christmas order cut-off", art: "notes-bar" },
        { label: "Matching sets get their own page", detail: "Ayana calls theirs “Sets For Everywhere”", art: "sets" },
        { label: "Free delivery over an amount", detail: "Ayana does it from R500", art: "free-delivery" },
        { label: "“Only 2 left” on low stock", detail: "A gentle nudge to buy now", art: "low-stock", cheer: "Sneaky. We like it." },
        { label: "Customer reviews", detail: "Stars and words from real buyers", art: "reviews" },
        { label: "Newsletter with a welcome discount", detail: "Ayana gives 20% off a first order", art: "newsletter" },
        { label: "A bag that slides in from the side", detail: "She keeps shopping without losing her place", art: "drawer" },
      ],
    },
    {
      id: "free_from", label: "Free delivery from", section: "ayana", kind: "single", when: answers => picked(answers, "ayana_bits", "Free delivery over an amount"),
      question: "Free delivery from how much?", aside: "Ayana starts at R500. Your call, your margins.",
      options: [
        { label: "From R500", detail: "Same as Ayana", cheer: "Matching Ayana. Bold." },
        { label: "From R800" }, { label: "From R1,000" }, { label: "Another amount" },
      ],
      extra: { label: "Which amount?", placeholder: "R650", required: true, showWhen: answers => picked(answers, "free_from", "Another amount") },
    },
    {
      id: "welcome_gift", label: "Newsletter gift", section: "ayana", kind: "single", when: answers => picked(answers, "ayana_bits", "Newsletter with a welcome discount"),
      question: "How big is the welcome gift for new sign-ups?",
      options: [
        { label: "10% off" }, { label: "15% off" }, { label: "20% off", detail: "Same as Ayana" },
        { label: "Free delivery on the first order", cheer: "Clever. Nobody likes paying for delivery." },
      ],
    },

    // Your look
    {
      id: "words", label: "Brand words", section: "look", kind: "multi", max: 3,
      question: `Pick three words that sound like ${brand}.`, aside: "Each one becomes a sticker on your board. Have a look after.",
      options: [
        { label: "Elegant" }, { label: "Bold" }, { label: "Soft and feminine" }, { label: "Minimal" },
        { label: "Warm" }, { label: "Luxurious" }, { label: "Playful" }, { label: "Confident" },
        { label: "Earthy" }, { label: "Modern" }, { label: "Rooted in culture" }, { label: "Effortless", cheer: "Effortless is the hardest look to build. Challenge accepted." },
      ],
    },
    {
      id: "colours", label: "Colours", section: "look", kind: "single", preview: true,
      question: "Which colours feel like your brand? Tap and watch your store change.",
      options: [
        { label: "Keep the proposal’s cream and cocoa", swatch: proposalSwatch, cheer: "Calm, classy, very you." },
        { label: "Warm neutrals", swatch: ["#f1e9de", "#cdb79c", "#7a5640", "#2b221c"] },
        { label: "Black and white", swatch: ["#ffffff", "#c9c9c9", "#5c5c5c", "#151515"], cheer: "Timeless. Lets the clothes do the talking." },
        { label: "Earthy", swatch: ["#f3e7d8", "#c4683f", "#7b7d4e", "#3f2e24"] },
        { label: "Soft blush", swatch: ["#fbf3ef", "#f1d3ca", "#d69f92", "#8c5a50"] },
        { label: "Bold and bright", swatch: ["#fff6e8", "#f3b23a", "#e2402f", "#1b2a33"], cheer: "Loud and proud. We love a moment." },
      ],
      extra: { label: "Colours you love, or never want", placeholder: "Love olive green. Never bright pink." },
    },
    {
      id: "lettering", label: "Lettering", section: "look", kind: "single", preview: true,
      question: "Now the lettering. Tap one and watch your name change.",
      options: [
        { label: "Light and elegant", detail: "Like the proposal", sample: { font: serif, upper: true } },
        { label: "Clean and modern", sample: { font: sans, weight: 400, upper: true } },
        { label: "Bold statement", sample: { font: sans, weight: 600, upper: true } },
        { label: "Soft and stylish", sample: { font: "'Iowan Old Style','Palatino Linotype',Georgia,serif", italic: true } },
        { label: "You choose for me", cheer: "Trust received. We won’t waste it." },
      ],
    },

    // Your home page
    {
      id: "home_screen", label: "Home page", section: "home", kind: "single", layout: "react",
      question: "Here’s the home page we sketched for you. First impressions?",
      media: { src: screen("01-home"), alt: "The home page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Your logo, one big seasonal picture, categories up front and new arrivals underneath." },
      options: reactions, extra: changes("home_screen"),
    },
    {
      id: "hero", label: "Opening picture", section: "home", kind: "single",
      question: "Your big opening picture: one bold photo, or a slideshow like Ayana?",
      options: [
        { label: "One bold photo", detail: "Like the proposal", art: "hero-photo" },
        { label: "A slideshow", detail: "Like Ayana", art: "hero-slides" },
        { label: "A short video", detail: "Fabric moving in slow motion", art: "hero-video", cheer: "Fancy. Very fashion week." },
      ],
    },
    {
      id: "headline", label: "Headline", section: "home", kind: "single", preview: true,
      question: "The sketch says “Made to be worn often”. Keep it, or write your own?",
      options: [{ label: "Keep it", cheer: "It grew on us too." }, { label: "Write my own" }],
      extra: { label: "Your headline", placeholder: "Soft tailoring for busy women", required: true, showWhen: answers => picked(answers, "headline", "Write my own") },
    },
    {
      id: "categories", label: "Selling", section: "home", kind: "multi", preview: true,
      question: "We guessed New in, Dresses, Sets, Tops and Skirts. What do you actually sell?",
      options: [
        { label: "New in" }, { label: "Dresses" }, { label: "Sets" }, { label: "Tops" }, { label: "Skirts" },
        { label: "Pants" }, { label: "Jackets and coats" }, { label: "Knitwear" }, { label: "Accessories" }, { label: "Shoes" },
      ],
      extra: { label: "Anything we missed?", placeholder: "Traditional wear, kids’ matching outfits" },
    },

    // Shopping and paying
    {
      id: "product_screen", label: "Product page", section: "shopping", kind: "single", layout: "react",
      question: "Your product page. Big photos, colours and sizes. Thoughts?",
      media: { src: screen("02-product"), alt: "The product page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Sold-out sizes are crossed out, so nobody orders what you don’t have." },
      options: reactions, extra: changes("product_screen"),
    },
    {
      id: "sizes", label: "Sizes", section: "shopping", kind: "multi",
      question: "The sketch shows XS to XL. Which sizes do you really carry?",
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
      question: "This is her bag. She can change sizes before paying, and sees every way to pay upfront. Happy?",
      media: { src: screen("03-bag"), alt: "The shopping bag from the proposal", width: 520, height: 1011, frame: "phone", caption: "“You might also like” sits underneath, for that one more thing." },
      options: reactions, extra: changes("bag_screen"),
    },
    {
      id: "checkout_screen", label: "Checkout", section: "shopping", kind: "single", layout: "react",
      question: "You asked if the store will have a fully working cart and checkout. Yes. This is it.",
      aside: "A proper checkout. Not a “DM me to order” situation.",
      media: { src: screen("04-checkout"), alt: "The checkout from the proposal", width: 520, height: 1011, frame: "phone", caption: "Three short steps: details, delivery and payment, ending on PayFast." },
      options: reactions, extra: changes("checkout_screen"),
    },
    {
      id: "pay_ways", label: "Ways to pay", section: "shopping", kind: "multi",
      question: "Payments run through PayFast. Which ways to pay should we switch on?",
      media: { src: screen("05-payment"), alt: "The PayFast payment page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Card details go straight to PayFast, never to the store." },
      note: "Some of these need turning on in your PayFast account first. We’ll help with that.",
      options: [
        { label: "Card", detail: "Visa and Mastercard" }, { label: "Apple Pay" }, { label: "Samsung Pay" },
        { label: "Instant EFT", detail: "All major SA banks" }, { label: "SnapScan" },
      ],
    },
    {
      id: "payfast", label: "PayFast account", section: "shopping", kind: "single",
      question: "Do you have a PayFast business account yet?",
      aside: "PayFast is where your money lands. They check your ID and bank details before you can take payments, which can take a few working days. Starting now keeps your launch date safe.",
      options: accountOptions("PayFast"),
    },
    {
      id: "courier", label: "Courier Guy account", section: "shopping", kind: "single",
      question: "And The Courier Guy, your delivery partner. Business account yet?",
      aside: "With your own account, the store works out delivery from her address, you book a collection with one tap, and her tracking number lands in her inbox. No quoting every parcel by hand at 10pm.",
      options: accountOptions("The Courier Guy"),
    },
    {
      id: "delivery_fee", label: "Delivery fee", section: "shopping", kind: "single",
      question: "How should she pay for delivery?",
      options: [
        { label: "Worked out from her address", detail: "Like the proposal" },
        { label: "One flat fee everywhere" },
        { label: "Not sure, advise me", cheer: "We will. We’ll show you what each option costs you." },
      ],
      extra: { label: "How much?", placeholder: "R99", required: true, showWhen: answers => picked(answers, "delivery_fee", "One flat fee everywhere") },
    },

    // After she pays
    {
      id: "confirm_screen", label: "Order confirmed page", section: "after", kind: "single", layout: "react",
      question: "Straight after paying, she sees this. Her order number and exactly what happens next.",
      media: { src: screen("06-confirmation"), alt: "The order confirmation page from the proposal", width: 520, height: 1011, frame: "phone", caption: "Order received, packed with care, with The Courier Guy, at her door." },
      options: reactions, extra: changes("confirm_screen"),
    },
    {
      id: "email_voice", label: "Order email voice", section: "after", kind: "single",
      question: "Your order email says “We have your order” and signs off “With love, Mkhosomuhle”. How should you sound?",
      media: { src: screen("07-order-email"), alt: "The order email from the proposal", width: 520, height: 1011, frame: "phone" },
      options: [
        { label: "Keep it, that’s me", cheer: "With love it is." },
        { label: "Warmer, like a friend" },
        { label: "Short and classy" },
        { label: "I’ll write my own" },
      ],
      extra: { label: "Your words", placeholder: "Hey love, your order is in and we’re wrapping it now…", long: true, required: true, showWhen: answers => picked(answers, "email_voice", "I’ll write my own") },
    },
    {
      id: "packing", label: "Packing time", section: "after", kind: "single",
      question: "The proposal promises packing within 1 to 2 working days. Can you keep that promise?",
      options: [
        { label: "Yes, 1 to 2 days" },
        { label: "Make it 2 to 3 days", cheer: "Smart. Under-promise, over-deliver." },
        { label: "Same day if she orders early", cheer: "Speedy! Customers remember that." },
      ],
    },
    {
      id: "returns", label: "Returns and exchanges", section: "after", kind: "longtext",
      question: "Your returns and exchanges rules, in your own words.",
      note: "Rough is fine, we’ll tidy it up. For comparison, Ayana takes returns within 30 days.",
      placeholder: "Exchanges within 7 days, tags still on, no refunds on sale items",
    },

    // Your dashboard
    {
      id: "admin_screen", label: "Dashboard", section: "dashboard", kind: "single", layout: "react",
      question: "This is your dashboard, where you run the whole store. First impressions?",
      media: { src: screen("09-admin-dashboard"), alt: "The store dashboard from the proposal", width: 900, height: 632, frame: "wide", caption: "Sales this month, orders waiting to pack and sizes running low, from your phone or laptop." },
      options: reactions, extra: changes("admin_screen"),
    },
    {
      id: "morning", label: "First thing on the dashboard", section: "dashboard", kind: "multi", max: 3,
      question: "Coffee in hand, you open your dashboard. What do you want to see first?", aside: "Pick up to three.",
      options: [
        { label: "Sales this month" }, { label: "Orders waiting to pack" }, { label: "Sizes running low" },
        { label: "Best sellers" }, { label: "New customers" }, { label: "Who came back to buy again", cheer: "Your regulars. The real MVPs." },
      ],
    },
    {
      id: "team", label: "Who runs it", section: "dashboard", kind: "single",
      question: "Who will pack orders and update stock?",
      options: [
        { label: "Just me", cheer: "Then we keep it extra simple for you." },
        { label: "Me and a helper" }, { label: "A small team" },
      ],
    },

    // Your pieces
    {
      id: "count", label: "Pieces at launch", section: "pieces", kind: "single", question: "Roughly how many pieces at launch?",
      options: [{ label: "Under 20" }, { label: "20 to 50" }, { label: "50 to 100" }, { label: "More than 100", cheer: "Busy hands! We’ll make adding products quick." }],
    },
    {
      id: "prices", label: "Price range", section: "pieces", kind: "single",
      question: "Our sketch used sample prices from R749 to R999. Where do your pieces really sit?",
      options: [{ label: "Under R400" }, { label: "R400 to R700" }, { label: "R700 to R1,000" }, { label: "Over R1,000" }, { label: "A wide mix" }],
    },
    {
      id: "photos", label: "Product photos", section: "pieces", kind: "single",
      question: "The proposal used sample photos. Your store will use yours. Where are they at?",
      options: [
        { label: "Ready to send", cheer: "Send them over, we can’t wait to see them." },
        { label: "I have some, I need more" },
        { label: "I need a proper shoot" },
      ],
    },
    {
      id: "socials", label: "Where to see her pieces", section: "pieces", kind: "text", optional: true, skipLabel: "Not online yet",
      question: `We looked for ${brand} online and couldn’t find you. Where can we see your pieces?`,
      aside: "Either you’re brand new or very good at hiding. Both are fine.",
      placeholder: "@mkhosomuhle on Instagram",
    },
    {
      id: "pictures", label: "Pictures", section: "pieces", kind: "uploads", optional: true, max: 6,
      question: "Got photos of your pieces, or looks you love? Drop them here.", note: "Up to six pictures. Screenshots count.",
    },
    {
      id: "links", label: "Other stores she loves", section: "pieces", kind: "links", optional: true, max: 5,
      question: "Besides Ayana, any other stores that make you go “ooh”?", placeholder: "store.co.za",
    },

    // Last bits
    { id: "contact", label: "Contact", section: "finish", kind: "contact", question: "Where can Sabelo reach you?" },
    {
      id: "notes", label: "Notes", section: "finish", kind: "longtext", optional: true,
      question: "Anything we didn’t ask that’s on your mind?", placeholder: "Dreams, worries, a colour you hate. Nothing is too small.",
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
  reviewNote: "Have a last look. Tap Change on anything, then send it to Sabelo.",
  consent: "By sending, you agree that Ntombii Tech may keep these answers and pictures to design and build your store.",
  sent: { title: "Sent! Your store is officially in the making.", lead: "Sabelo has your brief and your board. He’ll go through every answer and come back to you on WhatsApp with the next step." },
};
