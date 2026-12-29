"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { allHotels, destinations } from "@/data/travelData";
import { sans, serif, wrap, grid } from "@/components/home/shared";

export default function HotelList() {
  const [city, setCity] = useState("All");
  const cities = ["All", ...destinations.filter((d) => d.hotels.length).map((d) => d.city)];
  const shown = allHotels.filter((h) => city === "All" || h.city === city);

  return (
    <section className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
      <div className={wrap}>
        <div className="mb-6 flex flex-wrap justify-center gap-2.5" role="group" aria-label="City">
          {cities.map((c) => (
            <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)}
              className={`min-h-11 border border-[#1e3246] px-5 text-sm ${city === c ? "bg-[#1e3246] text-white" : ""}`}>
              {c}
            </button>
          ))}
        </div>
        <p className="mb-6 text-center text-sm" aria-live="polite">{shown.length} {shown.length === 1 ? "hotel" : "hotels"}</p>
        <div className={grid}>
          {shown.map((h) => (
            <Link key={h.slug} href={`/hotels/${h.slug}`} className="group block bg-[#fffdf9]">
              <div className="relative h-60 overflow-hidden">
                <Image src={h.image} alt={h.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[2px] text-[#7a5d28]">{h.city}</p>
                <h2 className={`${sans.className} text-2xl`}>{h.name}</h2>
                <span className="mt-3 block text-sm text-[#7a5d28]">View details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
