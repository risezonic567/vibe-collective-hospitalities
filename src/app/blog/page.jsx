import Image from "next/image";
import Link from "next/link";
import { blogs, formatDate } from "@/data/blogData";
import { PageHero } from "@/components/ui/PageHero";
import { sans, serif, wrap, grid } from "@/components/home/shared";

export const metadata = {
  title: "Blog",
  description: "Travel guides and ideas from Vibe Collective Hospitality.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const sorted = [...blogs].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow="Journal" title="Our blog" description="Travel guides and ideas." image={sorted[0].image} alt="Blog" />
      <section className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
        <div className={`${wrap} ${grid}`}>
          {sorted.map((b) => (
            <Link key={b.id} href={`/blog/${b.slug}`} className="block bg-[#fffdf9]">
              <div className="relative h-56">
                <Image src={b.image} alt={b.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#7a5d28]">{formatDate(b.date)}</p>
                <h2 className={`${sans.className} my-2 text-2xl`}>{b.title}</h2>
                <p className="font-sans text-sm">{b.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
