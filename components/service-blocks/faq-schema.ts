/** FAQPage node for JSON-LD from question/answer pairs */
export function faqNode(id: string, items: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }
}
