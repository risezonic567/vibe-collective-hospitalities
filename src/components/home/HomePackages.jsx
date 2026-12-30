"use client";

import { useState } from "react";
import Link from "next/link";
import { allPackages as packages } from "@/data/travelData";
import { sans, wrap, grid, button, Heading, Card } from "./shared";

const filters = ["All", "Honeymoon", "Family", "Weekend", "Wildlife"];

export default function HomePackages() {
  const [active, setActive] = useState("All");
  const shown = packages.filter((p) => active === "All" || p.tags.includes(active));

  return (
    <section id="holidays" className={`${sans.className} bg-[#ece3d6] text-[#1e3246]`}>
      <div className={wrap}>
        <Heading label="Holiday packages" title="Holidays, thoughtfully planned" />
        <div className="mb-8 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}
              className={`min-h-11 border border-[#1e3246] px-[22px] text-sm ${active === f ? "bg-[#1e3246] text-white" : ""}`}>
              {f}
            </button>
          ))}
        </div>
        <div className={grid}>
          {shown.map((p) => (
            <Card key={p.title} title={p.title} image={p.image} href={`/holiday-destinations/${p.citySlug}`} action="View details" height="h-60">
              {p.nights} Nights · Stay + meals + sightseeing<br />
              <b>{p.price !== "" && p.price != null ? `From ₹${p.price} per person` : "Price on request"}</b>
            </Card>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Link href="/contact" className={button}>View all packages</Link>
        </div>
      </div>
    </section>
  );
}
