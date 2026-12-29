import { media } from "@/data/media";
import { sans, wrap, grid, Heading, Card } from "./shared";

const realms = [
  { title: "Weddings", text: "Destination weddings and celebrations.", href: "/weddings", image: media.home.entryWeddings },
  { title: "Events", text: "Corporate meets and private dinners.", href: "/events", image: media.home.entryEvents },
  { title: "Hotels", text: "Our stays across India.", href: "/hotels", image: media.home.entryJourney },
  { title: "Holidays", text: "Curated holiday packages.", href: "/holidays", image: media.home.moments[2].url },
];

export default function HomeRealms() {
  return (
    <section className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
      <div className={wrap}>
        <Heading label="Explore our realms" title="What would you like to plan?" />
        <div className={grid}>
          {realms.map(({ text, ...r }) => (
            <Card key={r.title} {...r} action="Explore" height="h-[260px]">{text}</Card>
          ))}
        </div>
      </div>
    </section>
  );
}
