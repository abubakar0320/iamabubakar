import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { blogPosts, contact } from "@/lib/portfolio";
import { BrandIcon } from "@/components/BrandIcons";

export function generateStaticParams() {
  return blogPosts.filter((p) => !p.externalUrl).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | Abu Bakar Siddique`,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Abu Bakar Siddique"],
      images: [{ url: post.cover, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  if (post.externalUrl) redirect(post.externalUrl);

  const others = blogPosts.filter((p) => p.slug !== post.slug && !p.externalUrl);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Abu Bakar Siddique",
      url: "https://iamabubakar.site/about",
    },
    publisher: { "@type": "Person", name: "Abu Bakar Siddique" },
    mainEntityOfPage: `https://iamabubakar.site/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#242424] dark:bg-[#111] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden bg-[#0d0d0d] px-4 pb-14 pt-12 md:px-12 md:pb-20 md:pt-16 xl:px-20">
        <Image src={post.cover} alt="" fill className="object-cover opacity-30" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative mx-auto max-w-3xl">
          <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2f9be8] hover:underline">
            <ArrowLeft size={15} /> All articles
          </Link>
          <div className="mb-4 text-xs font-black uppercase tracking-widest text-[#2f9be8]">{post.category}</div>
          <h1 className="mb-6 text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
            <span>Abu Bakar Siddique</span>
            <span>{post.dateLabel}</span>
            <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {post.readMinutes} min read</span>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <p className="mb-10 border-l-4 border-[#0067b8] bg-[#f7f9fc] p-6 text-base font-medium leading-relaxed text-[#242424] dark:bg-[#1a1a1a] dark:text-gray-200 md:text-lg">
          {post.description}
        </p>
        {post.body?.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="mb-4 text-2xl font-bold leading-snug md:text-3xl">{section.heading}</h2>
            {section.paragraphs?.map((paragraph, i) => (
              <p key={i} className="mb-4 text-base font-medium leading-[1.85] text-[#3d3d3d] dark:text-gray-300">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-14 flex flex-col items-start gap-5 border border-gray-200 bg-[#f7f9fc] p-7 dark:border-gray-800 dark:bg-[#1a1a1a] md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="mb-1 text-lg font-bold">Want something like this built?</h2>
            <p className="text-sm font-medium text-[#505050] dark:text-gray-400">
              Websites from $99, mobile apps from $199, AI chatbots from $79.
            </p>
          </div>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#128c4a] py-2.5 pl-3 pr-6 text-sm font-semibold text-white transition-colors hover:bg-[#0e753d]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
              <BrandIcon name="WhatsApp" size={16} />
            </span>
            WhatsApp {contact.phoneDisplay}
          </a>
        </div>

        {others.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-6 text-xl font-bold uppercase tracking-tight">More articles</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="group border border-gray-200 p-6 transition-colors hover:border-[#0067b8] dark:border-gray-800"
                >
                  <div className="mb-2 text-[11px] font-black uppercase tracking-widest text-[#0067b8]">{other.category}</div>
                  <h3 className="mb-3 font-bold leading-snug group-hover:text-[#0067b8]">{other.title}</h3>
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0067b8]">
                    Read article <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
