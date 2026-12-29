import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Image from "next/image";
import { destinations, getDestination, destinationSchema } from "@/data/travelData";
import { PageHero } from "@/components/ui/PageHero";
import { sans, serif, wrap, grid, button } from "@/components/home/shared";

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const place = getDestination(slug);
  if (!place) return {};
  return { ...place.seo, alternates: { canonical: `/holiday-destinations/${slug}` } };
}

export default async function DestinationPage({ params }) {
  const { slug } = await params;
  const place = getDestination(slug);
  if (!place) notFound();
  const info = place;

  const title = `${serif.className} mb-6 text-3xl sm:text-4xl`;
  const card = "border-t-2 border-[#c2a15f] bg-[#fffdf9] p-5";

  return (
    <>
      <JsonLd data={destinationSchema(place)} />
      <PageHero eyebrow="Destination" title={`Holidays in ${place.city}`} description={info.intro} image={place.image} alt={`${place.city} holiday`} />

      <div className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
        <section className={wrap}>
          <dl className={grid}>
            {[["Best time", info.bestTime], ["Ideal stay", info.idealStay], ["Our stays", place.hotels.length]].map(([label, value]) => (
              <div key={label} className={card}>
                <dt className="text-xs uppercase tracking-[2px] text-[#7a5d28]">{label}</dt>
                <dd className={`${sans.className} mt-2 text-2xl`}>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-[#ece3d6]">
          <div className={wrap}>
            <h2 className={title}>{place.city} packages</h2>
            <div className={grid}>
              {(place.packages.length ? place.packages : [{ title: `Custom ${place.city} trip` }]).map(({ title: name, slug: packSlug }) => (
                <div key={name} className={card}>
                  <h3 className={`${sans.className} text-2xl`}>{name}</h3>
                  <p className="my-3 text-sm">Price on request</p>
                  <Link href={packSlug ? `/packages/${packSlug}` : "/contact"} className={button}>{packSlug ? "View details" : "Enquire now"}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={wrap}>
          <h2 className={title}>Where to stay in {place.city}</h2>
          <div className={grid}>
            {place.hotels.map((hotel) => (
              <Link key={hotel.slug} href={`/hotels/${hotel.slug}`} className="block bg-[#fffdf9]">
                <div className="relative h-56">
                  <Image src={hotel.image} alt={hotel.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className={`${sans.className} text-2xl`}>{hotel.name}</h3>
                  <span className="text-sm text-[#7a5d28]">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${wrap} grid gap-10 md:grid-cols-2`}>
          {[["Things to do", info.things], ["How to reach", info.reach]].map(([heading, list]) => (
            <div key={heading}>
              <h2 className={title}>{heading}</h2>
              <ul className="list-disc space-y-2 pl-5">{list.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="bg-[#1e3246] text-center text-white">
          <div className={wrap}>
            <h2 className={title}>Explore other destinations</h2>
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              {destinations.filter((h) => h.slug !== slug).map((h) => (
                <Link key={h.slug} href={`/holiday-destinations/${h.slug}`} className="border border-white/50 px-6 py-3">{h.city}</Link>
              ))}
            </div>
            <Link href="/contact" className={button}>Plan my {place.city} trip →</Link>
          </div>
        </section>
      </div>
    </>
  );
}
