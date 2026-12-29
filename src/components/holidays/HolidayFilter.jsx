"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { holidays, allHotels, allPackages, destinations } from "@/data/travelData";
import { sans, serif, wrap, grid, button } from "@/components/home/shared";

const types = ["All", "Honeymoon", "Family", "Weekend", "Wildlife"];
const photos = Object.fromEntries(destinations.map((d) => [d.city, d.image]));
const steps = [
  ["1. Choose", "Pick a destination or package you like."],
  ["2. Enquire", "Send us your dates and number of guests."],
  ["3. Confirm", "We share the plan and price. You confirm."],
];
const faqs = [
  ["Can I customise a package?", "Yes. Tell us what you want to add, remove or change, and we will plan around it."],
  ["What is included in a package?", "Inclusions may differ by package. We share the full list before you confirm."],
  ["How is the price decided?", "It depends on your dates, number of guests and choice of hotel."],
  ["What if I need to cancel?", "Cancellation terms depend on the hotel and package. We share them before you book."],
];
const nights = Object.fromEntries(allPackages.map((p) => [p.title, p.nights]));
const tags = Object.fromEntries(allPackages.map((p) => [p.title, p.tags]));
const durations = ["2–3 nights", "4–5 nights", "6+ nights"];
const range = (n) => (n <= 3 ? durations[0] : n <= 5 ? durations[1] : durations[2]);

const packages = allPackages;

export default function HolidayFilter() {
  const [filters, setFilters] = useState({ city: [], type: [], duration: [] });

  const toggle = (key, value) => setFilters((f) => ({ ...f, [key]: f[key].includes(value) ? f[key].filter((x) => x !== value) : [...f[key], value] }));
  const match = (key, values) => filters[key].length === 0 || values.some((v) => filters[key].includes(v));
  const shown = packages.filter((p) => match("city", [p.city]) && match("type", tags[p.title] ?? []) && match("duration", [range(nights[p.title])]));
  const hotels = holidays.filter((p) => match("city", [p.city])).flatMap((p) => p.hotels.map((name) => ({ name, city: p.city })));
  const groups = [
    ["city", "Destination", holidays.map((p) => p.city)],
    ["type", "Trip type", types.filter((t) => t !== "All")],
    ["duration", "Duration", durations],
  ];
  const title = `${serif.className} text-3xl sm:text-4xl`;

  return (
    <div className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
      <section className={wrap}>
        <h2 className={`${title} mb-6`}>Popular destinations</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {holidays.map((p) => (
            <Link key={p.slug} href={`/holiday-destinations/${p.slug}`} className="group relative block h-56 overflow-hidden text-white">
              <Image src={photos[p.city]} alt="" fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover brightness-75 transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <span className={`${sans.className} block text-2xl`}>{p.city}</span>
                <span className="text-xs">{p.hotels.length} {p.hotels.length === 1 ? "stay" : "stays"}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="packages" className="scroll-mt-20 bg-[#ece3d6]">
        <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[260px_1fr]`}>
          <aside className="space-y-5 bg-[#fffdf9] p-5 text-sm lg:sticky lg:top-24">
            {groups.map(([key, label, options]) => (
              <fieldset key={key}>
                <legend className="mb-2 font-medium">{label}</legend>
                <div className="flex flex-wrap gap-2">
                  {options.map((o) => (
                    <button key={o} type="button" aria-pressed={filters[key].includes(o)} onClick={() => toggle(key, o)}
                      className={`min-h-11 border border-[#1e3246] px-3 ${filters[key].includes(o) ? "bg-[#1e3246] text-white" : ""}`}>
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <button type="button" onClick={() => setFilters({ city: [], type: [], duration: [] })} className={`${button} w-full`}>Clear filters</button>
          </aside>

          <div className="space-y-5">
            <h2 className={title}>Holiday packages</h2>
            <p className="font-serif text-sm" aria-live="polite">{shown.length} {shown.length === 1 ? "package" : "packages"} found</p>
            {shown.map((p) => (
              <article key={p.title} className="grid bg-[#fffdf9] md:grid-cols-[260px_1fr_180px]">
                <div className="relative min-h-52">
                  <Image src={photos[p.city]} alt={p.title} fill sizes="(max-width: 768px) 100vw, 260px" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[2px] text-[#7a5d28]">{p.city}</p>
                  <h3 className={`${sans.className} text-2xl`}><Link href={`/packages/${p.slug}`}>{p.title}</Link></h3>
                  <ul className="my-3 flex flex-wrap gap-2 text-xs">
                    {tags[p.title]?.map((t) => <li key={t} className="border border-[#cfc3ad] px-2 py-1">{t}</li>)}
                  </ul>
                  <p className="mb-2 text-sm">{nights[p.title]} Nights / {nights[p.title] + 1} Days</p>
                  <p className="text-sm">✓ Stay &nbsp; ✓ Meals &nbsp; ✓ Sightseeing</p>
                </div>
                <div className="flex flex-col justify-center gap-3 border-t border-[#e8dfd0] p-5 text-center md:border-l md:border-t-0">
                  <p className={`${sans.className} text-xl`}>Price on request</p>
                  <Link href={`/packages/${p.slug}`} className={button}>View details</Link>
                </div>
              </article>
            ))}
            {shown.length === 0 && (
              <p className="bg-[#fffdf9] p-6">No package matches these filters. <Link href="/contact" className="text-[#7a5d28] underline">Ask us for a custom plan</Link>.</p>
            )}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={`${title} mb-6`}>Where you can stay</h2>
        <ul className={grid}>
          {hotels.map((h) => (
            <li key={h.name} className="bg-[#fffdf9]">
              <div className="relative h-40">
                <Image src={photos[h.city]} alt={h.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
              </div>
              <div className="p-4">
                <Link href={`/hotels/${allHotels.find((x) => x.name === h.name)?.slug}`} className={`${sans.className} block text-xl`}>{h.name}</Link>
                <p className="text-sm">{h.city}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#1e3246] text-center text-white">
        <div className={wrap}>
          <h2 className={`${title} mb-8`}>How booking works</h2>
          <div className={grid}>
            {steps.map(([name, text]) => (
              <div key={name}>
                <h3 className={`${sans.className} text-2xl text-[#d4b574]`}>{name}</h3>
                <p className="mt-2 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-wrap gap-12`}>
        <div className="flex-[1_1_280px]">
          <p className="text-xs uppercase tracking-[2px] text-[#7a5d28]">Need help?</p>
          <h2 className={`${title} mb-4 mt-2`}>Frequently asked questions</h2>
          <p className="font-serif mb-6">Still have a question? Our team will help you.</p>
          <Link href="/contact" className={button}>Contact us</Link>
        </div>
        <div className="flex-[2_1_300px] space-y-3">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border border-[#e3d9c8] bg-[#fffdf9] px-5">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-2xl text-[#7a5d28] group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-[#4a5a6a]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#ece3d6] px-6 py-16 text-center">
        <h2 className={`${title} mb-2`}>Want a custom trip?</h2>
        <p className="font-serif mb-5">Tell us where and when.</p>
        <Link href="/contact" className={button}>Plan my holiday →</Link>
      </section>
    </div>
  );
}
