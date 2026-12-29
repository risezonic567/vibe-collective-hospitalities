import Link from "next/link";
import { destinations } from "@/data/travelData";
import HowItWorks from "@/components/services/HowItWork";

export const metadata = { title: "Our Services | Vibe Collective Hospitality" };

const others = [
  ["/hotels", "Stays", "Hotels, resorts and villas across our destinations.", "stays"],
  ["/weddings", "Weddings", "Destination weddings, lawns and venues.", "wedding"],
  ["/events", "Conferences & Events", "Meetings, parties and corporate gatherings.", "events"],
];

const steps = [
  ["Choose", "Pick your destination and travel dates."],
  ["Enquire", "Share your group size and needs."],
  ["Plan", "Our team suggests a stay and package."],
  ["Travel", "Confirm your booking and enjoy."],
];

// Apna banner lagane ke liye: const banner = "/images/services-banner.jpg";
const banner = destinations[0].image;

const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition";
const card = "flex flex-col overflow-hidden rounded-2xl border border-[#e6dfd0] bg-white shadow-lg";

function Card({ href, title, text, image, action }) {
  return (
    <article className={card}>
      <div className="h-52 bg-[#dfe4ea] bg-cover bg-center" style={{ backgroundImage: `url("${image}")` }} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="flex-1 text-gray-600">{text}</p>
        <Link href={href} className={`${btn} bg-[#1e3246] text-white hover:bg-[#2b4663]`}>{action}</Link>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <main className="bg-[#f8f6f1] text-[#1e3246]">
      <section
        className="relative flex min-h-[530px] items-center justify-center bg-[#1e3246] bg-cover bg-center px-6 pb-20 pt-32 text-center text-white"
        style={{ backgroundImage: `url("${banner}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-[#1e3246]/80" />
        <div className="relative mx-auto max-w-5xl">
          <p className="flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a86a]">
            <span className="h-px w-8 bg-[#c9a86a]" />
            Our Services
            <span className="h-px w-8 bg-[#c9a86a]" />
          </p>
          <h1 className="mt-6 text-5xl leading-tight md:text-7xl">
            Holidays Planned <em className="text-[#c9a86a]">Around You</em>
          </h1>
          <div className="mx-auto mt-8 h-px w-20 bg-[#c9a86a]" />
          <p className="mx-auto mt-8 max-w-3xl text-lg text-white/85 md:text-xl">
            Choose a destination and we will help with your stay, plus weddings and events.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#holidays" className={`${btn} bg-[#c9a86a] text-[#1e3246]`}>Explore Holidays</a>
            <Link href="/contact" className={`${btn} border border-white`}>Enquire Now</Link>
          </div>
        </div>
      </section>

      <section id="holidays" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-4xl font-semibold">Holiday Packages</h2>
        <p className="mt-2 text-lg text-gray-600">Hills, forests, heritage and beaches.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <Card key={d.slug} href={`/holiday-destinations/${d.slug}`} title={d.city} text={d.intro} image={d.image} action={d.packages.length ? "View Packages" : "View Hotels"} />
          ))}
        </div>
      </section>

      <section className="bg-[#efebe2] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold">More Services</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map(([href, title, text, img]) => (
              <Card key={href} href={href} title={title} text={text} image={`/images/${img}.jpg`} action="Explore" />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {/* <h2 className="text-3xl font-semibold">How it works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border border-[#e6dfd0] bg-white p-6">
              <span className="text-3xl font-semibold text-[#a8864a]">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </li>
          ))}
        </ol> */}

        <HowItWorks/>
      </section>  

      <section className="bg-[#1e3246] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-semibold">Plan your next holiday</h2>
        <p className="mt-3 text-white/80">Tell us your destination and dates.</p>
        <Link href="/contact" className={`${btn} mt-6 bg-[#c9a86a] text-[#1e3246]`}>Send Enquiry</Link>
      </section>
    </main>
  );
}