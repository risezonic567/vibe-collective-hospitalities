"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { useScrolled } from "@/components/ui/useScrolled";
import { sans, serif } from "@/components/home/shared";
import { holidays, getDestination } from "@/data/travelData";

const links = [
  { label: "About", href: "/about" },
  { label: "Holidays", href: "/holidays", dropdown: true },
  { label: "Services", href: "/services" },
  { label: "Weddings", href: "/weddings" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

function CityLinks({ place, onSelect }) {
  const data = getDestination(place.slug);
  const cityHref = `/holiday-destinations/${place.slug}`;
  const groups = [
    ["Packages", data.packages.map((p) => ({ name: p.title, href: `/packages/${p.slug}` }))],
    ["Hotels", data.hotels.map((h) => ({ name: h.name, href: `/hotels/${h.slug}` }))],
  ];

  return (
    <div className="space-y-4">
      {groups.map(([title, items]) => items.length > 0 && (
        <div key={title}>
          <p className="mb-1 text-xs uppercase tracking-[2px] text-[#7a5d28]">{title}</p>
          {items.map((item) => (
            <Link key={item.href} href={item.href} onClick={onSelect} className="block py-1.5 text-sm text-[#1e3246] hover:text-[#7a5d28]">{item.name}</Link>
          ))}
        </div>
      ))}
      <Link href={cityHref} onClick={onSelect} className="inline-block text-sm font-medium text-[#7a5d28]">Explore {place.city} →</Link>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isScrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [city, setCity] = useState(holidays[0]);
  const overlayRef = useRef(null);
  const menuBtnRef = useRef(null);

  const close = () => { setMenuOpen(false); setDropOpen(false); };

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.querySelector("button")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
      if (e.key !== "Tab" || !overlayRef.current) return;
      const items = [...overlayRef.current.querySelectorAll("a[href], button, summary")].filter((el) => el.offsetParent);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      menuBtnRef.current?.focus();
    };
  }, [menuOpen]);

  const logo = <Image src="/logo/vibe-collectivenav-logo.png" alt="" width={1150} height={849} priority className="h-[72px] w-[100px] object-contain" />;

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header className={`${sans.className} fixed inset-x-0 top-0 z-[70] h-[80px] bg-[#1e3246] text-white ${isScrolled ? "shadow-lg" : ""}`}>
        <div className="relative mx-auto flex h-full max-w-[1188px] items-center justify-between px-6">
          <Link href="/" aria-label={`${site.name} - Home`}>{logo}</Link>

          <nav aria-label="Main Navigation" className="hidden h-full items-center gap-7 text-md lg:flex">
            {links.map((item) => item.dropdown ? (
              <div key={item.label} className="flex h-full items-center"
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}
                onKeyDown={(e) => e.key === "Escape" && setDropOpen(false)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDropOpen(false)}>
                <Link href={item.href} onClick={close} onFocus={() => setDropOpen(true)} className="flex items-center gap-1 hover:text-[#d4b574]">
                  {item.label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${dropOpen ? "rotate-180" : ""}`} />
                </Link>
                {dropOpen && (
                  <div className="absolute right-6 top-full flex w-[640px] border-t-2 border-[#c2a15f] bg-[#f8f3ec] text-[#1e3246] shadow-xl">
                    <ul className="w-48 bg-[#ece3d6] py-3">
                      {holidays.map((place) => (
                        <li key={place.slug}>
                          <button type="button" aria-pressed={city.slug === place.slug}
                            onMouseEnter={() => setCity(place)} onFocus={() => setCity(place)} onClick={() => setCity(place)}
                            className={`${sans.className} w-full px-6 py-2.5 text-left text-xl ${city.slug === place.slug ? "bg-[#f8f3ec] text-[#7a5d28]" : ""}`}>
                            {place.city}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="flex-1 p-6"><CityLinks place={city} onSelect={close} /></div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.label} href={item.href} className="hover:text-[#d4b574]">{item.label}</Link>
            ))}
          </nav>

          <button ref={menuBtnRef} type="button" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu" aria-expanded={menuOpen} className="p-2 lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div ref={overlayRef} role="dialog" aria-modal="true" aria-label="Navigation Menu" className={`${sans.className} fixed inset-0 z-[100] overflow-y-auto bg-[#1e3246] px-6 py-4 text-white lg:hidden`}>
          <div className="flex items-center justify-between">
            {logo}
            <button type="button" onClick={close} aria-label="Close navigation menu" className="p-2"><X className="h-6 w-6" /></button>
          </div>
          <nav aria-label="Mobile Navigation" className="mt-4 divide-y divide-white/15">
            {links.map((item) => item.dropdown ? (
              <details key={item.label} className="py-3">
                <summary className="cursor-pointer text-lg">{item.label}</summary>
                <Link href={item.href} onClick={close} className="mt-3 block text-[#d4b574]">All holidays →</Link>
                {holidays.map((place) => (
                  <details key={place.slug} className="mt-2 bg-[#f8f3ec] px-4 py-3 text-[#1e3246]">
                    <summary className="cursor-pointer">{place.city}</summary>
                    <div className="mt-3"><CityLinks place={place} onSelect={close} /></div>
                  </details>
                ))}
              </details>
            ) : (
              <Link key={item.label} href={item.href} onClick={close} className="block py-3 text-lg">{item.label}</Link>
            ))}
          </nav>
          <p className="mt-6 text-sm text-[#d4b574]">{site.phone} · {site.email}</p>
        </div>
      )}
    </>
  );
}
