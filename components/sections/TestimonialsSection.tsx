"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Bot, GraduationCap, ShieldCheck } from "lucide-react";

/**
 * Proof of work — deliberately NOT invented testimonials.
 * Every card states a verifiable fact about live, shipped work and
 * links to the live evidence so a client can check it in one click.
 */
const proof = [
  {
    icon: Bot,
    title: "Live platform used by real students",
    text: "The Jamia Sher-e-Rabbani website runs every day with an Urdu AI assistant, roll number slips search for 141 students across 14 classes, announcement popups and an admin dashboard.",
    source: "Jamia Sher-e-Rabbani, Mananwala",
    role: "IT & System Administrator since Jan 2025 · associated since Jan 2022",
    href: "https://jamiashererabbani.com",
    linkLabel: "Open live website",
  },
  {
    icon: GraduationCap,
    title: "Academic portfolios delivered live",
    text: "Professional portfolio websites for university academics, presenting biography, education, teaching and Ph.D. research with a clean, dignified design on every screen size.",
    source: "Dr. Farooq Ali · Amina Mumtaz",
    role: "Next.js academic portfolios, live on Vercel",
    href: "https://drfarooqali.vercel.app",
    linkLabel: "Open live portfolio",
  },
  {
    icon: BadgeCheck,
    title: "13 verified certificates",
    text: "Google Project Management Specialization and 11 more Coursera credentials in AI, Docker, networking and Java, plus Cisco Introduction to Cybersecurity — each with its official verification link.",
    source: "Google · Coursera · Cisco · Oracle · Docker",
    role: "Issuer logos and verify links on the certificates page",
    href: "/certificates",
    linkLabel: "Verify certificates",
  },
  {
    icon: ShieldCheck,
    title: "Writing in public on LinkedIn",
    text: "The Building Web & Mobile Apps newsletter documents real shipped work, including how the Jamia AI assistant answers roll number, fee and exam questions in Urdu.",
    source: "LinkedIn Newsletter",
    role: "AI That Helps Real Students — Dec 2026",
    href: "https://www.linkedin.com/pulse/ai-helps-real-students-roll-number-slips-fees-answers-siddique-tgslf/",
    linkLabel: "Read the article",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden border-t border-gray-100 bg-white py-20 dark:border-gray-800 dark:bg-[#121212] md:py-24">
      <Image src="/section-bg/about" alt="" fill className="object-cover opacity-25 dark:opacity-10" sizes="100vw" />
      <div className="absolute inset-0 bg-white/70 dark:bg-[#121212]/85" />
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-12 xl:px-20">
        <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div className="space-y-4">
            <div className="text-xs font-black uppercase tracking-widest text-[#0067b8]">Proof of Work</div>
            <h2 className="text-3xl font-semibold uppercase tracking-tight text-[#242424] dark:text-white md:text-5xl">
              Trusted Work, <span className="text-[#2f9be8]">Live Proof</span>
            </h2>
            <p className="max-w-2xl text-sm font-medium text-[#505050] dark:text-gray-400 md:text-lg">
              No invented reviews. Every card below is live work you can open and check yourself
              in one click.
            </p>
          </div>
          <div className="mb-4 hidden h-[2px] flex-grow bg-gray-200 dark:bg-gray-800 md:mx-12 md:block" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col gap-4 border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(11,42,74,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#0067b8] dark:border-gray-800 dark:bg-[#1a1a1a]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf3fb] text-[#0067b8] dark:bg-white/10">
                <item.icon size={24} />
              </span>
              <h3 className="text-base font-bold leading-snug text-[#242424] dark:text-white">{item.title}</h3>
              <p className="flex-grow text-sm font-medium leading-relaxed text-[#505050] dark:text-gray-300">
                {item.text}
              </p>
              <div className="border-t border-gray-100 pt-4 dark:border-gray-700">
                <div className="text-sm font-bold text-[#242424] dark:text-white">{item.source}</div>
                <div className="mt-0.5 text-xs font-medium text-[#505050] dark:text-gray-400">{item.role}</div>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline"
                >
                  {item.linkLabel} <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
