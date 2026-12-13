// ntombii.tech/start/mkhosomuhle: brand and store questions for the Mkhosomuhle online store.
// Delivery (The Courier Guy), payments (PayFast), the deposit and the launch date are already agreed, so they aren't asked.
import { firstName, picked, type Flow } from "../engine";

const brand = "Mkhosomuhle";

export const mkhosomuhleFlow: Flow = {
  id: "mkhosomuhle",
  storageKey: "ntombii-brief-mkhosomuhle-v1",
  path: "ntombii.tech/start/mkhosomuhle",
  intro: {
    title: `Let’s shape the ${brand} store.`,
    lead: "Your brand, your customer and your pieces, in quick taps. Your answers decide how the store looks and feels, so trust your gut. Stop any time and pick up where you left off.",
    start: "Let’s begin",
    logo: { src: "/clients/mkhosomuhle/logo-light.png", alt: brand, width: 520, height: 167 },
  },
  sections: [
    { id: "you", title: "You", blurb: "The person behind the brand.", icon: "people" },
    { id: "brand", title: "The look", blurb: "How the store should feel. This is the fun part.", icon: "palette" },
    { id: "customer", title: "Your customer", blurb: "Who she is and where she finds you.", icon: "search" },
    { id: "store", title: "The store", blurb: "Your pieces, sizes and policies.", icon: "bag" },
    { id: "inspo", title: "Inspiration", blurb: "Stores and looks you love.", icon: "browser" },
    { id: "finish", title: "Last bits", blurb: "Where I can reach you.", icon: "chat" },
  ],
  steps: [
    { id: "name", label: "Name", section: "you", kind: "text", question: "Sawubona. What’s your first name?", placeholder: "Your name", autoComplete: "given-name" },
    {
      id: "story", label: "The name", section: "you", kind: "longtext", optional: true,
      question: answers => firstName(answers) ? `Lovely to meet you, ${firstName(answers)}. What’s the story behind the name ${brand}?` : `What’s the story behind the name ${brand}?`,
      placeholder: "Where it comes from and what it means to you",
    },
    {
      id: "personality", label: "Brand words", section: "brand", kind: "multi", max: 3,
      question: `Pick three words that sound like ${brand}.`,
      options: [
        { label: "Elegant" }, { label: "Bold" }, { label: "Soft and feminine" }, { label: "Minimal" },
        { label: "Warm" }, { label: "Luxurious" }, { label: "Playful" }, { label: "Confident" },
        { label: "Earthy" }, { label: "Modern" }, { label: "Rooted in culture" }, { label: "Effortless" },
      ],
    },
    {
      id: "colours", label: "Colours", section: "brand", kind: "single", question: "Which colours feel like your brand?",
      options: [
        { label: "Warm neutrals", swatch: ["#f1e9de", "#cdb79c", "#7a5640", "#2b221c"] },
        { label: "Black and white", swatch: ["#ffffff", "#c9c9c9", "#5c5c5c", "#151515"] },
        { label: "Earthy", swatch: ["#c4683f", "#d9c3a1", "#7b7d4e", "#3f2e24"] },
        { label: "Soft blush", swatch: ["#fbf3ef", "#f1d3ca", "#d69f92", "#8c5a50"] },
        { label: "Bold and bright", swatch: ["#e2402f", "#f3b23a", "#1f7480", "#141414"] },
        { label: "You choose for me" },
      ],
      extra: { label: "Colours you love, or never want", placeholder: "Love olive green. Never bright pink." },
    },
    {
      id: "lettering", label: "Lettering", section: "brand", kind: "single", question: "Which lettering feels right?",
      note: "This sets the headings across the store.",
      options: [
        { label: "Elegant serif", sample: { font: "'Iowan Old Style','Palatino Linotype',Georgia,serif" } },
        { label: "Clean and modern", sample: { font: "Aeonik,'Helvetica Neue',Arial,sans-serif" } },
        { label: "Bold statement", sample: { font: "'Arial Black','Helvetica Neue',Arial,sans-serif", weight: 900, upper: true } },
        { label: "Soft and stylish", sample: { font: "'Iowan Old Style','Palatino Linotype',Georgia,serif", italic: true } },
        { label: "You choose for me" },
      ],
    },
    {
      id: "photos", label: "Photo mood", section: "brand", kind: "single", question: "How should your photos feel?",
      options: [
        { label: "Clean studio", detail: "Plain backdrop, the clothes do the talking" },
        { label: "Natural daylight", detail: "Outdoors, warm and easy" },
        { label: "Editorial", detail: "Moody, like a magazine shoot" },
        { label: "Real life", detail: "Women out and about in your pieces" },
        { label: "Not sure", detail: "Show me some options" },
      ],
    },
    {
      id: "logo", label: "Logo", section: "brand", kind: "single", question: "How do you feel about your logo?",
      options: [{ label: "I love it, keep it" }, { label: "Keep it, but tidy it up" }, { label: "I’d like a fresh one" }],
    },
    {
      id: "socials", label: "Socials", section: "brand", kind: "text", optional: true, skipLabel: "Not yet",
      question: "Where can I see your brand now?", placeholder: "@mkhosomuhle on Instagram",
    },
    {
      id: "age", label: "Her age", section: "customer", kind: "multi", question: "How old is your customer?",
      note: "Pick all that fit.",
      options: [{ label: "18 to 24" }, { label: "25 to 34" }, { label: "35 to 44" }, { label: "45 and up" }],
    },
    {
      id: "occasions", label: "Wears it to", section: "customer", kind: "multi", max: 3,
      question: `Where does she wear ${brand}?`, note: "Pick up to three.",
      options: [
        { label: "Work" }, { label: "Weekends and brunch" }, { label: "Church" }, { label: "Weddings and events" },
        { label: "Nights out" }, { label: "Holidays" }, { label: "Every day" },
      ],
    },
    {
      id: "channels", label: "Finds you on", section: "customer", kind: "multi", question: "Where does she find you now?",
      options: [
        { label: "Instagram" }, { label: "Facebook" }, { label: "TikTok" }, { label: "WhatsApp" },
        { label: "Pop-ups and markets" }, { label: "Word of mouth" },
      ],
    },
    {
      id: "feeling", label: "How she should feel", section: "customer", kind: "longtext", optional: true,
      question: "When she opens her parcel, how should she feel?", placeholder: "Like she treated herself",
    },
    {
      id: "categories", label: "Selling", section: "store", kind: "multi", question: "What will you sell at launch?",
      options: [
        { label: "Dresses" }, { label: "Two-piece sets" }, { label: "Skirts" }, { label: "Tops and blouses" },
        { label: "Trousers" }, { label: "Jackets and blazers" }, { label: "Occasion and traditional wear" }, { label: "Accessories" },
      ],
      extra: { label: "Anything else?", placeholder: "Kids’ matching outfits" },
    },
    {
      id: "count", label: "Products at launch", section: "store", kind: "single", question: "Roughly how many pieces at launch?",
      options: [{ label: "Under 20" }, { label: "20 to 50" }, { label: "50 to 100" }, { label: "More than 100" }],
    },
    {
      id: "prices", label: "Price range", section: "store", kind: "single", question: "Most of your pieces cost…",
      options: [{ label: "Under R300" }, { label: "R300 to R700" }, { label: "R700 to R1,500" }, { label: "More than R1,500" }],
    },
    {
      id: "sizes", label: "Sizes", section: "store", kind: "multi", question: "Which sizes do you carry?",
      options: [
        { label: "XS to XL" }, { label: "Plus sizes", detail: "XXL and up" }, { label: "Number sizes", detail: "30 to 44" },
        { label: "One size" }, { label: "Made to measure" },
      ],
    },
    {
      id: "stock", label: "Stock", section: "store", kind: "single", question: "How does your stock work?",
      options: [
        { label: "Ready to ship", detail: "Pieces are made and waiting" },
        { label: "Made to order", detail: "You make it after she pays" },
        { label: "A mix of both" },
      ],
      extra: {
        label: "How many days to make an order?", placeholder: "5 working days",
        showWhen: answers => picked(answers, "stock", "Made to order") || picked(answers, "stock", "A mix of both"),
      },
    },
    {
      id: "shoot", label: "Product photos", section: "store", kind: "single", question: "How are your pieces photographed?",
      options: [
        { label: "On a model" }, { label: "Flat lay" }, { label: "On a hanger or mannequin" },
        { label: "Phone photos for now" }, { label: "Not shot yet" },
      ],
    },
    {
      id: "returns", label: "Returns", section: "store", kind: "single", question: "What’s your returns policy?",
      note: "It goes on the store, so customers know before they buy.",
      options: [
        { label: "Exchanges only" }, { label: "Refunds within 7 days" }, { label: "Refunds within 14 days" },
        { label: "No returns on sale items" }, { label: "Help me decide" },
      ],
      extra: { label: "Anything specific?", placeholder: "Tags must still be on" },
    },
    {
      id: "domain", label: "Web address", section: "store", kind: "single", question: "Do you have a web address yet?",
      options: [
        { label: "Yes, I own one" },
        { label: "No, help me get one", detail: "Like mkhosomuhle.co.za" },
        { label: "Not sure" },
      ],
      extra: { label: "Your web address", placeholder: "mkhosomuhle.co.za", showWhen: answers => picked(answers, "domain", "Yes, I own one") },
    },
    {
      id: "links", label: "Stores she loves", section: "inspo", kind: "links", optional: true, max: 5,
      question: "Share a few stores you love.", note: "Paste up to five links. Instagram pages count too.", placeholder: "store.co.za",
    },
    {
      id: "screens", label: "Screenshots", section: "inspo", kind: "uploads", optional: true, max: 6,
      question: "Got screenshots of looks you love?", note: "Stores, Instagram posts, anything that inspires you. Up to six pictures.",
    },
    {
      id: "love", label: "What she loves", section: "inspo", kind: "longtext", optional: true,
      question: "What do you love about them?", placeholder: "The big photos, the calm colours, how easy it is to pay",
    },
    {
      id: "rivals", label: "Similar brands", section: "inspo", kind: "text", optional: true,
      question: "Which other brands does your customer buy from?", placeholder: "Brands she also shops",
    },
    { id: "contact", label: "Contact", section: "finish", kind: "contact", question: "Where can I reach you?" },
    {
      id: "notes", label: "Notes", section: "finish", kind: "longtext", optional: true,
      question: "Anything you’re dreaming of, or worried about?", placeholder: "Say it all, nothing is too small",
    },
  ],
  messageIntro: answers => `Hi Sabelo, it’s ${firstName(answers) || "me"} from ${brand}. Here’s my store brief.`,
  sheetTitle: () => `${brand}: store brief`,
  reviewNote: "Check it over, then send it to me. You can change anything.",
  consent: "By sending, you agree that Ntombii Tech may keep these answers and pictures to design and build your store.",
  sent: { title: "Beautiful. Your brief is with me.", lead: "I’ll go through every answer and come back to you on WhatsApp with first ideas for the store." },
};
