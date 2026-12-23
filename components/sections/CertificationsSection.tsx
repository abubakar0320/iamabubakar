"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certificates } from "@/lib/portfolio";
import { BrandIcon } from "@/components/BrandIcons";

/** Issuer brand shown as the main logo, platform brand shown beside it. */
function issuerBrands(cert: (typeof certificates)[number]): string[] {
  if (cert.badge === "GOOGLE") return ["Google", "Coursera"];
  if (cert.badge === "DOCKER") return ["Docker", "Coursera"];
  if (cert.badge === "CCNA") return ["Cisco", "Coursera"];
  if (cert.badge === "ORACLE") return ["Oracle", "Coursera"];
  if (cert.badge === "CISCO") return ["Cisco"];
  // Vanderbilt University ChatGPT certificate, delivered through Coursera.
  return ["OpenAI", "Coursera"];
}

export function CertificationsSection({ featuredOnly = false }: { featuredOnly?: boolean } = {}) {
  const featured = certificates.slice(0, 4);
  const rest = certificates.slice(4);
  return (
    <section className="relative overflow-hidden py-24 bg-[#f2f2f2] dark:bg-[#0d0d0d] border-t border-gray-200 dark:border-gray-800">
      <Image src="/section-bg/certificates" alt="" fill className="object-cover opacity-40 dark:opacity-15" sizes="100vw" />
      <div className="absolute inset-0 bg-[#f2f2f2]/70 dark:bg-[#0d0d0d]/85" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="mb-14 space-y-3">
          <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest">Verified Credentials</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase">Certifi<span className="text-[#2f9be8]">cations</span></h2>
          <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 max-w-2xl font-medium">
            12 Coursera credentials including the Google Project Management Specialization, plus Cisco Introduction to Cybersecurity. Every Coursera certificate below links to its verification page.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            {["Google", "Coursera", "Docker", "Cisco", "Oracle", "OpenAI"].map((name) => (
              <span key={name} className="inline-flex items-center gap-2.5 bg-white border border-gray-200 shadow-sm px-3.5 py-2 text-[11px] font-black uppercase tracking-widest text-gray-700">
                <BrandIcon name={name} size={22} />{name}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {(featuredOnly ? featured : certificates).map((cert, i) => (
            <motion.article key={cert.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.06 }}
              className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#0067b8] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col">
              <div className="h-1.5" style={{ backgroundColor: cert.color }} />
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    {issuerBrands(cert).map((name, brandIndex) => (
                      <span
                        key={name}
                        title={name}
                        className={`bg-white border border-gray-200 shadow-sm flex items-center justify-center ${brandIndex === 0 ? "w-14 h-14" : "w-11 h-11 self-end"}`}
                      >
                        <BrandIcon name={name} size={brandIndex === 0 ? 34 : 26} />
                      </span>
                    ))}
                    <span className="ml-1 px-2.5 py-1.5 text-[9px] font-black uppercase tracking-widest text-white" style={{ backgroundColor: cert.color }}>{cert.badge}</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500 whitespace-nowrap pt-1">{cert.date}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold leading-snug mb-1">{cert.title}</h3>
                <div className="text-[11px] font-black uppercase tracking-widest mb-4" style={{ color: cert.color }}>{cert.issuer}</div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills?.map((s) => <span key={s} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 border border-gray-200 dark:border-gray-700 text-gray-500">{s}</span>)}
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
            </motion.article>
          ))}
        </div>
        {featuredOnly && (
          <div className="mt-8 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-sm font-black uppercase tracking-widest mb-4">More verified certificates ({rest.length})</h3>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm font-medium text-[#505050] dark:text-gray-400">
              {rest.map((c) => (
                <li key={c.title} className="flex items-center gap-2 min-w-0">
                  <BadgeCheck size={15} className="text-[#0067b8] shrink-0" />
                  <span className="truncate">{c.title}</span>
                </li>
              ))}
            </ul>
            <a href="/certificates" className="mt-5 inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline">
              View all 13 certificates <ExternalLink size={13} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
