import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../data/servicesData";

const find = (slug) => services.find((s) => s.slug === slug);

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = find(slug);
  return service
    ? { title: `${service.title} | Vibe Collective Hospitality`, description: service.short }
    : {};
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = find(slug);
  if (!service) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-[#14211f]">
      <Link href="/services" className="text-[#0f4c43] underline">All services</Link>
      <img src={service.image} alt={service.title} className="mt-6 h-96 w-full rounded-3xl object-cover" />
      <h1 className="mt-8 text-4xl font-semibold">{service.title}</h1>
      <p className="mt-3 text-lg text-gray-600">{service.short}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {service.points.map((p) => (
          <li key={p} className="rounded-xl border border-gray-200 p-5 font-medium">{p}</li>
        ))}
      </ul>
    </main>
  );
}
