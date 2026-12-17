import type { LocationQuestion } from "./location-faq";

// Payment terms shown on the Pricing page and summarised on the Terms page. Keep the two in step.
export const depositPercent = "20%";
export const minimumInstalment = "R1,000";

export const paymentQuestions: readonly LocationQuestion[] = [
  { question: "How do I pay for my website?", answer: `A ${depositPercent} deposit books your project and we start work once it is paid. You can then pay the balance once-off when your website is ready to launch, or in monthly instalments of at least ${minimumInstalment} a month. Your quote confirms the amounts and dates.` },
  { question: "Can I pay off my website monthly?", answer: `Yes. After the ${depositPercent} deposit, you can spread the balance over monthly instalments from ${minimumInstalment} a month. You choose the amount, and we agree on the number of payments before we start.` },
  { question: "Is the deposit refundable?", answer: "The deposit covers planning and the first design work, so it is not refundable once work has started. If you cancel before we start, we refund it in full." },
  { question: "When does the website belong to me?", answer: "Once your account is paid in full, the website, the content you supplied and the domain registered for you are yours, and we hand over the logins. Until then, Ntombii Tech keeps control of the hosting and admin access." },
  { question: "What happens if I miss an instalment?", answer: "We'll remind you first. If a payment stays outstanding after the notice period set out in your quote, we may pause work, or take the website offline, until the account is up to date." },
  { question: "How many changes can I ask for?", answer: "Every package includes two rounds of changes at each stage and 14 days of support after launch. Further changes, new pages or extra content work are quoted before we do them." },
];
