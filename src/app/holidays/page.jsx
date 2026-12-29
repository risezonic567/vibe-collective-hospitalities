import { pageSeo } from "@/data/travelData";
import { site } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { media } from "@/data/media";
import { PageHero } from "@/components/ui/PageHero";
import HolidayFilter from "@/components/holidays/HolidayFilter";

export const metadata = { ...pageSeo.holidays, alternates: { canonical: "/holidays" } };

export default function HolidayPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: pageSeo.holidays.title, description: pageSeo.holidays.description, url: `${site.url}/holidays` }} />
      <PageHero
        eyebrow="Holiday packages"
        title="Find your next holiday"
        description="Pick a destination and see its packages and stays."
        image={media.journey.hero}
        alt="Historic estate grounds"
      />
      <HolidayFilter />
    </>
  );
}