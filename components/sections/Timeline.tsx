"use client";

import type { EntityRecord } from "@/lib/types";
import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { experience } from "@/lib/portfolio";

const items = [
  ...experience?.map((e) => ({
    year: e.period, title: e.role, org: e.company, description: e.description, tech: e.tech, icon: Briefcase, badge: "Experience",
  })),
  {
    year: "Fall 2023 – Spring 2027",
    title: "BS Information Technology",
    org: "Baba Guru Nanak University, Nankana Sahib",
    description: "7th semester student, CGPA 3.46 / 4.00 after the 6th semester. Focus on full-stack development, AI systems, cybersecurity and software engineering. President, BGNU Drugs Society.",
    tech: [] as string[], icon: GraduationCap, badge: "Education",
  },
];

export function Timeline(__props?: EntityRecord) {
  return (
    <section className="py-24 bg-[#f2f2f2] dark:bg-[#0d0d0d] border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        <div className="mb-14 space-y-3">
          <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest">Background</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase">Education &amp; <span className="text-[#2f9be8]">Experience</span></h2>
        </div>
        <div className="space-y-5">
          {items.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#0067b8] transition-colors p-6 md:p-8 flex gap-5">
              <div className="hidden sm:flex w-11 h-11 rounded-full border-2 border-[#0067b8] items-center justify-center shrink-0"><item.icon size={18} className="text-[#2f9be8]" /></div>
              <div>
                <div className="flex flex-wrap gap-3 items-center mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-[#0067b8]/10 text-[#00a8cc]">{item.badge}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{item.year}</span>
                </div>
                <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                <div className="text-xs font-black uppercase tracking-wider text-[#00a8cc] mb-3">{item.org}</div>
                <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{item.description}</p>
                {item.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tech.map((t) => (
                      <span key={t} className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest px-2 py-1.5 border border-gray-200 dark:border-gray-700 bg-white text-gray-600">
                        <BrandIcon name={t} size={14} />{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
