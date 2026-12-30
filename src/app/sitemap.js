import { site } from "@/config/site";
import { getSitemapGroups } from "@/lib/sitemapLinks";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
  return getSitemapGroups()
    .flatMap((g) => g.links)
    .map((l) => ({ url: `${base}${l.path}` }));
}