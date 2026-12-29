"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  ["Choose a plan", "Pick a package or destination you like."],
  ["Send request", "Share your dates and number of guests."],
  ["We process it", "Our team checks availability and price."],
  ["Done", "Your booking is done once our team confirms it."],
];

const route =
  "M0 90 C50 20 90 40 150 90 C250 40 350 40 450 90 C550 170 650 170 750 90 C850 0 950 0 1050 90";

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const frame = useRef(0);
  const [plane, setPlane] = useState({ x: 0, y: 90, angle: -45 });

  const play = () => {
    cancelAnimationFrame(frame.current);
    const path = pathRef.current;
    const length = path.getTotalLength();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start;

    const move = (time) => {
      start ??= time;
      const progress = still ? 1 : Math.min((time - start) / 6000, 1);
      const at = progress * length;
      const point = path.getPointAtLength(at);
      const a = path.getPointAtLength(Math.max(at - 2, 0));
      const b = path.getPointAtLength(Math.min(at + 2, length));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      setPlane({ x: point.x, y: point.y, angle });
      if (progress < 1) frame.current = requestAnimationFrame(move);
    };

    frame.current = requestAnimationFrame(move);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const reached = (i) => plane.x >= 150 + i * 300 - 2;

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-6 py-16 text-center">
      <h2 className="font-serif text-4xl">How booking works</h2>

      <svg viewBox="0 0 1200 180" className="mt-8 hidden w-full lg:block" aria-hidden="true">
        <path ref={pathRef} d={route} fill="none" stroke="#c2a05f" strokeWidth="3" strokeDasharray="9 11" />
        {steps.map(([title], i) => (
          <circle
            key={title}
            cx={150 + i * 300}
            cy="90"
            r="24"
            className={`transition-colors duration-500 ${reached(i) ? "fill-[#c2a05f]" : "fill-[#dbceb8]"}`}
          />
        ))}
        <g transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle}) scale(1.5)`}>
          <path
            d="M22 0 L4 -4 L-6 -20 L-11 -20 L-6 -4 L-16 -3 L-20 -9 L-23 -9 L-21 0 L-23 9 L-20 9 L-16 3 L-6 4 L-11 20 L-6 20 L4 4 Z"
            fill="#c2a05f"
            stroke="#1e3246"
            strokeWidth="1"
          />
        </g>
      </svg>

      <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4 lg:gap-0">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            className={`px-4 transition-all duration-500 ${reached(i) ? "" : "lg:translate-y-2 lg:opacity-50"}`}
          >
            <h3 className="text-2xl">{i + 1}. {title}</h3>
            <p className="mt-2 text-gray-600">{text}</p>
          </li>
        ))}
      </ol>

      <button onClick={play} className="mt-10 hidden bg-[#c2a05f] px-8 py-4 font-semibold transition hover:-translate-y-1 hover:shadow-lg lg:inline-block">
        Play again
      </button>
    </section>
  );
}