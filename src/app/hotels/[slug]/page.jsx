import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { allHotels, getHotel, hotelSchema } from "@/data/travelData";
import { PageHero } from "@/components/ui/PageHero";
import { sans, serif, wrap, button } from "@/components/home/shared";

export function generateStaticParams() {
  return allHotels.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hotel = getHotel(slug);
  return hotel ? { ...hotel.seo, alternates: { canonical: `/hotels/${slug}` } } : {};
}

export default async function HotelPage({ params }) {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) notFound();

  const title = `${serif.className} mb-4 text-3xl`;
  const lists = [["Features", hotel.features]];

  return (
    <>
      <JsonLd data={hotelSchema(hotel)} />
      <PageHero eyebrow={hotel.city} title={hotel.name} description={hotel.description || `Stay in ${hotel.city}`} image={hotel.image} alt={hotel.name} />

      <div className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_300px]`}>
          <div className="space-y-10">
            {lists.map(([heading, items]) => items?.length > 0 && (
              <section key={heading}>
                <h2 className={title}>{heading}</h2>
                <ul className="list-disc space-y-2 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            ))}
            <Link href={`/holiday-destinations/${hotel.citySlug}`} className="inline-block text-[#7a5d28] underline">More about {hotel.city} and its hotels</Link>
          </div>

          <aside className="bg-[#fffdf9] p-6 text-center">
            <p className={`${sans.className} mb-4 text-2xl`}>{hotel.price || "Price on request"}</p>
            <Link href="/contact" className={button}>Enquire now</Link>
            {/* <Link href="/contact" className={`${button} py-5`}>Enquire now</Link> */}
          </aside>
          
        </div>
      </div>
    </>
  );
}
