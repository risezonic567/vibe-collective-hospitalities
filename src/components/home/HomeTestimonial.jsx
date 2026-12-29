import { serif, sans, wrap } from "./shared";

export default function HomeTestimonial() {
  return (
    <section className={`${sans.className} bg-[#ece3d6] text-center text-[#1e3246]`}>
      <div className={wrap}>
        <p className="text-xs uppercase tracking-[3px] text-[#7a5d28]">Patron words</p>
        <blockquote className={`${sans.className} mx-auto my-5 max-w-[760px] text-[28px] font-medium`}>
          “Vibe Collective turned what seemed impossible into pure poetry.”
        </blockquote>
        <p>Rhea &amp; Aryaman Singhania</p>
      </div>
    </section>
  );
}
