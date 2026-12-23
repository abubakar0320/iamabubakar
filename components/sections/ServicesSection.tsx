import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Globe, Smartphone, Workflow, FileSpreadsheet, LayoutDashboard } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

export const portfolioServices = [
  {
    icon: Globe, color: "#0078d4", title: "Web Development",
    desc: "Business websites, institutional platforms, e-commerce and dashboards — fast, responsive and live with admin control.",
    points: ["Next.js & React websites", "Admin dashboard & database", "SEO, hosting & deployment"],
    brands: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    price: "$99", unit: "starting at",
  },
  {
    icon: Smartphone, color: "#0067b8", title: "Mobile App Development",
    desc: "Clean React Native mobile apps for business, booking, records and customer service — one codebase, professional UI.",
    points: ["React Native apps", "API & database integration", "Play Store ready structure"],
    brands: ["React Native", "TypeScript", "Node.js", "MongoDB"],
    price: "$199", unit: "starting at",
  },
  {
    icon: Bot, color: "#0067b8", title: "AI Chatbot & Automation",
    desc: "Urdu, Roman Urdu and English AI assistants trained on your real data — fees, admissions, slips, FAQs and support.",
    points: ["Website AI chatbot", "Smart Q&A & search", "Automation workflows"],
    brands: ["OpenAI", "Next.js", "Node.js", "MongoDB"],
    price: "$79", unit: "starting at",
  },
  {
    icon: LayoutDashboard, color: "#0067b8", title: "MERN Full Stack Systems",
    desc: "Complete systems with login, roles, records, reports and secure APIs for schools, clinics, shops and offices.",
    points: ["MongoDB, Express, React, Node", "REST APIs & authentication", "Reports & record management"],
    brands: ["MongoDB", "Express", "React", "Node.js"],
    price: "$149", unit: "starting at",
  },
  {
    icon: FileSpreadsheet, color: "#217346", title: "Word, Excel & PowerPoint",
    desc: "Professional documents, Excel sheets, data entry, formatting and presentations for office and remote work.",
    points: ["MS Word documents & CVs", "Excel data, formulas & reports", "PowerPoint presentations"],
    brands: ["Word", "Excel", "PowerPoint", "Microsoft"],
    price: "$5", unit: "per hour, starting at",
  },
  {
    icon: Workflow, color: "#0067b8", title: "Maintenance & Support",
    desc: "Website updates, bug fixing, speed optimization, content changes and long-term technical support after launch.",
    points: ["Bug fixing & updates", "Speed & mobile optimization", "GitHub & Vercel deployment"],
    brands: ["GitHub", "Vercel", "Git", "VS Code"],
    price: "$20", unit: "per month, starting at",
  },
];

export function ServicesSection({ limit }: { limit?: number } = {}) {
  return (
    <section className="relative overflow-hidden py-20 md:py-24 bg-[#f7f9fc] dark:bg-[#0d1117] border-t border-gray-200 dark:border-gray-800">
      <Image src="/section-bg/services" alt="" fill className="object-cover opacity-40 dark:opacity-15" sizes="100vw" />
      <div className="absolute inset-0 bg-[#f7f9fc]/70 dark:bg-[#0d1117]/85" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-black uppercase tracking-widest text-[#0078d4] mb-3">Services</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase">What I <span className="text-[#0078d4]">Build</span></h2>
            <p className="mt-4 text-sm md:text-base text-[#505050] dark:text-gray-400 max-w-2xl font-medium">
              Professional web, mobile, AI and office services — with real live projects, affordable starting prices and clean Microsoft-style presentation.
              Final quote depends on your exact requirements, confirmed before work starts.
            </p>
          </div>
          <Link href="/services" className="inline-flex w-fit items-center gap-2 bg-[#0078d4] text-white text-xs font-black uppercase tracking-widest px-7 py-3.5">
            All Services <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {(limit ? portfolioServices.slice(0, limit) : portfolioServices).map((s) => (
            <article key={s.title} className="bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-14 h-14 flex items-center justify-center shrink-0" style={{ background: s.color + "18", color: s.color }}>
                  <s.icon size={30} />
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">{s.unit}</div>
                  <div className="text-3xl font-black leading-none mt-1" style={{ color: s.color }}>{s.price}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[#505050] dark:text-gray-400 font-medium mb-5">{s.desc}</p>
              <ul className="space-y-2 mb-7">
                {s.points?.map((p) => (
                  <li key={p} className="text-sm font-semibold flex gap-2"><span style={{ color: s.color }}>✓</span>{p}</li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-3 pt-5 mt-auto border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  {s.brands.map((b) => (
                    <span key={b} title={b} className="w-10 h-10 bg-white flex items-center justify-center border border-gray-200 shadow-sm">
                      <BrandIcon name={b} size={23} />
                    </span>
                  ))}
                </div>
                <a
                  href={`${contact.whatsapp}?text=${encodeURIComponent(`Assalamualaikum, I need ${s.title}. Please share details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${s.title} on WhatsApp`}
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:underline shrink-0"
                  style={{ color: s.color }}
                >
                  <BrandIcon name="WhatsApp" size={18} /> Get Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
