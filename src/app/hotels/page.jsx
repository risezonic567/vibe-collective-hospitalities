import { pageSeo, allHotels } from "@/data/travelData";
import { site } from "@/config/site";
import { media } from "@/data/media";
import { PageHero } from "@/components/ui/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import HotelList from "@/components/hotels/HotelList";

export const metadata = { ...pageSeo.hotels, alternates: { canonical: "/hotels" } };

export default function HotelsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: pageSeo.hotels.title,
    itemListElement: allHotels.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${site.url}/hotels/${h.slug}` })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <PageHero eyebrow="Our stays" title="Hotels and resorts" description="Choose a city and find your stay." image={media.journey.hero} alt="Hotel stays" />
      <HotelList />
    </>
  );
}