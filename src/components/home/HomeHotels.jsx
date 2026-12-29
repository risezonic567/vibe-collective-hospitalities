import { allHotels } from "@/data/travelData";
import { sans, wrap, grid, Heading, Card } from "./shared";

// Home page par dikhne wale hotels
const featured = ["Vicoh Grand", "Sparklyn View", "Onyxx Nature Resort"];
const hotels = allHotels.filter((h) => featured.includes(h.name));

export default function HomeHotels() {
  return (
    <section id="hotels" className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
      <div className={wrap}>
        <Heading label="Stay with us" title="Our hotels and resorts" />
        <div className={grid}>
          {hotels.map((h) => (
            <Card key={h.slug} title={h.name} image={h.image} href={`/hotels/${h.slug}`} action="View hotel" height="h-[220px]">{h.city}</Card>
          ))}
        </div>
      </div>
    </section>
  );
}