"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, BookOpen, Check, ChevronRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { Timeline } from "@/components/sections/Timeline";
import { article, contact } from "@/lib/portfolio";

const facts = [
  { icon: MapPin, label: "Location", value: contact.location, href: "" },
  { icon: Phone, label: "Phone / WhatsApp", value: contact.phoneDisplay, href: `tel:${contact.phone}` },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Globe, label: "Website", value: "iamabubakar.site", href: "https://iamabubakar.site" },
  { icon: BookOpen, label: "University", value: "Baba Guru Nanak University", href: "" },
  { icon: Award, label: "CGPA", value: "3.46 / 4.00", href: "" },
];

const skills = [
  "React & Next.js", "React Native", "TypeScript", "Node.js & Express",
  "MongoDB & PostgreSQL", "REST APIs", "AI Chatbots", "Tailwind CSS",
  "Git & GitHub", "Vercel Deployment", "Technical SEO", "Word / Excel / PowerPoint",
];

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] py-20 md:py-28 px-4 md:px-12 xl:px-20">
        <Image src="/hero-bg.jpg" alt="About" fill className="object-cover opacity-25" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-4">About Me</div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-4">Abu Bakar <span className="text-[#00d4ff]">Siddique</span></h1>
            <div className="text-sm md:text-base text-[#00d4ff] font-black uppercase tracking-widest mb-6">Full Stack Developer · React Native · AI</div>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8 max-w-xl">
              BSIT student at Baba Guru Nanak University (7th semester, graduating September 2027) and Full Stack Developer.
              IT and System Administrator at Jamia Sher-e-Rabbani, where I built the live institutional platform with an Urdu AI chatbot,
              roll number slips search and announcement system. Freelance developer since May 2024.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">Let's Work Together <ChevronRight size={15} /></Link>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/30 text-white font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#00d4ff]">LinkedIn</a>
            </div>
          </motion.div>
          <div className="relative w-full max-w-md mx-auto aspect-square overflow-hidden border border-white/10 bg-[#111]">
            <Image src="/Abubakar Siddiue.jpg" alt="Abu Bakar Siddique" fill className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] py-6 px-4 md:px-12 xl:px-20 text-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-6 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-2 min-w-0">
              <f.icon size={16} className="opacity-80 shrink-0" />
              <div className="min-w-0">
                <div className="text-[9px] font-bold uppercase tracking-widest text-blue-200">{f.label}</div>
                {f.href ? <a href={f.href} className="text-[11px] font-black truncate block hover:underline">{f.value}</a> : <div className="text-[11px] font-black truncate">{f.value}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-14">
          <div>
            <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-3">Professional Overview</div>
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-6">Who I <span className="text-[#00d4ff]">Am</span></h2>
            <p className="text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium mb-6">
              I build complete digital products — institutional websites, real estate platforms, academic portfolios, service brands and AI assistants.
              My strongest live proof is jamiashererabbani.com: admissions, fees, news, announcement popups, a certificate-style roll number slips page for
              141 students, and a chatbot that understands Urdu, Roman Urdu and English, including misspellings and follow-up questions.
            </p>
            <p className="text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium mb-8">
              I also write about practical AI in my LinkedIn newsletter <strong>Building Web &amp; Mobile Apps</strong>, including
              “{article.title}”.
            </p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-widest text-[#0077B5] hover:underline">Read my LinkedIn article</a>
          </div>
          <div>
            <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-3">Technical Stack</div>
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-6">Core <span className="text-[#00d4ff]">Skills</span></h2>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((s) => (
                <div key={s} className="flex items-center gap-2.5 text-sm font-bold border border-gray-200 dark:border-gray-800 px-4 py-3">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-r from-[#e10098] to-[#00d4ff] flex items-center justify-center shrink-0"><Check size={12} className="text-white" /></span>{s}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                ["GitHub", contact.github], ["LinkedIn", contact.linkedin],
                ["Instagram", contact.instagram], ["Threads", contact.threads],
              ].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-[11px] font-black uppercase tracking-widest border border-gray-300 dark:border-gray-700 px-4 py-2.5 hover:border-[#00d4ff]">{label}</a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Timeline />
      <CertificationsSection />
      <section className="py-20 px-4 text-center bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-white">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Let's Work Together</h2>
        <p className="text-sm md:text-base text-pink-100 max-w-xl mx-auto font-medium mb-8">Available for freelance projects and remote full-stack roles worldwide.</p>
        <Link href="/contact" className="inline-block bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest px-8 py-3.5">Contact Me</Link>
      </section>
    </div>
  );
}
