"use client";
import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certificates } from "@/lib/portfolio";

export function CertificationsSection() {
  return (
    <section className="py-24 bg-[#f2f2f2] dark:bg-[#0d0d0d] border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="mb-14 space-y-3">
          <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest">Verified Credentials</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase">Certifi<span className="text-[#00d4ff]">cations</span></h2>
          <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 max-w-2xl font-medium">
            12 Coursera credentials including the Google Project Management Specialization, plus Cisco Introduction to Cybersecurity. Every Coursera certificate below links to its verification page.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {certificates.map((cert, i) => (
            <motion.div key={cert.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.06 }}
              className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#00d4ff] transition-colors overflow-hidden flex flex-col">
              <div className="h-1.5" style={{ backgroundColor: cert.color }} />
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white" style={{ backgroundColor: cert.color }}>{cert.badge}</span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">{cert.date}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold leading-snug mb-1">{cert.title}</h3>
                <div className="text-[11px] font-black uppercase tracking-widest mb-4" style={{ color: cert.color }}>{cert.issuer}</div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills.map((s) => <span key={s} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 border border-gray-200 dark:border-gray-700 text-gray-500">{s}</span>)}
                </div>
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest" style={{ color: cert.color }}>
                    <BadgeCheck size={15} /> Verified
                  </span>
                  {cert.verifyUrl && (
                    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[11px] font-black uppercase tracking-widest hover:underline" style={{ color: cert.color }}>
                      Verify <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
