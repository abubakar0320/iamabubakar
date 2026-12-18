import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { BrandIcon } from "@/components/BrandIcons";
import { certificates, contact } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Certificates",
  alternates: { canonical: "/certificates" },
  description:
    "13 verified certificates: Google Project Management Specialization and 11 more Coursera credentials, plus Cisco Introduction to Cybersecurity.",
};

export default function CertificatesPage() {
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] py-20 md:py-28 px-4 md:px-12 xl:px-20">
        <Image src="/section-bg/certificates" alt="" fill className="object-cover opacity-35" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto">
          <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-4">Verified Credentials</div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-5">
            My <span className="bg-gradient-to-r from-[#e10098] to-[#00d4ff] bg-clip-text text-transparent">Certificates</span>
          </h1>
          <p className="text-sm md:text-lg text-gray-300 leading-relaxed mb-9 max-w-2xl">
            {certificates.length} certificates in project management, AI, Docker, networking, Java and cybersecurity.
            Every Coursera credential links to its official verification page.
          </p>
          <div className="flex flex-wrap gap-3">
            {["Google", "Coursera", "Docker", "Cisco", "Oracle", "OpenAI"].map((name) => (
              <span key={name} className="inline-flex items-center gap-2.5 bg-white px-3.5 py-2 text-[11px] font-black uppercase tracking-widest text-gray-800 shadow-sm">
                <BrandIcon name={name} size={24} />{name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] py-7 px-4 md:px-12 xl:px-20 text-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            [`${certificates.length}`, "Certificates"],
            ["12", "Coursera Credentials"],
            ["1", "Google Specialization"],
            ["6", "Issuing Brands"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-3xl md:text-4xl font-black leading-none">{value}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-pink-100 mt-1.5">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <CertificationsSection />

      <section className="py-20 px-4 md:px-12 xl:px-20 bg-gradient-to-r from-[#e10098] via-[#5c2d91] to-[#00d4ff] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Skills Backed by Live Work</h2>
        <p className="text-sm md:text-base text-pink-100 max-w-xl mx-auto font-medium mb-8">
          Certificates are only half the proof. See the live Jamia AI platform, EstateHub, ScopeFlow AI and more.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/projects" className="inline-flex items-center gap-2 bg-white text-[#5c2d91] font-black text-xs uppercase tracking-widest px-8 py-3.5">
            View Projects <ArrowRight size={15} />
          </Link>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/50 font-black text-xs uppercase tracking-widest pl-2.5 pr-8 py-2.5">
            <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="WhatsApp" size={18} /></span>
            WhatsApp {contact.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
