import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

export function MicrosoftHero({ data }: any) {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#eef3f8] pb-14 pt-10 dark:bg-[#0d1117] md:min-h-[640px] md:pb-20 md:pt-14">
      {/* Background photo, kept subtle so the text stays readable */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/section-bg/hero"
          alt=""
          fill
          priority
          className="object-cover opacity-60 dark:opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f8fc] via-[#f4f8fc]/85 to-[#f4f8fc]/25 dark:from-[#0d1117] dark:via-[#0d1117]/85 dark:to-[#0d1117]/30" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-12 px-4 sm:px-6 md:flex-row lg:px-10">
        {/* Intro card */}
        <div className="w-full max-w-xl rounded-2xl bg-white p-7 shadow-[0_18px_50px_rgba(11,42,74,0.12)] dark:bg-[#161b22] sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e7f6ee] px-3 py-1.5 text-xs font-semibold text-[#0e753d] dark:bg-white/10 dark:text-[#4ade80]">
            <span className="h-2 w-2 rounded-full bg-[#2fbf71]" aria-hidden="true" />
            Available for new projects
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0067b8]">
            {data?.tagline || "Full Stack · React Native · AI"}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white md:text-[2.6rem] md:leading-[1.15]">
            {data?.title || "Building Web, Mobile & AI Products"}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 md:text-base">
            {data?.heroDescription ||
              "Professional Full-Stack Developer specializing in modern web, mobile and AI solutions."}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0067b8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#005da6]"
            >
              View My Work <ArrowRight size={16} />
            </Link>
            <a
              href="/resume"
              download="Abu-Bakar-Siddique-Resume.pdf"
              aria-label="Download CV of Abu Bakar Siddique (PDF)"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/20 dark:bg-transparent dark:text-white"
            >
              <Download size={16} /> Download CV
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white py-2.5 pl-3 pr-6 text-sm font-semibold text-slate-800 transition-colors hover:border-[#128c4a] hover:text-[#0e753d] dark:border-white/20 dark:bg-transparent dark:text-white"
              aria-label={`Chat on WhatsApp ${contact.phoneDisplay}`}
            >
              <BrandIcon name="WhatsApp" size={20} />
              WhatsApp
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6 dark:border-white/10">
            {[
              { value: "7", label: "Live projects" },
              { value: "13", label: "Certificates" },
              { value: "3", label: "Languages in AI bot" },
            ].map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
                <dd className="mt-0.5 text-xs font-medium leading-snug text-slate-500 dark:text-slate-400">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Profile photo */}
        <div className="shrink-0">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-[#0067b8]/10" aria-hidden="true" />
            <div className="relative h-44 w-44 overflow-hidden sm:h-56 sm:w-56 md:h-72 md:w-72 rounded-full bg-white shadow-[0_24px_60px_rgba(11,42,74,0.22)] ring-4 ring-white dark:ring-[#161b22] lg:h-80 lg:w-80">
              <Image
                src="/profile-photo"
                alt="Abu Bakar Siddique"
                fill
                className="object-cover object-[center_30%]"
                priority
                sizes="320px"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg dark:bg-[#161b22] dark:text-white">
              Abu Bakar Siddique
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
