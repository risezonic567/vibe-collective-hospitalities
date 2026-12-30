import Link from "next/link";
import { getSitemapGroups } from "@/lib/sitemapLinks";

export const metadata = { title: "Sitemap" };

export default function SitemapPage() {
  const groups = getSitemapGroups();

  return (
    <>
      <section className="bg-[#1d3347] px-4 pb-28 pt-20 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#b8975a]">
          Explore Vibe Collective
        </p>
        <h1 className="mt-4 text-4xl font-light md:text-5xl">Sitemap</h1>
        <div className="mx-auto mt-6 h-px w-20 bg-[#b8975a]" />
        <p className="mx-auto mt-6 max-w-xl text-white/70">
          Every destination, stay and holiday package in one place.
        </p>
      </section>

      <section className="mx-auto -mt-14 max-w-6xl space-y-8 px-4 pb-24">
        {groups.map((g) => (
          <div
            key={g.title}
            className="rounded-2xl border border-[#b8975a]/20 bg-white p-6 shadow-xl shadow-[#1d3347]/5 md:p-10"
          >
            <div className="mb-6 flex items-center gap-4">
              <h2 className="text-2xl font-semibold text-[#14202b]">{g.title}</h2>
              <span className="h-px flex-1 bg-gradient-to-r from-[#b8975a]/50 to-transparent" />
              <span className="rounded-full bg-[#f7f3ec] px-3 py-1 text-sm font-semibold text-[#8a6d35]">
                {g.links.length}
              </span>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.links.map((l) => (
                <li key={l.path}>
                  <Link
                    href={l.path}
                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-transparent bg-[#f7f3ec] px-4 py-3 text-[#14202b] transition duration-300 hover:-translate-y-0.5 hover:border-[#b8975a] hover:bg-white hover:shadow-md"
                  >
                    <span>{l.name}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#b8975a] transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}