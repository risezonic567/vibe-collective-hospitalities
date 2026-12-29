import Link from "next/link";
import { serif, sans, wrap, button } from "./shared";

export default function HomeCta() {
  return (
    <section className={`${sans.className} bg-[#1e3246] text-center text-white`}>
      <div className={wrap}>
        <h2 className={`${serif.className} text-4xl sm:text-[42px]`}>Let’s plan your next holiday.</h2>
        <p className="font-serif mb-3.5 mt-2">Tell us where and when. We will take care of the rest.</p>
        <Link href="/contact" className={button}>Get a free quote →</Link>
      </div>
    </section>
  );
}
