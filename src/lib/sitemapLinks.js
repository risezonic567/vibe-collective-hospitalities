import { destinations, allHotels, allPackages } from "@/data/travelData";

export function getSitemapGroups() {
  return [
    {
      title: "Main Pages",
      links: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Holidays", path: "/holidays" },
        { name: "Hotels", path: "/hotels" },
        { name: "Services", path: "/services" },
        { name: "Weddings", path: "/weddings" },
        { name: "Events", path: "/events" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Destinations",
      links: destinations.map((d) => ({ name: d.city, path: `/holiday-destinations/${d.slug}` })),
    },
    {
      title: "Hotels",
      links: allHotels.map((h) => ({ name: h.name, path: `/hotels/${h.slug}` })),
    },
    {
      title: "Holiday Packages",
      links: allPackages.map((p) => ({ name: p.title, path: `/packages/${p.slug}` })),
    },
  ];
}