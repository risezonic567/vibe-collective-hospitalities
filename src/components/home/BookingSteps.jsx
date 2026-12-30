"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sans, serif, button } from "@/components/home/shared";

const steps = [
  { x: 130, label: "Choose a plan", note: "Pick a package or destination you like." },
  { x: 377, label: "Send request", note: "Share your dates and number of guests." },
  { x: 623, label: "We process it", note: "Our team checks availability and price." },
  { x: 870, label: "Done", note: "Your booking is done once our team confirms it." },
];
const route = "M20 80 C 70 10, 90 80, 130 80 S 280 10, 377 80 S 520 150, 623 80 S 780 10, 870 80";

export default function BookingSteps() {
  const box = useRef(null);
  const path = useRef(null);
  const plane = useRef(null);
  const frame = useRef(0);
  const [step, setStep] = useState(-1);

  const draw = (t) => {
    const length = path.current.getTotalLength();
    const at = (d) => path.current.getPointAtLength(Math.min(length, Math.max(0, d)));
    const here = at(t * length);
    const before = at(t * length - 2);
    const after = at(t * length + 2);
    const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
    plane.current.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle})`);
    setStep(steps.reduce((last, s, i) => (here.x >= s.x - 4 ? i : last), -1));
  };

  const play = () => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(1);
    let start;
    const tick = (now) => {
      start ??= now;
      const t = Math.min(1, (now - start) / 7000);
      draw(t);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        play();
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section ref={box} className={`${sans.className} bg-[#f8f3ec] px-6 py-16 text-center text-[#1e3246]`}>
      <h2 className={`${serif.className} mb-8 text-4xl`}>How booking works</h2>
      <svg viewBox="0 0 1000 140" aria-hidden="true" className="mx-auto block w-full max-w-[1140px] overflow-visible">
        <path ref={path} d={route} fill="none" stroke="#c2a15f" strokeWidth="2" strokeDasharray="6 8" />
        {steps.map((s, i) => (
          <circle key={s.label} cx={s.x} cy="80" r="16" className={`transition-colors ${i <= step ? "fill-[#c2a15f]" : "fill-[#d9cdb8]"}`} />
        ))}
        <g ref={plane} transform="translate(20 80)">
          <path d="M22 0 L3 -4 L-8 -21 L-14 -21 L-8 -4 L-18 -4 L-23 -11 L-26 -11 L-23 0 L-26 11 L-23 11 L-18 4 L-8 4 L-14 21 L-8 21 L3 4 Z" className="fill-[#c2a15f] stroke-[#1e3246]" />
        </g>
      </svg>
      <ol className="mx-auto mt-4 grid max-w-[1140px] grid-cols-2 gap-6 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.label} className={i <= step ? "" : "text-[#6b7785]"}>
            <h3 className={`${sans.className} text-2xl`}>{i + 1}. {s.label}</h3>
            <p className="mt-1 text-sm">{s.note}</p>
          </li>
        ))}
      </ol>
      <Link href="/packages" className={`${button} mt-8`}>Explore packages</Link>
    </section>
  );
}
