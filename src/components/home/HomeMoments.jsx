import Image from "next/image";
import { media } from "@/data/media";
import { sans, wrap, grid, Heading } from "./shared";

const moments = media.home.moments.filter((moment, index, all) =>
  all.findIndex((candidate) => candidate.url === moment.url) === index
);

export default function HomeMoments() {
  return (
    <section className={`${sans.className} bg-[#f8f3ec] text-[#1e3246]`}>
      <div className={wrap}>
        <Heading label="Featured moments" title="Weddings and events" />
        <div className={grid}>
          {moments.map((m) => (
            <div key={m.url} className="relative h-[200px]">
              <Image src={m.url} alt={m.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
