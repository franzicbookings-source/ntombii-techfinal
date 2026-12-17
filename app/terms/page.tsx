import Link from "next/link";
import { InnerPage } from "@/components/inner-pages";
import { pageMetadata } from "@/components/site-seo";
import { depositPercent, minimumInstalment } from "@/components/payment-terms";

export const metadata = pageMetadata({ title: "Terms for Website Projects", description: `How Ntombii Tech website projects work: a ${depositPercent} deposit, monthly payment options from ${minimumInstalment}, changes, ownership, hosting and cancellations.`, path: "/terms" });

export default function TermsPage() {
  return <InnerPage><article className="privacy-page wrap">
    <header><h1>How we work together.</h1><p>Terms for website projects · Updated 13 December 2026</p></header>
    <section><h2>Your quote</h2><p>Before any work starts, we send you a quote that sets out the pages, features, price, payment plan and timeline. These terms apply together with your quote. If the two differ, the quote applies.</p></section>
    <section><h2>Deposit and payment</h2><p>A {depositPercent} deposit books your project, and we start work once it is paid. You can pay the balance once-off when your website is ready to launch, or in monthly instalments of at least {minimumInstalment} a month, as agreed in your quote.</p><p>The deposit covers planning and the first design work, so it is not refundable once work has started. If you cancel before we start, we refund it in full.</p></section>
    <section><h2>Missed payments</h2><p>If an instalment is missed, we'll remind you first. If it stays outstanding after the notice period set out in your quote, we may pause work, or take the website offline, until the account is up to date.</p></section>
    <section><h2>Your content</h2><p>You supply your logo, text, photos and product information, and confirm that you have the right to use them. Delays in receiving content can move the timeline. Writing, photography or product uploads we do for you are quoted separately.</p></section>
    <section><h2>Changes</h2><p>Every package includes two rounds of changes at each stage and 14 days of support after launch. Further changes, new pages and ongoing updates are quoted before we do them.</p></section>
    <section><h2>Ownership and handover</h2><p>Once your account is paid in full, the website, the content you supplied and any domain registered in your business name belong to you, and we hand over the logins. Until then, Ntombii Tech keeps control of the hosting and admin access. We may show the finished website in our portfolio unless you ask us not to.</p></section>
    <section><h2>Hosting, domains and other costs</h2><p>Domain, hosting, Shopify subscriptions, paid themes, apps and payment fees are separate from the design fee and are confirmed in your quote. These services are run by other companies under their own terms.</p></section>
    <section><h2>Cancelling a project</h2><p>You can cancel at any time by letting us know in writing. If you cancel after work has started, the deposit is kept and any work completed beyond it is charged as set out in your quote.</p></section>
    <section><h2>Your information</h2><p>We use the details you share only to plan, build and support your website, and we handle them in line with the Protection of Personal Information Act (POPIA). Read how the website itself handles information in our <Link href="/privacy">privacy notice</Link>.</p></section>
    <section><h2>Questions</h2><p>If anything here is unclear, ask before you pay the deposit. Email <a href="mailto:hello@ntombii.tech">hello@ntombii.tech</a> or WhatsApp 081 236 0230.</p></section>
    <Link className="text-link" href="/pricing">See website packages <span aria-hidden="true">↗</span></Link>
  </article></InnerPage>;
}
