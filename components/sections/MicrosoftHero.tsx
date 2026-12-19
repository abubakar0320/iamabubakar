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
          text panel on one side, the full photo beside it at every width,
          including mobile. The photo uses object-contain in its frame, so
          the complete photo and face are visible with no crop.
        */}
        <div className="grid grid-cols-[minmax(0,44%)_minmax(0,56%)] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_70px_rgba(11,42,74,0.16)] ring-1 ring-slate-900/5 dark:bg-[#161b22] dark:ring-white/10 sm:grid-cols-[minmax(0,1fr)_minmax(220px,42%)] sm:rounded-[28px] lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)]">
          {/* Text side */}
          <div className="order-1 flex min-w-0 flex-col justify-center p-4 sm:p-10 lg:p-14 xl:p-16">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e7f6ee] px-2.5 py-1 text-[10px] font-semibold text-[#0e753d] dark:bg-white/10 dark:text-[#4ade80] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#2fbf71]" aria-hidden="true" />
              Available for new projects
            </span>

            <p className="mt-4 text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] text-[#0067b8] sm:mt-6 sm:text-xs sm:tracking-[0.16em]">
              {data?.tagline || "Full Stack · React Native · AI"}
            </p>
            <h1 className="mt-2 max-w-2xl text-[21px] font-semibold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:mt-3 sm:text-5xl sm:leading-[1.08] xl:text-6xl">
              {data?.title || "Building Web, Mobile & AI Products"}
            </h1>
            <p className="mt-3 max-w-xl text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-[15px] md:text-base">
              {data?.heroDescription ||
                "Professional Full-Stack Developer specializing in modern web, mobile and AI solutions."}
            </p>

            <div className="mt-5 flex flex-col items-stretch gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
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

            <dl className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-4 dark:border-white/10 sm:mt-9 sm:grid sm:grid-cols-3 sm:gap-4 sm:pt-6">
              {[
                { value: "7", label: "Live projects" },
                { value: "13", label: "Certificates" },
                { value: "3", label: "Languages in AI bot" },
              ].map((s) => (
                <div key={s.label} className="flex min-w-0 items-baseline gap-2 sm:block">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="shrink-0 text-lg font-bold leading-none text-slate-900 dark:text-white sm:text-2xl">{s.value}</dd>
                  <dd className="min-w-0 break-words text-[10px] font-medium leading-snug text-slate-500 dark:text-slate-400 sm:mt-0.5 sm:text-xs">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Photo beside the text at every width: a small proper-ratio
              frame on mobile, full-height panel on desktop. object-contain
              keeps the complete photo and face visible, no crop. */}
          <div className="order-2 flex min-w-0 flex-col items-stretch justify-center p-3 sm:p-5 lg:p-6">
            <div className="relative aspect-[4/5] w-full shrink-0 sm:aspect-square overflow-hidden rounded-2xl bg-[#f7e8ef] ring-1 ring-slate-900/5 dark:ring-white/10">
              {/* Blurred extension fills any spare frame area */}
              <Image
                src="/profile-photo"
                alt=""
                fill
                aria-hidden="true"
                className="scale-110 object-cover opacity-45 blur-2xl"
                sizes="(max-width:640px) 40vw, (max-width:1024px) 45vw, 50vw"
              />
              <Image
                src="/profile-photo"
                alt="Abu Bakar Siddique"
                fill
                priority
                className="object-contain object-center"
                sizes="(max-width:640px) 40vw, (max-width:1024px) 45vw, 720px"
              />
            </div>
            {/* Name badge sits below the photo, never over the face */}
            <div className="mt-2.5 rounded-xl bg-slate-50 px-2.5 py-2 text-center ring-1 ring-slate-900/5 dark:bg-white/5 dark:ring-white/10 sm:mt-4 sm:rounded-2xl sm:px-4 sm:py-3">
              <p className="text-[10px] font-bold leading-tight text-slate-900 dark:text-white sm:text-sm">
                Abu Bakar Siddique
              </p>
              <p className="mt-0.5 text-[9px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                Full Stack Developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
