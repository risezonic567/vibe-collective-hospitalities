"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import { VINE_CENTER_ROUTES } from "@/config/vine";

function Cloud({ className = "" }) {
    return (
        <svg className={`absolute h-3 w-5 fill-[#081016] opacity-20 ${className}`} viewBox="0 0 20 12" aria-hidden="true">
            <path d="M4.1 10.2a3.5 3.5 0 0 1-.3-7 4.9 4.9 0 0 1 9.5-.1 3.6 3.6 0 1 1 2.2 7.1H4.1Z" />
        </svg>
    );
}

export function BalloonScroll() {
    const pathname = usePathname();
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const targetY = useTransform(scrollYProgress, (progress) =>
        reduceMotion ? "48vh" : `${74 - progress * 54}vh`
    );
    const targetOpacity = useTransform(scrollYProgress, [0, 0.12, 1], [0.55, 0.82, 0.82]);
    const y = useSpring(targetY, { stiffness: 72, damping: 24, mass: 0.7 });
    const opacity = useSpring(targetOpacity, { stiffness: 72, damping: 24, mass: 0.7 });

    if (VINE_CENTER_ROUTES.includes(pathname)) return null;

    return (
        <div
            className="pointer-events-none fixed inset-y-0 right-[calc(50vw_-_642px)] z-30 hidden w-12 overflow-visible lg:block"
            aria-hidden="true"
        >
            <div className="absolute bottom-[20vh] left-1/2 top-[16vh] border-l border-dotted border-[#1d3347]/20" />
            <Cloud className="left-0 top-[24vh]" />
            <Cloud className="right-0 top-[47vh]" />
            <Cloud className="left-3 top-[68vh]" />
            <motion.div
                className="absolute left-1/2 top-0 -translate-x-1/2"
                style={{ y: reduceMotion ? targetY : y, opacity: reduceMotion ? 0.7 : opacity }}
            >
                <svg className="h-14 w-10 origin-center animate-balloon-sway motion-reduce:animate-none" viewBox="0 0 40 56" fill="none">
                    <path d="M20 2.5C10.2 2.5 4 10 4 20.8c0 10.2 8.2 18.2 13.1 23.4h5.8C27.8 39 36 31 36 20.8 36 10 29.8 2.5 20 2.5Z" fill="#b8975a" />
                    <path d="M4.7 17.2h30.6M6.5 27.2h27" stroke="#1d3347" strokeWidth="1.35" />
                    <path d="m16.6 43.5 1.3 6m5.5-6-1.3 6" stroke="#1d3347" strokeWidth="1" />
                    <path d="M17.1 49.5h5.8v4h-5.8z" fill="#1d3347" />
                </svg>
            </motion.div>
        </div>
    );
}
