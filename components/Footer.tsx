"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Globe, ShieldCheck } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

const socials = [
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "Instagram", href: contact.instagram },
  { label: "Threads", href: contact.threads },
  { label: "WhatsApp", href: contact.whatsapp },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0d0d0d] text-gray-400 font-sans border-t border-[#1a1a1a]">
      <Image src="/section-bg/footer" alt="" fill className="object-cover opacity-30" sizes="100vw" />
      <div className="absolute inset-0 bg-[#0d0d0d]/80" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20 pt-14 pb-10 grid grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-3 mb-6 w-fit">
            <Image src="/Logo.png" alt="Abubakar Logo" width={48} height={48} className="w-12 h-12 object-contain" />
            <span className="flex flex-col leading-none">
              <span className="text-white font-black tracking-tight text-xl uppercase">Abu Bakar</span>
              <span className="bg-[#0067b8] bg-clip-text text-transparent text-[9px] font-black uppercase tracking-[0.2em] mt-1">Full Stack Developer</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed font-medium mb-6 max-w-sm">
            BSIT student and Full Stack Developer building web, mobile and AI products. Creator of the Jamia Sher-e-Rabbani platform with an Urdu AI assistant and roll number slips search.
          </p>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border border-[#333] px-3 py-2 hover:border-[#0067b8] hover:text-white transition-colors"><span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name={s.label} size={17}/></span>{s.label}</a>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-white text-[10px] font-black uppercase tracking-[0.15em]">Explore</h3>
          <ul className="space-y-3 text-xs font-medium">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/certificates" className="hover:text-white">Certificates</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog &amp; Articles</Link></li>
            <li><a href="/resume" download="Abu-Bakar-Siddique-Resume.pdf" className="hover:text-white">Download CV (PDF)</a></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div className="col-span-2 space-y-4">
          <h3 className="text-white text-[10px] font-black uppercase tracking-[0.15em]">Contact</h3>
          <ul className="space-y-4 text-xs">
            <li><a href={`mailto:${contact.email}`} className="flex gap-3 hover:text-white"><Mail size={16} className="text-[#2f9be8]" />{contact.email}</a></li>
            <li><a href={`tel:${contact.phone}`} className="flex gap-3 hover:text-white"><BrandIcon name="WhatsApp" size={18} />{contact.phoneDisplay} · WhatsApp</a></li>
            <li className="flex gap-3"><MapPin size={16} className="text-[#0067b8]" />{contact.location}</li>
          </ul>
        </div>
      </div>
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20 pt-6 pb-24 sm:pb-8 border-t border-[#222] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
        <span className="flex items-center gap-2"><Globe size={14} /> Mananwala, Pakistan · Remote worldwide</span>
        <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[#107c10]" /> © Abu Bakar Siddique {' '} {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
