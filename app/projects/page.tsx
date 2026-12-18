"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Search, Globe, Code2, FileCode } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { projects, contact } from "@/lib/portfolio";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = useMemo(() => projects.filter((p) =>
    (filter === "All" || p.category === filter) &&
    (p.title + p.description + p.tech.join(" ")).toLowerCase().includes(search.toLowerCase())
  ), [filter, search]);

  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] py-20 md:py-28 px-4 md:px-12 xl:px-20">
        <Image src="/section-bg/services" alt="" fill className="object-cover opacity-35" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto">
          <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-4">Portfolio</div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6">Project <span className="bg-gradient-to-r from-[#e10098] to-[#00d4ff] bg-clip-text text-transparent">Showcase</span></h1>
          <p className="text-sm md:text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl">
            Live, real-world work — the Jamia AI platform with roll number slips search, EstateHub MERN, ScopeFlow AI, DigitalBanao and academic portfolios.
          </p>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">
            <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="GitHub" size={18}/></span> github.com/abubakar0320
          </a>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] py-8 px-4 md:px-12 xl:px-20 text-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: FileCode, value: `${projects.length}`, label: "Featured Projects" },
            { icon: Globe, value: `${projects.filter((p) => p.live).length}`, label: "Live Deployments" },
            { icon: Code2, value: "20", label: "Public GitHub Repos" },
            { icon: () => <BrandIcon name="GitHub" size={28} />, value: "454", label: "Contributions / Year" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-4"><s.icon size={28} className="opacity-80" /><div><div className="text-2xl md:text-3xl font-black">{s.value}</div><div className="text-[10px] font-bold uppercase tracking-widest text-pink-100">{s.label}</div></div></div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 text-xs font-black uppercase tracking-widest border transition-colors ${filter === cat ? "bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white border-transparent" : "border-gray-200 dark:border-gray-700 text-gray-500 hover:border-[#00d4ff]"}`}>{cat}</button>
              ))}
            </div>
            <div className="relative max-w-xs w-full">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects or tech..." className="w-full pl-9 pr-4 py-2.5 text-sm bg-[#f2f2f2] dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-[#00d4ff]" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.article key={p.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.07 }}
                className="group bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#e10098] transition-colors overflow-hidden flex flex-col">
                <Link href={`/projects/${p.id}`} className="relative block aspect-video overflow-hidden" aria-label={`View ${p.title} details`}>
                  <Image src={p.image} alt={p.title} fill className="object-contain bg-[#f7f9fc] group-hover:scale-[1.02] transition-transform duration-500" sizes="(max-width:1024px) 100vw, 33vw" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white text-[10px] font-black uppercase tracking-widest">{p.category}</span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#107c10] text-white text-[10px] font-black uppercase tracking-widest">Live</span>
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-lg font-bold leading-snug mb-2 group-hover:text-[#e10098] transition-colors"><Link href={`/projects/${p.id}`}>{p.title}</Link></h2>
                  <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed mb-5 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">{p.tech.map((t) => <span key={t} className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2 py-1.5 border border-gray-200 dark:border-gray-700 bg-white text-gray-600"><BrandIcon name={t} size={14}/>{t}</span>)}</div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <Link href={`/projects/${p.id}`} className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#e10098] hover:underline">Details</Link>
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#00a8cc] hover:text-[#e10098]"><ExternalLink size={13} /> Live Site</a>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-[#00d4ff]"><BrandIcon name="GitHub" size={15} /> Code</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          {filtered.length === 0 && <div className="text-center py-20 border-2 border-dashed border-gray-200 dark:border-gray-800 text-xs font-black uppercase tracking-widest text-gray-400">No projects found</div>}
        </div>
      </section>

      <section className="py-20 px-4 md:px-12 xl:px-20 bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Have a Project in Mind?</h2>
        <p className="text-sm md:text-base text-pink-100 max-w-xl mx-auto font-medium mb-8">Let's build a website, mobile app or AI assistant your users will actually love.</p>
        <Link href="/contact" className="inline-block bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest px-8 py-3.5">Start a Conversation</Link>
      </section>
    </div>
  );
}
