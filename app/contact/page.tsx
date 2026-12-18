"use client";
import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Globe, Loader2, Mail, MapPin, Send } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

const methods = [
  { brand: "", icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, desc: "Best for project inquiries", color: "#00a8cc" },
  { brand: "WhatsApp", icon: Mail, label: "Phone / WhatsApp", value: contact.phoneDisplay, href: contact.whatsapp, desc: "Official number · WhatsApp available", color: "#107c10" },
  { brand: "", icon: MapPin, label: "Location", value: contact.location, href: "https://maps.google.com/?q=Mananwala+Sheikhupura+Pakistan", desc: "Available globally (remote)", color: "#e10098" },
  { brand: "", icon: Globe, label: "Website", value: "iamabubakar.site", href: "https://iamabubakar.site", desc: "Portfolio & live projects", color: "#5c2d91" },
];

const socials = [
  ["GitHub", "github.com/abubakar0320", contact.github],
  ["LinkedIn", "linkedin.com/in/abubakar0320", contact.linkedin],
  ["Instagram", "stark.07860", contact.instagram],
  ["Threads", "mehmad_al_fatih.05", contact.threads],
  ["WhatsApp", contact.phoneDisplay, contact.whatsapp],
] as const;

function Form() {
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({ name: "", email: "", subject: params.get("subject") || "", message: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const res = await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await res.json().catch(() => null);
      if (!res.ok) throw new Error(result?.error || "failed");
      setSuccess(true); setData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setError("Message could not be saved right now. Please email or WhatsApp me directly so your message reaches me today.");
    } finally { setLoading(false); }
  }

  if (success) return (
    <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-12 text-center">
      <CheckCircle className="mx-auto text-[#107c10] mb-5" size={44} />
      <h3 className="text-2xl font-black uppercase mb-3">Message Sent!</h3>
      <p className="text-sm text-gray-500 font-medium mb-8">Thank you. I will reply as soon as possible.</p>
      <button onClick={() => setSuccess(false)} className="text-xs font-black uppercase tracking-widest text-[#00a8cc] hover:underline">Send Another Message</button>
    </div>
  );

  const input = "w-full px-4 py-3 bg-[#f7f7f7] dark:bg-[#111] border border-gray-200 dark:border-gray-700 focus:border-[#00d4ff] outline-none text-sm font-medium";
  return (
    <form onSubmit={submit} className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-8 md:p-12 space-y-6">
      <div>
        <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-2">Get In Touch</div>
        <h2 className="text-2xl font-semibold uppercase">Send a Message</h2>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <input required placeholder="Your name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className={input} />
        <input required type="email" placeholder="Your email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className={input} />
      </div>
      <select required value={data.subject} onChange={(e) => setData({ ...data, subject: e.target.value })} className={input}>
        <option value="">Select a topic...</option>
        <option>Web Development</option><option>Mobile App</option><option>AI Chatbot / Automation</option>
        <option>Freelance Project</option><option>Job Opportunity</option><option>General Inquiry</option>
      </select>
      <textarea required rows={6} placeholder="Tell me about your project..." value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} className={`${input} resize-none`} />
      {error && <p className="text-sm font-bold text-red-600">{error} <a className="underline" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phoneDisplay}</a></p>}
      <button disabled={loading} className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-10 py-3.5 disabled:opacity-60">
        {loading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />} Send Message
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] py-20 md:py-28 px-4 md:px-12 xl:px-20">
        <Image src="/section-bg/contact" alt="" fill className="object-cover opacity-35" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto">
          <div className="text-xs font-black uppercase text-[#00d4ff] tracking-widest mb-4">Let's Talk</div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-5">Contact <span className="bg-gradient-to-r from-[#e10098] to-[#00d4ff] bg-clip-text text-transparent">Me</span></h1>
          <p className="text-sm md:text-lg text-gray-300 mb-8 max-w-xl">Have a project in mind? Need a website, mobile app or AI assistant? Message me directly.</p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e10098] to-[#00d4ff] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5"><Mail size={15} /> Email Me</a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/30 text-white font-black text-xs uppercase tracking-widest pl-2.5 pr-7 py-2.5 hover:border-[#25D366]">
              <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="WhatsApp" size={18} /></span>
              WhatsApp {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 md:px-12 xl:px-20 bg-[#f2f2f2] dark:bg-[#0d0d0d]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {methods.map((m) => (
            <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#00d4ff] hover:-translate-y-0.5 transition-all p-5 sm:p-7">
              {m.brand ? (
                <span className="bg-white border border-gray-200 shadow-sm w-12 h-12 flex items-center justify-center mb-4"><BrandIcon name={m.brand} size={28} /></span>
              ) : (
                <m.icon size={26} style={{ color: m.color }} className="mb-4" />
              )}
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{m.label}</div>
              <div className="text-sm font-bold break-all" style={{ color: m.color }}>{m.value}</div>
              <div className="text-xs text-gray-500 font-medium mt-1">{m.desc}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#f7f7f7] dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-7">
              <div className="flex items-center gap-2 mb-4"><span className="w-2.5 h-2.5 rounded-full bg-[#107c10] animate-pulse" /><span className="text-xs font-black uppercase tracking-widest text-[#107c10]">Currently Available</span></div>
              <h3 className="text-xl font-black uppercase mb-3">Open to Work</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">Freelance projects and remote Full Stack / React Native / AI roles worldwide.</p>
            </div>
            <div className="bg-[#f7f7f7] dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-7">
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Social Profiles</div>
              <div className="space-y-2.5">
                {socials.map(([label, handle, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] px-3 py-2.5 hover:border-[#00d4ff] transition-colors group">
                    <span className="bg-white w-9 h-9 flex items-center justify-center border border-gray-200 shadow-sm shrink-0"><BrandIcon name={label} size={21} /></span>
                    <span className="min-w-0">
                      <span className="block text-sm font-black leading-tight group-hover:text-[#e10098]">{label}</span>
                      <span className="block text-[11px] font-semibold text-gray-500 truncate">{handle}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <Link href="/projects" className="block text-center bg-[#242424] dark:bg-white text-white dark:text-black font-black text-xs uppercase tracking-widest py-3.5">View My Projects</Link>
          </aside>
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="p-16 text-center"><Loader2 className="animate-spin mx-auto text-[#00d4ff]" /></div>}><Form /></Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
