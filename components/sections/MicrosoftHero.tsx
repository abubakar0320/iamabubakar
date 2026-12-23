import type { SectionRecord } from "@/lib/types";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

export function MicrosoftHero({ data }: { data?: SectionRecord }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#eef3f8] px-3 pb-6 pt-3 dark:bg-[#0d1117] sm:px-6 sm:pb-10 sm:pt-6 md:pb-14 md:pt-10 lg:px-10">
      {/* Soft section backdrop, kept light so the post-style hero stays the focus */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/section-bg/hero"
          alt=""
          fill
          priority
          className="object-cover opacity-35 dark:opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#f4f8fc]/70 dark:bg-[#0d1117]/75" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/*
          Transparent photo hero: the photo sits in the background on the
          right at reduced opacity so it takes no layout space, and the
          text sits clearly on top of it with a soft white gradient.
          The photo stays visible, the text stays readable.
        */}
        <div className="relative overflow-hidden rounded-[20px] bg-white shadow-[0_24px_70px_rgba(11,42,74,0.16)] ring-1 ring-slate-900/5 dark:bg-[#161b22] dark:ring-white/10 sm:rounded-[28px]">
          {/* Transparent background photo, right side */}
          <div className="absolute inset-y-0 right-0 w-[54%] sm:w-[58%] lg:w-[52%]" aria-hidden="true">
            <Image
              src="/profile-photo"
              alt=""
              fill
              priority
              className="object-cover object-[center_18%] opacity-90 sm:opacity-75"
              sizes="(max-width:640px) 54vw, (max-width:1024px) 58vw, 760px"
            />
          </div>
          {/* Soft gradient so text on top stays clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/0 dark:from-[#161b22] dark:via-[#161b22]/90 dark:to-[#161b22]/0" aria-hidden="true" />

          {/* Text on top of the transparent photo */}
          <div className="relative z-10 flex min-w-0 flex-col justify-center p-4 sm:p-10 lg:p-14 xl:p-16">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e7f6ee] px-2.5 py-1 text-[10px] font-semibold text-[#0e753d] dark:bg-white/10 dark:text-[#4ade80] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#2fbf71]" aria-hidden="true" />
              Available for new projects
            </span>

            <p className="mt-4 max-w-[62%] text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] text-[#0067b8] sm:mt-6 sm:max-w-[62%] sm:text-xs sm:tracking-[0.16em]">
              {data?.tagline || "Full Stack · React Native · AI"}
            </p>
            <h1 className="mt-2 max-w-[62%] text-[26px] font-semibold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:mt-3 sm:max-w-2xl sm:text-5xl sm:leading-[1.08] xl:text-6xl">
              {data?.title || "Building Web, Mobile & AI Products"}
            </h1>
            <p className="mt-3 max-w-[62%] text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:max-w-xl sm:text-[15px] md:text-base">
              {data?.heroDescription ||
                "Professional Full-Stack Developer specializing in modern web, mobile and AI solutions."}
            </p>

            <div className="mt-5 grid max-w-[62%] grid-cols-1 gap-2 sm:max-w-none sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0067b8] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#005da6] sm:px-6 sm:py-3 sm:text-sm"
              >
                View My Work <ArrowRight size={16} />
              </Link>
              <a
                href="/resume"
                download="Abu-Bakar-Siddique-Resume.pdf"
                aria-label="Download CV of Abu Bakar Siddique (PDF)"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/20 dark:bg-transparent dark:text-white sm:px-6 sm:py-3 sm:text-sm"
              >
                <Download size={16} /> Download CV
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#128c4a] hover:text-[#0e753d] dark:border-white/20 dark:bg-transparent dark:text-white sm:gap-2.5 sm:py-2.5 sm:pl-3 sm:pr-6 sm:text-sm"
                aria-label={`Chat on WhatsApp ${contact.phoneDisplay}`}
              >
                <BrandIcon name="WhatsApp" size={20} />
                WhatsApp
              </a>
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-white/80 p-3 backdrop-blur-sm dark:bg-[#161b22]/80 sm:mt-9 sm:gap-4 sm:p-4">
              {[
                { value: "7", label: "Live projects" },
                { value: "13", label: "Certificates" },
                { value: "3", label: "Languages in AI bot" },
              ].map((s) => (
                <div key={s.label} className="min-w-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="shrink-0 text-lg font-bold leading-none text-slate-900 dark:text-white sm:text-2xl">{s.value}</dd>
                  <dd className="mt-0.5 min-w-0 break-words text-[10px] font-medium leading-snug text-slate-500 dark:text-slate-400 sm:mt-0.5 sm:text-xs">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

        </div>
      </div>
    </section>
  );
}
