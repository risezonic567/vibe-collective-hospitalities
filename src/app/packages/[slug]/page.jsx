import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { allPackages, getPackage, packageSchema } from "@/data/travelData";
import { PageHero } from "@/components/ui/PageHero";
import { sans, serif, wrap, button } from "@/components/home/shared";

export function generateStaticParams() {
  return allPackages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pack = getPackage(slug);
  return pack ? { ...pack.seo, alternates: { canonical: `/packages/${slug}` } } : {};
}

export default async function PackagePage({ params }) {
  const { slug } = await params;
  const pack = getPackage(slug);
  if (!pack) notFound();

  const title = `${serif.className} mb-4 text-3xl`;
  const lists = [["Features", pack.features], ["Itinerary", pack.itinerary], ["Included", pack.inclusions], ["Not included", pack.exclusions]];

  return (
    <>
      <JsonLd data={packageSchema(pack)} />
      <PageHero eyebrow={pack.city} title={pack.title} description={`${pack.nights} Nights / ${pack.nights + 1} Days`} image={pack.image} alt={pack.title} />

      <div className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_300px]`}>
          <div className="space-y-10">
            {lists.map(([heading, items]) => items?.length > 0 && (
              <section key={heading}>
                <h2 className={title}>{heading}</h2>
                <ul className="list-disc space-y-2 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            ))}
            <Link href={`/holiday-destinations/${pack.citySlug}`} className="inline-block text-[#7a5d28] underline">More about {pack.city} and its hotels</Link>
          </div>

          <aside className="bg-[#fffdf9] p-6 text-center">
            <p className={`${sans.className} mb-4 text-2xl`}>{pack.price || "Price on request"}</p>
            <Link href="/contact" className={button}>Enquire now</Link>
          </aside>
        </div>
      </div>
    </>
  );
}
