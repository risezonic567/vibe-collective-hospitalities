"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { site } from "@/config/site";
import { holidays } from "@/data/travelData";
import { sans, serif, button } from "@/components/home/shared";

const DELAY = 20000;
const KEY = "enquiry-popup-shown";
const field = "h-11 w-full border border-[#cfc3ad] bg-white px-3 text-sm";

export default function EnquiryPopup() {
  const ref = useRef(null);
  const pathname = usePathname();
  const isContact = pathname === "/contact";

  useEffect(() => {
    if (isContact) return undefined;
    try {
      if (sessionStorage.getItem(KEY)) return undefined;
    } catch {}

    const timer = setTimeout(() => {
      ref.current?.showModal();
      try { sessionStorage.setItem(KEY, "1"); } catch {}
    }, DELAY);
    return () => clearTimeout(timer);
  }, [isContact]);

  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const text = `Holiday enquiry\nName: ${data.name}\nPhone: ${data.phone}\nDestination: ${data.destination}\nTravel date: ${data.date || "Not decided"}`;
    window.open(`https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    ref.current.close();
  };

  return (
    <dialog ref={ref} aria-labelledby="enquiry-title" className={`${sans.className} m-auto w-[92vw] max-w-md bg-[#f8f3ec] p-0 text-[#1e3246] backdrop:bg-black/60`}>
      <div className="relative bg-[#1e3246] px-6 py-5 text-white">
        <h2 id="enquiry-title" className={`${serif.className} text-3xl`}>Plan your holiday</h2>
        <p className="font-serif mt-1 text-sm">Share a few details and we will help you.</p>
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="absolute right-3 top-3 p-2">
          <X className="h-5 w-5" />
        </button>
      </div>
      <form onSubmit={submit} className="space-y-3 p-6 text-sm">
        <label className="block">Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">Phone
          <input name="phone" type="tel" required pattern="[0-9+ ]{10,15}" autoComplete="tel" className={field} />
        </label>
        <label className="block">Destination
          <select name="destination" className={field}>
            {holidays.map((h) => <option key={h.slug}>{h.city}</option>)}
          </select>
        </label>
        <label className="block">Travel date
          <input name="date" type="date" className={field} />
        </label>
        <button type="submit" className={`${button} w-full`}>Send on WhatsApp</button>
      </form>
    </dialog>
  );
}