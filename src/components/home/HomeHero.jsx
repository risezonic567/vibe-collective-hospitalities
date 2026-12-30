"use client";

import { useRouter } from "next/navigation";
import { holidays } from "@/data/travelData";


const destinations = holidays.map((h) => h.city);
const field = "flex min-w-[180px] flex-1 flex-col gap-1.5 text-xs";
const input = "h-11 w-full border border-[#cfc3ad] bg-white px-2.5 text-sm";
const button = "bg-[#c2a15f] px-[26px] py-3.5 text-sm font-medium text-[#1e3246]";

export default function HomeHero() {
  const router = useRouter();
  const openDestination = (e) => {
    e.preventDefault();
    const city = new FormData(e.currentTarget).get("destination");
    router.push(`/holiday-destinations/${city.toLowerCase()}`);
  };

  return (
    <section className="font-sans relative min-h-[600px] overflow-hidden bg-[#2f4a42] text-white">
      <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover brightness-[0.65]">
        <source src="/videos/Home%20Page%20Video.mp4" type="video/mp4" />
      </video>
      {/* <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(20,32,43,0.78)_0%,rgba(20,32,43,0.52)_52%,rgba(20,32,43,0.12)_100%)]" /> */}

      <div className="relative mx-auto max-w-[1188px] px-5 pb-[60px] pt-[120px] sm:px-6">
        <p className="text-xs tracking-[3px]">HOLIDAYS · HOTELS · WEDDINGS</p>
        <h1 className="mb-7 mt-[18px] max-w-[680px] text-[clamp(2.5rem,9vw,4.25rem)] font-sans font-semibold leading-[1.05]">
          Where every journey becomes a memory.
        </h1>
        <a href="/holidays" className={`${button} inline-block`}>Explore holiday packages →</a>

        <form onSubmit={openDestination} className="mt-12 flex flex-wrap items-end gap-3.5 bg-[#f8f3ec] p-4 text-[#1e3246] sm:mt-20 sm:p-5">
          <label className={field}>
            Destination
            <select name="destination" className={input}>
              {destinations.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <label className={field}>
            Travel date
            <input type="date" name="date" className={input} />
          </label>
          <label className={field}>
            Guests
            <input type="number" name="guests" min="1" defaultValue="2" className={input} />
          </label>
          <button type="submit" className={`${button} h-11 py-0`}>Search packages</button>
        </form>
      </div>
    </section>
  );
}
