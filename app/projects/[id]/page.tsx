import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact, projectDetails, projects } from "@/lib/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    alternates: { canonical: `/projects/${project.id}` },
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  const detail = projectDetails[project.id];
  const others = projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] py-16 md:py-24 px-4 md:px-12 xl:px-20">
        <Image src="/section-bg/projects" alt="" fill className="object-cover opacity-35" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto">
          <Link href="/projects" className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#00d4ff] hover:underline mb-8">
            <ArrowLeft size={14} /> All Projects
          </Link>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="px-3 py-1.5 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white text-[10px] font-black uppercase tracking-widest">{project.category}</span>
                <span className="px-3 py-1.5 bg-[#107c10] text-white text-[10px] font-black uppercase tracking-widest">Live</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight mb-5">{project.title}</h1>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-9">
                {project.tech.map((tech) => (
                  <span key={tech} className="inline-flex items-center gap-2 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-widest text-gray-700 shadow-sm">
                    <BrandIcon name={tech} size={18} />{tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">
                  Visit Live Site <ExternalLink size={14} />
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/30 text-white font-black text-xs uppercase tracking-widest pl-2.5 pr-7 py-2.5 hover:border-[#00d4ff]">
                  <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="GitHub" size={18} /></span>
                  View Code
                </a>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden border border-white/15 shadow-2xl bg-[#f7f9fc]">
              <Image src={project.image} alt={project.title} fill className="object-contain" sizes="(max-width:1024px) 100vw, 50vw" priority />
            </div>
          </div>
        </div>
      </section>

      {detail && (
        <section className="py-16 md:py-24 px-4 md:px-12 xl:px-20">
          <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-6">
            <article className="border border-gray-200 dark:border-gray-800 bg-[#f7f9fc] dark:bg-[#1a1a1a] p-7 md:p-10">
              <div className="text-xs font-black uppercase tracking-widest text-[#e10098] mb-3">The Problem</div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">What Needed Solving</h2>
              <p className="text-sm md:text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium">{detail.problem}</p>
            </article>
            <article className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] p-7 md:p-10">
              <div className="text-xs font-black uppercase tracking-widest text-[#0078d4] mb-3">The Solution</div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">What I Built</h2>
              <p className="text-sm md:text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium">{detail.solution}</p>
            </article>
            <article className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] p-7 md:p-10">
              <div className="text-xs font-black uppercase tracking-widest text-[#107c10] mb-3">Highlights</div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">Key Features</h2>
              <ul className="space-y-4">
                {detail.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm md:text-base font-semibold leading-relaxed">
                    <CheckCircle2 size={20} className="text-[#107c10] shrink-0 mt-0.5" />{highlight}
                  </li>
                ))}
              </ul>
            </article>
            <article className="bg-gradient-to-br from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-white p-7 md:p-10">
              <div className="text-xs font-black uppercase tracking-widest text-pink-100 mb-3">Outcome</div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">Live Result</h2>
              <p className="text-sm md:text-base text-pink-50 leading-relaxed font-medium mb-8">{detail.outcome}</p>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest pl-2.5 pr-7 py-2.5">
                <BrandIcon name="WhatsApp" size={20} /> Build Something Like This
              </a>
            </article>
          </div>
        </section>
      )}

      <section className="pb-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight uppercase mb-8">More <span className="text-[#00d4ff]">Projects</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((item) => (
              <article key={item.id} className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] overflow-hidden hover:border-[#e10098] transition-colors">
                <Link href={`/projects/${item.id}`} className="block relative aspect-video overflow-hidden bg-[#f7f9fc]">
                  <Image src={item.image} alt={item.title} fill className="object-contain group-hover:scale-[1.02] transition-transform duration-500" sizes="(max-width:1024px) 100vw, 33vw" />
                </Link>
                <div className="p-6">
                  <h3 className="text-lg font-bold leading-snug mb-4">{item.title}</h3>
                  <Link href={`/projects/${item.id}`} className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#00a8cc] hover:text-[#e10098]">
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
