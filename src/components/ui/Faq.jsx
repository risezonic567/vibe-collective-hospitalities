import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion } from "@/components/ui/Accordion";
import JsonLd from "@/components/seo/JsonLd";

export default function Faq({
  eyebrow = "Inquiries & Clarity",
  title = "Frequently Addressed Curiosities",
  description = "Answers to help you understand our engagement process, transparency, and operational rigor.",
  items = [],
}) {
  const list = items.map((item, i) => {
    const q = item.question ?? item.q ?? item.title;
    const a = item.answer ?? item.a ?? item.content;
    return { ...item, id: item.id ?? i, q, a, question: q, answer: a, title: q, content: a };
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <Section variant="ivory" className="border-b border-[#e8dfd0]">
      <JsonLd data={schema} />
      <Container size="narrow">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-[#1d3347] mt-3">{title}</h2>
          <p className="font-serif text-sm sm:text-base text-[#536474] font-light mt-4">{description}</p>
        </div>
        <Accordion items={list} />
      </Container>
    </Section>
  );
}
