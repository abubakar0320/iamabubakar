import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

export function MicrosoftHero({ data }: any) {
  return (
    <section className="relative w-full overflow-hidden bg-[#eef3f8] px-4 pb-10 pt-6 dark:bg-[#0d1117] sm:px-6 md:pb-14 md:pt-10 lg:px-10">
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
          Post-style hero, like the approved project covers:
          text panel on one side, the full photo on the other.
          The photo is square and uses object-contain inside a square-ish
          frame, so the complete photo is visible with no circular crop.
        */}
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_24px_70px_rgba(11,42,74,0.16)] ring-1 ring-slate-900/5 dark:bg-[#161b22] dark:ring-white/10 lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)]">
          {/* Text side */}
          <div className="order-2 flex flex-col justify-center p-7 sm:p-10 lg:order-1 lg:p-14 xl:p-16">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e7f6ee] px-3 py-1.5 text-xs font-semibold text-[#0e753d] dark:bg-white/10 dark:text-[#4ade80]">
              <span className="h-2 w-2 rounded-full bg-[#2fbf71]" aria-hidden="true" />
              Available for new projects
            </span>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#0067b8]">
              {data?.tagline || "Full Stack · React Native · AI"}
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-6xl">
              {data?.title || "Building Web, Mobile & AI Products"}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 md:text-base">
              {data?.heroDescription ||
                "Professional Full-Stack Developer specializing in modern web, mobile and AI solutions."}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6 dark:border-white/10">
              {[
                { value: "7", label: "Live projects" },
                { value: "13", label: "Certificates" },
                { value: "3", label: "Languages in AI bot" },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
                  <dd className="mt-0.5 text-xs font-medium leading-snug text-slate-500 dark:text-slate-400">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Full-photo side: rectangular frame, complete photo, no crop */}
          <div className="relative order-1 aspect-square w-full overflow-hidden bg-[#f7e8ef] lg:order-2 lg:aspect-auto lg:min-h-[640px]">
            {/* Blurred extension of the same photo fills any spare frame area */}
            <Image
              src="/profile-photo"
              alt=""
              fill
              aria-hidden="true"
              className="scale-110 object-cover opacity-45 blur-2xl"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <Image
              src="/profile-photo"
              alt="Abu Bakar Siddique"
              fill
              priority
              className="object-contain object-center"
              sizes="(max-width:1024px) 100vw, 720px"
            />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-white/92 px-4 py-3 shadow-lg backdrop-blur dark:bg-[#161b22]/92 sm:bottom-6 sm:left-6">
              <p className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
                Abu Bakar Siddique
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Full Stack Developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
