import { siteUrl } from "./site-seo";
import { StructuredData } from "./structured-data";

export type LocationQuestion = { question: string; answer: string };

// Renders a location page's FAQ and the matching FAQPage data, so the visible answers and the structured data never drift apart.
export function LocationFaq({ heading, path, questions }: { heading: string; path: string; questions: readonly LocationQuestion[] }) {
  const data = {
    "@context": "https://schema.org", "@type": "FAQPage",
    "@id": `${siteUrl}${path}#faq`,
    mainEntity: questions.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
  return <section className="depth-faq wrap" id="faq">
    <StructuredData data={data} />
    <div><h2>{heading}</h2></div>
    <div>{questions.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div>
  </section>;
}
