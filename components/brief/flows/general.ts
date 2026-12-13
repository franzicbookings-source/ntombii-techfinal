// ntombii.tech/start: the brief any new client can fill in before a quote.
import { firstName, picked, type Flow } from "../engine";

export const depositNote = "A 20% deposit starts the work. You pay the balance once-off, or monthly from R1,000 a month.";

export const generalFlow: Flow = {
  id: "general",
  storageKey: "ntombii-brief-v2",
  path: "ntombii.tech/start",
  intro: {
    title: "Let’s plan your website.",
    lead: "Your answers come straight to me, and I’ll reply on WhatsApp with a plan and a quote. Stop any time and pick up where you left off.",
    start: "Let’s start",
  },
  sections: [
    { id: "you", title: "Your business", blurb: "Who you are and where you work.", icon: "people" },
    { id: "project", title: "The website", blurb: "What it must do for you.", icon: "browser" },
    { id: "inspo", title: "Inspiration", blurb: "Websites you like, so I can see your taste.", icon: "search" },
    { id: "money", title: "Timing and budget", blurb: "When you need it and what fits your pocket.", icon: "review" },
    { id: "contact", title: "Contact", blurb: "Where I can reach you.", icon: "chat" },
  ],
  steps: [
    { id: "name", label: "Name", section: "you", kind: "text", question: "First things first. What’s your name?", placeholder: "Your name", autoComplete: "name" },
    {
      id: "business", label: "Business", section: "you", kind: "text", optional: true, skipLabel: "No name yet",
      question: answers => firstName(answers) ? `Nice to meet you, ${firstName(answers)}. What’s your business called?` : "What’s your business called?",
      placeholder: "Business name", autoComplete: "organization",
    },
    {
      id: "industry", label: "Industry", section: "you", kind: "single", question: "What kind of business is it?",
      options: [
        { label: "Shop or retail" }, { label: "Food and catering" }, { label: "Beauty and wellness" },
        { label: "Construction and trades" }, { label: "Security" }, { label: "Professional services" },
        { label: "Events and entertainment" }, { label: "Non-profit or community" }, { label: "Something else" },
      ],
      extra: { label: "In one line, what do you do?", placeholder: "We cater weddings and funerals in Newcastle" },
    },
    {
      id: "location", label: "Location", section: "you", kind: "single", question: "Where is the business based?",
      options: [
        { label: "Newcastle" }, { label: "Osizweni or Madadeni" }, { label: "Elsewhere in KZN" },
        { label: "Pretoria or Centurion" }, { label: "Elsewhere in South Africa" },
      ],
      extra: {
        label: "Which town?", placeholder: "Vryheid",
        showWhen: answers => picked(answers, "location", "Elsewhere in KZN") || picked(answers, "location", "Elsewhere in South Africa"),
      },
    },
    {
      id: "type", label: "Building", section: "project", kind: "single", question: "What are we building?",
      options: [
        { label: "Business website", detail: "Pages about your business and services" },
        { label: "Online store", detail: "Sell products and take payments" },
        { label: "Landing page", detail: "One page for a campaign, event or launch" },
        { label: "Redesign", detail: "Improve the website you already have" },
        { label: "Web app or dashboard", detail: "A custom system for your business" },
        { label: "Not sure yet", detail: "We’ll work it out together" },
      ],
    },
    {
      id: "goals", label: "Goals", section: "project", kind: "multi", max: 3, question: "What must the website do for you?", note: "Pick up to three.",
      options: [
        { label: "Bring in enquiries on WhatsApp" }, { label: "Sell products online" }, { label: "Take bookings" },
        { label: "Make us look professional" }, { label: "Show off our work" }, { label: "Share news and events" },
        { label: "Show up on Google" },
      ],
    },
    {
      id: "products", label: "Products", section: "project", kind: "single", question: "How many products will you sell?",
      when: answers => picked(answers, "type", "Online store") || picked(answers, "goals", "Sell products online"),
      options: [{ label: "1 to 10" }, { label: "11 to 50" }, { label: "51 to 200" }, { label: "More than 200" }],
      extra: { label: "What do you sell?", placeholder: "Women’s clothing, sizes S to XXL" },
    },
    {
      id: "features", label: "Features", section: "project", kind: "multi", optional: true, question: "Which of these do you need?",
      options: [
        { label: "WhatsApp chat button" }, { label: "Online payments" }, { label: "Bookings or appointments" },
        { label: "Photo gallery" }, { label: "Blog or news" }, { label: "Contact form" },
        { label: "Editor to update it myself" }, { label: "Google Maps location" }, { label: "isiZulu and English" },
      ],
      extra: { label: "Anything else?", placeholder: "Something not on the list" },
    },
    {
      id: "assets", label: "Already have", section: "project", kind: "multi", exclusive: "Nothing yet", question: "What do you already have?",
      options: [
        { label: "A domain name", detail: "Like yourbusiness.co.za" }, { label: "A current website" }, { label: "A logo" },
        { label: "Brand colours" }, { label: "Good photos" }, { label: "Nothing yet" },
      ],
      extra: {
        label: "Your website or domain", placeholder: "yourbusiness.co.za",
        showWhen: answers => picked(answers, "assets", "A current website") || picked(answers, "assets", "A domain name"),
      },
    },
    {
      id: "content", label: "Words and photos", section: "project", kind: "single", question: "Who’s handling the words and photos?",
      options: [{ label: "I have them ready" }, { label: "I have some of it" }, { label: "I need help with both" }],
    },
    {
      id: "links", label: "Sites they like", section: "inspo", kind: "links", optional: true, max: 5,
      question: "Any websites you love?", note: "Paste up to five links. Instagram pages count too.", placeholder: "website.co.za",
    },
    {
      id: "screens", label: "Screenshots", section: "inspo", kind: "uploads", optional: true, max: 6,
      question: "Got screenshots of designs you like?", note: "Add up to six pictures from your phone.",
    },
    {
      id: "love", label: "What they like", section: "inspo", kind: "longtext", optional: true,
      when: answers => Array.isArray(answers.links) && answers.links.some(Boolean),
      question: "What do you like about them?", placeholder: "The big photos, the colours, how easy it is to order",
    },
    {
      id: "timeline", label: "Timeline", section: "money", kind: "single", question: "When do you need it live?",
      options: [{ label: "As soon as possible" }, { label: "Within a month" }, { label: "In 1 to 3 months" }, { label: "No rush" }],
      extra: { label: "A date it must be live by (if any)", placeholder: "Launch event on 20 February" },
    },
    {
      id: "budget", label: "Budget", section: "money", kind: "single", question: "What budget do you have in mind?", note: depositNote,
      options: [
        { label: "R2,500 to R3,500" }, { label: "R3,500 to R5,000" }, { label: "R5,000 to R10,000" },
        { label: "More than R10,000" }, { label: "Not sure yet", detail: "Help me choose" },
      ],
    },
    {
      id: "payment", label: "Paying", section: "money", kind: "single", question: "How would you like to pay the balance?",
      options: [{ label: "Once-off" }, { label: "Monthly", detail: "From R1,000 a month" }, { label: "Let’s discuss" }],
    },
    {
      id: "source", label: "Found us through", section: "contact", kind: "single", question: "How did you hear about Ntombii Tech?",
      options: [
        { label: "Google" }, { label: "Facebook" }, { label: "Instagram" }, { label: "TikTok" },
        { label: "A friend or client" }, { label: "A website you built" }, { label: "An event" }, { label: "Other" },
      ],
    },
    { id: "contact", label: "Contact", section: "contact", kind: "contact", question: "Where can I reach you?" },
    {
      id: "notes", label: "Notes", section: "contact", kind: "longtext", optional: true,
      question: "Anything else I should know?", placeholder: "Competitors, must-haves, worries, ideas",
    },
  ],
  messageIntro: () => "Hi Sabelo, here’s my website brief from ntombii.tech/start.",
  sheetTitle: answers => String(answers.business ?? "").trim() ? `${String(answers.business).trim()}: website brief` : "Your website brief",
  sheetNote: depositNote,
  reviewNote: "Check it, then send it. I’ll reply on WhatsApp.",
  consent: "By sending, you agree that Ntombii Tech may keep these answers and pictures to reply to you and prepare a quote.",
  sent: { title: "Got it. Your brief is with me.", lead: "Let me know on WhatsApp too, and I’ll reply with next steps and a quote." },
};
