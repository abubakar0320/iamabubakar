import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { blogPosts } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Blog & Articles",
  description:
    "Articles by Abu Bakar Siddique on AI chatbots in Urdu, Next.js, MERN development and building products for real users.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog & Articles | Abu Bakar Siddique",
    description:
      "Articles on AI chatbots in Urdu, Next.js, MERN development and building products for real users.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <div className="min-h-screen bg-white font-sans text-[#242424] dark:bg-[#111] dark:text-white">
      <section className="relative overflow-hidden bg-[#0d0d0d] px-4 py-20 md:px-12 md:py-28 xl:px-20">
        <Image src="/section-bg/projects" alt="" fill className="object-cover opacity-35" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative mx-auto max-w-[1600px]">
          <div className="mb-4 text-xs font-black uppercase tracking-widest text-[#00d4ff]">Writing · AI · Web · Mobile</div>
          <h1 className="mb-5 text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Blog &amp; <span className="bg-gradient-to-r from-[#e10098] to-[#00d4ff] bg-clip-text text-transparent">Articles</span>
          </h1>
          <p className="max-w-2xl text-sm font-medium leading-relaxed text-gray-300 md:text-lg">
            Practical writing from real shipped work — Urdu AI assistants, Next.js products and
            lessons from building for real students and clients.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 py-14 md:px-12 md:py-20 xl:px-20">
        {/* Featured: LinkedIn newsletter article */}
        <article className="grid overflow-hidden border border-gray-200 bg-white shadow-[0_16px_48px_rgba(0,0,0,0.08)] dark:border-gray-800 dark:bg-[#1a1a1a] lg:grid-cols-2">
          <div className="relative aspect-video bg-[#f7f9fc] lg:aspect-auto lg:min-h-[380px]">
            <Image src={featured.cover} alt={featured.title} fill className="object-contain" sizes="(max-width:1024px) 100vw, 50vw" priority />
            <span className="absolute left-4 top-4 bg-[#0077B5] px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
              LinkedIn Newsletter
            </span>
          </div>
          <div className="p-7 md:p-12">
            <div className="mb-3 flex items-center gap-3 text-xs font-black uppercase tracking-widest text-[#0077B5]">
              <BrandIcon name="LinkedIn" size={18} /> {featured.source}
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-snug md:text-4xl">{featured.title}</h2>
            <p className="mb-6 text-sm font-medium leading-relaxed text-[#505050] dark:text-gray-400 md:text-base">
              {featured.description}
            </p>
            <div className="mb-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
              <span>{featured.dateLabel}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {featured.readMinutes} min read</span>
              <span>{featured.category}</span>
            </div>
            <a
              href={featured.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0077B5] px-7 py-3.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-[#005e8f]"
            >
              <BrandIcon name="LinkedIn" size={16} /> Read on LinkedIn <ExternalLink size={14} />
            </a>
          </div>
        </article>

        {/* Internal articles */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden border border-gray-200 bg-white transition-all hover:-translate-y-0.5 hover:border-[#00d4ff] hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)] dark:border-gray-800 dark:bg-[#1a1a1a]"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-video overflow-hidden bg-[#f7f9fc]">
                <Image src={post.cover} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="(max-width:768px) 100vw, 50vw" />
                <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#0067b8]">
                  {post.category}
                </span>
              </Link>
              <div className="flex flex-grow flex-col p-7">
                <div className="mb-3 flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-500">
                  <span>{post.dateLabel}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock size={13} /> {post.readMinutes} min read</span>
                </div>
                <h2 className="mb-3 text-xl font-bold leading-snug md:text-2xl">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#0067b8]">{post.title}</Link>
                </h2>
                <p className="mb-6 flex-grow text-sm font-medium leading-relaxed text-[#505050] dark:text-gray-400">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline"
                >
                  Read article <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
