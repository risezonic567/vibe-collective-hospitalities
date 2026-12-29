// Har blog yahan. Naya blog = ek naya object.
import { media } from "@/data/media";

export const blogs = [
  {
    id: 1,
    slug: "best-time-to-visit-goa",
    date: "2026-12-28",
    title: "Best Time to Visit Goa",
    excerpt: "When to plan your Goa holiday.",
    image: media.home.moments[0].url,
    metaTitle: "Best Time to Visit Goa",
    metaDescription: "A short guide to the best months for a Goa holiday.",
    content: (
      <>
        <p className="mb-4">November to February is the most comfortable time for a Goa holiday.</p>
        <h2 className="mb-3 mt-8 text-2xl font-semibold">Plan early</h2>
        <p className="font-serif mb-4">Hotels fill up around Christmas and New Year, so book ahead.</p>
      </>
    ),
  },
  {
    id: 2,
    slug: "best-time-to-visit-goa",
    date: "2026-12-28",
    title: "Best Time to Visit Goa",
    excerpt: "When to plan your Goa holiday.",
    image: media.home.moments[0].url,
    metaTitle: "Best Time to Visit Goa",
    metaDescription: "A short guide to the best months for a Goa holiday.",
    content: (
      <>
        <p className="mb-4">November to February is the most comfortable time for a Goa holiday.</p>
        <h2 className="mb-3 mt-8 text-2xl font-semibold">Plan early</h2>
        <p className="font-serif mb-4">Hotels fill up around Christmas and New Year, so book ahead.</p>
      </>
    ),
  },
  {
    id: 3,
    slug: "best-time-to-visit-goa",
    date: "2026-12-28",
    title: "Best Time to Visit Goa",
    excerpt: "When to plan your Goa holiday.",
    image: media.home.moments[0].url,
    metaTitle: "Best Time to Visit Goa",
    metaDescription: "A short guide to the best months for a Goa holiday.",
    content: (
      <>
        <p className="mb-4">November to February is the most comfortable time for a Goa holiday.</p>
        <h2 className="mb-3 mt-8 text-2xl font-semibold">Plan early</h2>
        <p className="font-serif mb-4">Hotels fill up around Christmas and New Year, so book ahead.</p>
      </>
    ),
  },
];

export const getBlog = (slug) => blogs.find((b) => b.slug === slug);
export const formatDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });