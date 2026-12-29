import { address, company, email, updated } from "@/data/legalData";

export default function LegalPage({ title, sections }) {
  return (
    <main className="bg-[#f8f6f1] text-[#1e3246]">
      <header className="bg-[#1e3246] px-6 pb-16 pt-40 text-center text-white">
        <h1 className="text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 text-white/80">Last updated: {updated}</p>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16">
        {sections.map(([heading, lines], i) => (
          <section key={heading} className="mb-8">
            <h2 className="text-2xl font-semibold">{i + 1}. {heading}</h2>
            {lines.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-gray-700">{line}</p>
            ))}
          </section>
        ))}
        <section className="border-t border-[#c9a86a] pt-6">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-3">{company}<br />{address}<br />{email}</p>
        </section>
      </div>
    </main>
  );
}