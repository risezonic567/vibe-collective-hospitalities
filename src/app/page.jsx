import { site } from "@/config/site";
import HomeHero from "@/components/home/HomeHero";
import HomeRealms from "@/components/home/HomeRealms";
import HomePackages from "@/components/home/HomePackages";
import HomeHotels from "@/components/home/HomeHotels";
import HomeStats from "@/components/home/HomeStats";
import HomeMoments from "@/components/home/HomeMoments";
import HomeTestimonial from "@/components/home/HomeTestimonial";
import HomeCta from "@/components/home/HomeCta";
import Faq from "@/components/ui/Faq";
import { getFaq } from "@/data/faqData";
import BookingSteps from "@/components/home/BookingSteps";

export const metadata = {
  title: "Where Every Moment Becomes a Memory",
  description: "Luxury wedding curation, landmark private events, and bespoke hospitality retreats across royal palaces and global destinations.",
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Organization", "EventPlanner"],
    name: site.name,
    url: site.url,
    logo: `${site.url}/opengraph-image`,
    description: site.tagline,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address[0],
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      postalCode: "110045",
      addressCountry: "IN",
    },
    sameAs: [
      site.socials.instagram,
      site.socials.facebook,
      site.socials.youtube,
      site.socials.linkedin,
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomeHero />
      <BookingSteps />
      <HomeRealms />
      <HomePackages />
      <HomeHotels />
      <HomeStats />
      <HomeMoments />
      <HomeTestimonial />
      <Faq {...getFaq("home")} />
      <HomeCta />
    </>
  );
}
