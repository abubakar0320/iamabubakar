"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MicrosoftHero } from "@/components/sections/MicrosoftHero";
import { MicrosoftQuickLinks } from "@/components/sections/MicrosoftQuickLinks";
import { MicrosoftCardGrid } from "@/components/sections/MicrosoftCardGrid";
import { TechStack } from "@/components/sections/TechStack";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { Timeline } from "@/components/sections/Timeline";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BrandIcon } from "@/components/BrandIcons";
import { projects, article, contact } from "@/lib/portfolio";
import { ArrowRight, Bot, FileSearch, Megaphone } from "lucide-react";

const highlights = [
  { icon: Bot, title: "AI Chatbot in Urdu", text: "Jamia Assistant answers in Urdu, Roman Urdu and English — fees, admissions, location and exam guidance." },
  { icon: FileSearch, title: "Roll Number Slips Search", text: "141 students across 14 classes can search by Urdu name or roll number on a certificate-style page." },
  { icon: Megaphone, title: "Announcement Popups", text: "Instant, device-responsive announcement slider for slips, exams, mobile restrictions and free stay." },
];

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <MicrosoftHero data={{
        tagline: "Full Stack · React Native · AI",
        title: "Abu Bakar Siddique — Building Web, Mobile & AI Products",
        heroDescription: "BSIT student and Full Stack Developer. I built jamiashererabbani.com with an Urdu AI chatbot, roll number slips search and announcement system, plus EstateHub, ScopeFlow AI, DigitalBanao and academic portfolios.",
      }} />
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20"><MicrosoftQuickLinks /></div>

      {/* Latest live work first: the Jamia platform */}
      <section className="relative overflow-hidden mt-8 md:mt-14 py-10 md:py-14">
        <Image src="/section-bg/jamia" alt="" fill className="object-cover opacity-45 dark:opacity-20" sizes="100vw" />
        <div className="absolute inset-0 bg-white/55 dark:bg-[#111]/75" />
        <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-[#1a1a1a] shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
          <div className="relative aspect-video lg:aspect-auto lg:min-h-[460px] bg-[#f7f9fc]">
            <Image src="/project-cover/jamia" alt="Jamia Sher-e-Rabbani official website and AI assistant" fill className="object-contain" sizes="(max-width:1024px) 100vw, 50vw" priority />
            <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#107c10] text-white text-[10px] font-black uppercase tracking-widest">Live Now</span>
          </div>
          <div className="p-7 md:p-12">
            <div className="text-xs font-black uppercase text-[#e10098] tracking-widest mb-3">Latest Work · December 2026</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase leading-tight mb-4">
              Jamia Platform <span className="text-[#00d4ff]">Highlights</span>
            </h2>
            <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 font-medium leading-relaxed mb-8">
              The live Jamia Sher-e-Rabbani website helps real students every day — from finding roll number records
              to asking fee and exam questions in their own language.
            </p>
            <div className="grid grid-cols-3 gap-3 mb-8 text-center">
              {[["141", "Students"], ["14", "Classes"], ["3", "Languages"]].map(([value, label]) => (
                <div key={label} className="bg-[#f7f9fc] dark:bg-[#111] border border-gray-200 dark:border-gray-800 py-4 px-2">
                  <div className="text-2xl md:text-3xl font-black text-[#0078d4]">{value}</div>
                  <div className="text-[9px] font-black uppercase tracking-widest text-gray-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://jamiashererabbani.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">
                Visit Live Website <ArrowRight size={15} />
              </a>
              <Link href="/projects/jamia" className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#00d4ff]">
                Project Details
              </Link>
              <a href="https://jamiashererabbani.com/roll-number-slips" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#00d4ff]">
                Roll Number Slips
              </a>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-5">
          {highlights.map((h) => (
            <div key={h.title} className="border border-gray-200 dark:border-gray-800 hover:border-[#00d4ff] hover:-translate-y-0.5 transition-all p-7 bg-white dark:bg-[#1a1a1a]">
              <h.icon className="text-[#e10098] mb-5" size={30} />
              <h3 className="text-lg font-bold mb-2">{h.title}</h3>
              <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{h.text}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <ServicesSection />
      <TechStack skills={[]} />
      <div className="relative overflow-hidden">
        <Image src="/section-bg/projects" alt="" fill className="object-cover opacity-35 dark:opacity-15" sizes="100vw" />
        <div className="absolute inset-0 bg-white/65 dark:bg-[#111]/80" />
        <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20 pb-4">
        <div className="mt-16 md:mt-24">
          <MicrosoftCardGrid title="Featured Projects" items={featured.map((p) => ({
            title: p.title,
            description: p.description.slice(0, 130) + "…",
            image: p.image,
            link: `/projects/${p.id}`,
            cta: "View details",
          }))} />
        </div>

        <section className="mt-20 border border-gray-200 dark:border-gray-800 bg-[#f7f7f7] dark:bg-[#1a1a1a] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
          <span className="bg-white border border-gray-200 shadow-sm w-16 h-16 flex items-center justify-center shrink-0">
            <BrandIcon name="LinkedIn" size={36} />
          </span>
          <div>
            <div className="text-xs font-black uppercase text-[#0077B5] tracking-widest mb-2">LinkedIn Newsletter · Building Web &amp; Mobile Apps</div>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-3">{article.title}</h2>
            <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 font-medium leading-relaxed mb-6">{article.description}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0077B5] hover:underline">
              <BrandIcon name="LinkedIn" size={16} /> Read the article <ArrowRight size={15} />
            </a>
            <Link href="/blog" className="ml-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline">
              All blog articles <ArrowRight size={15} />
            </Link>
          </div>
        </section>
        </div>
      </div>
      <TestimonialsSection />
      <Timeline />
      <CertificationsSection />
      <LanguagesSection />
      <section className="relative overflow-hidden py-20 px-4 md:px-12 xl:px-20 bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-center text-white">
        <Image src="/section-bg/contact" alt="" fill className="object-cover opacity-25" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#e10098]/75 via-[#5c2d91]/75 to-[#00d4ff]/75" />
        <div className="relative">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Have a Project in Mind?</h2>
        <p className="text-sm md:text-base text-pink-100 max-w-xl mx-auto font-medium mb-8">Websites, mobile apps, dashboards and AI assistants — built professionally and delivered live.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest px-8 py-3.5">Contact Me</Link>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/50 font-black text-xs uppercase tracking-widest pl-2.5 pr-8 py-2.5">
            <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="WhatsApp" size={18} /></span>
            WhatsApp {contact.phoneDisplay}
          </a>
        </div>
        </div>
      </section>
    </div>
  );
}
