import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs, getBlog, formatDate } from "@/data/blogData";
import { site } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { sans } from "@/components/home/shared";

export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return {};
  return { title: blog.metaTitle, description: blog.metaDescription, alternates: { canonical: `/blog/${slug}` } };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription,
    datePublished: blog.date,
    url: `${site.url}/blog/${slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero eyebrow={formatDate(blog.date)} title={blog.title} description={blog.excerpt} image={blog.image} alt={blog.title} />
      <article className={`${sans.className} bg-[#f8f3ec] px-6 py-16 text-[#1e3246]`}>
        <div className="mx-auto max-w-3xl text-lg leading-relaxed">
          {blog.content}
          <Link href="/blog" className="mt-8 inline-block text-base text-[#7a5d28] underline">All blogs</Link>
        </div>
      </article>
    </>
  );
}