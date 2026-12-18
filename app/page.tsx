"use client";
import React from "react";
import Link from "next/link";
import { MicrosoftHero } from "@/components/sections/MicrosoftHero";
import { MicrosoftQuickLinks } from "@/components/sections/MicrosoftQuickLinks";
import { MicrosoftCardGrid } from "@/components/sections/MicrosoftCardGrid";
import { TechStack } from "@/components/sections/TechStack";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { Timeline } from "@/components/sections/Timeline";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";
import { projects, article, contact } from "@/lib/portfolio";
import { ArrowRight, Bot, FileSearch, Megaphone, Newspaper } from "lucide-react";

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
      <ServicesSection />
      <TechStack skills={[]} />
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="mt-16 md:mt-24">
          <MicrosoftCardGrid title="Featured Projects" items={featured.map((p) => ({
            title: p.title,
            description: p.description.slice(0, 130) + "…",
            image: p.image,
            link: "/projects",
            cta: "View details",
          }))} />
        </div>

        <section className="mt-20 md:mt-28">
          <div className="text-xs font-black uppercase text-[#e10098] tracking-widest mb-3">Latest Work · December 2026</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase mb-4">Jamia Platform <span className="text-[#00d4ff]">Highlights</span></h2>
          <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 max-w-3xl font-medium mb-10">
            The live Jamia Sher-e-Rabbani website now helps real students every day — from finding roll number records to asking fee and exam questions in their own language.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {highlights.map((h) => (
              <div key={h.title} className="border border-gray-200 dark:border-gray-800 hover:border-[#00d4ff] transition-colors p-7 bg-white dark:bg-[#1a1a1a]">
                <h.icon className="text-[#e10098] mb-5" size={30} />
                <h3 className="text-lg font-bold mb-2">{h.title}</h3>
                <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{h.text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="https://jamiashererabbani.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">Visit Live Website <ArrowRight size={15} /></a>
            <a href="https://jamiashererabbani.com/roll-number-slips" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#00d4ff]">Roll Number Slips</a>
          </div>
        </section>

        <section className="mt-20 border border-gray-200 dark:border-gray-800 bg-[#f7f7f7] dark:bg-[#1a1a1a] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
          <Newspaper className="text-[#0077B5] shrink-0" size={42} />
          <div>
            <div className="text-xs font-black uppercase text-[#0077B5] tracking-widest mb-2">LinkedIn Newsletter · Building Web &amp; Mobile Apps</div>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-3">{article.title}</h2>
            <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 font-medium leading-relaxed mb-6">{article.description}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0077B5] hover:underline">Read the article <ArrowRight size={15} /></a>
          </div>
        </section>
      </div>
      <Timeline />
      <CertificationsSection />
      <LanguagesSection />
      <section className="py-20 px-4 md:px-12 xl:px-20 bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Have a Project in Mind?</h2>
        <p className="text-sm md:text-base text-pink-100 max-w-xl mx-auto font-medium mb-8">Websites, mobile apps, dashboards and AI assistants — built professionally and delivered live.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest px-8 py-3.5">Contact Me</Link>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="border border-white/50 font-black text-xs uppercase tracking-widest px-8 py-3.5">WhatsApp {contact.phoneDisplay}</a>
        </div>
      </section>
    </div>
  );
}
