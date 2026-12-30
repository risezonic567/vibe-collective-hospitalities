import Image from "next/image";
import Link from "next/link";

export const serif = { className: "font-sans font-semibold" };
export const sans = { className: "font-sans" };
export const wrap = "mx-auto max-w-[1188px] px-6 py-20";
export const grid = "grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5";
export const button = "inline-block bg-[#c2a15f] px-[26px] py-3.5 text-sm font-medium text-[#1e3246]";

export function Heading({ label, title }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-xs uppercase tracking-[3px] text-[#7a5d28]">{label}</p>
      <h2 className={`${serif.className} mt-3 text-3xl sm:text-[42px]`}>{title}</h2>
    </div>
  );
}

export function Card({ image, title, href, action, height, children }) {
  return (
    <article className="bg-[#fffdf9]">
      <div className={`relative ${height}`}>
        <Image src={image} alt={title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="p-[18px]">
        <h3 className={`${sans.className} text-2xl`}>{title}</h3>
        <div className="mb-3.5 mt-2 leading-normal">{children}</div>
        <Link href={href} className="text-[#7a5d28] hover:text-[#1e3246]">{action} →</Link>
      </div>
    </article>
  );
}
