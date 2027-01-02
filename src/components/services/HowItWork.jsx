"use client";

import { useEffect, useRef } from "react";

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
  const flightRef = useRef(null);

  const play = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    if (!still && !mobile) flightRef.current?.beginElement();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-6 py-16 text-center">
      <h2 className="font-serif text-4xl">How booking works</h2>

      <svg viewBox="0 0 1200 180" className="mt-8 hidden w-full lg:block" aria-hidden="true">
        <path id="booking-route" d={route} fill="none" stroke="#c2a05f" strokeWidth="3" strokeDasharray="9 11" />
        {steps.map(([title], i) => (
          <circle
            key={title}
            cx={150 + i * 300}
            cy="90"
            r="24"
            className="fill-[#c2a05f]"
          />
        ))}
        <g transform="scale(1.5)">
          <animateMotion ref={flightRef} dur="6s" fill="freeze" rotate="auto">
            <mpath href="#booking-route" />
          </animateMotion>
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
            className="px-4"
          >
            <h3 className="text-2xl">{i + 1}. {title}</h3>
            <p className="mt-2 text-gray-700">{text}</p>
          </li>
        ))}
      </ol>

      <button onClick={play} className="mt-10 hidden bg-[#c2a05f] px-8 py-4 font-semibold transition hover:-translate-y-1 hover:shadow-lg lg:inline-block">
        Play again
      </button>
    </section>
  );
}
