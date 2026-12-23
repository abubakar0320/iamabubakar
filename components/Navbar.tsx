"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

// Each option carries its own colour, like the Jamia website header:
// a tinted pill with a coloured dot, solid colour when the page is open.
const navLinks = [
  {
    name: "Home",
    href: "/",
    pill: "bg-[#e8f2fc] text-[#0067b8] hover:bg-[#d6e9fa] dark:bg-[#0067b8]/15 dark:text-[#6cb8f5] dark:hover:bg-[#0067b8]/25",
    active: "bg-[#0067b8] text-white shadow-[0_6px_16px_rgba(0,103,184,0.35)]",
    dot: "bg-[#0067b8]",
  },
  {
    name: "Projects",
    href: "/projects",
    pill: "bg-[#f1eafd] text-[#6d28d9] hover:bg-[#e4d7fb] dark:bg-[#6d28d9]/15 dark:text-[#c4b5fd] dark:hover:bg-[#6d28d9]/25",
    active: "bg-[#6d28d9] text-white shadow-[0_6px_16px_rgba(109,40,217,0.35)]",
    dot: "bg-[#6d28d9]",
  },
  {
    name: "Services",
    href: "/services",
    pill: "bg-[#e6f6f0] text-[#0e7c5b] hover:bg-[#d2efe2] dark:bg-[#0e7c5b]/15 dark:text-[#6ee7b7] dark:hover:bg-[#0e7c5b]/25",
    active: "bg-[#0e7c5b] text-white shadow-[0_6px_16px_rgba(14,124,91,0.35)]",
    dot: "bg-[#0e7c5b]",
  },
  {
    name: "Certificates",
    href: "/certificates",
    pill: "bg-[#fdf0dc] text-[#b45309] hover:bg-[#fbe3bd] dark:bg-[#b45309]/15 dark:text-[#fcd34d] dark:hover:bg-[#b45309]/25",
    active: "bg-[#d97706] text-white shadow-[0_6px_16px_rgba(217,119,6,0.35)]",
    dot: "bg-[#d97706]",
  },
  {
    name: "Blog",
    href: "/blog",
    pill: "bg-[#fde8f1] text-[#be185d] hover:bg-[#fad3e4] dark:bg-[#be185d]/15 dark:text-[#f9a8d4] dark:hover:bg-[#be185d]/25",
    active: "bg-[#be185d] text-white shadow-[0_6px_16px_rgba(190,24,93,0.35)]",
    dot: "bg-[#be185d]",
  },
  {
    name: "About",
    href: "/about",
    pill: "bg-[#e0f5f8] text-[#0e7490] hover:bg-[#c8ecf2] dark:bg-[#0e7490]/15 dark:text-[#67e8f9] dark:hover:bg-[#0e7490]/25",
    active: "bg-[#0e7490] text-white shadow-[0_6px_16px_rgba(14,116,144,0.35)]",
    dot: "bg-[#0e7490]",
  },
  {
    name: "Contact",
    href: "/contact",
    pill: "bg-[#fdecec] text-[#c81e1e] hover:bg-[#fadcdc] dark:bg-[#c81e1e]/15 dark:text-[#fca5a5] dark:hover:bg-[#c81e1e]/25",
    active: "bg-[#d92323] text-white shadow-[0_6px_16px_rgba(217,35,35,0.35)]",
    dot: "bg-[#d92323]",
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) { setPrevPathname(pathname); setIsOpen(false); }
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("portfolio-menu", { detail: isOpen }));
  }, [isOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 dark:bg-[#0d1117]/95",
        scrolled
          ? "shadow-[0_1px_0_rgba(15,23,42,0.08),0_10px_30px_rgba(15,23,42,0.07)]"
          : "shadow-[0_1px_0_rgba(15,23,42,0.08)]"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Logo: red script (option 1) + role line */}
          <Link href="/" className="group flex shrink-0 flex-col justify-center gap-0.5 py-1" aria-label="Abu Bakar Siddique — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo"
              alt="Abubakar"
              width={640}
              height={260}
              className="h-9 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
            />
            <span className="flex items-center gap-1.5 pl-0.5">
              <span className="h-3 w-[3px] shrink-0 bg-[#d92323]" aria-hidden="true" />
              <span className="text-[8.5px] font-bold uppercase tracking-[0.32em] text-[#0b2a4a] dark:text-white sm:text-[9.5px]">
                Full Stack Developer
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2fbf71]" aria-hidden="true" />
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-all hover:-translate-y-px xl:px-3.5 xl:text-sm",
                  isActive(link.href) ? link.active : link.pill
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    isActive(link.href) ? "bg-white" : link.dot
                  )}
                  aria-hidden="true"
                />
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="/resume"
              download="Abu-Bakar-Siddique-Resume.pdf"
              aria-label="Download CV of Abu Bakar Siddique (PDF)"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 px-3.5 py-2 text-[13px] xl:px-4 xl:text-sm font-semibold text-slate-700 transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Download size={15} /> Download CV
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hire me on WhatsApp ${contact.phoneDisplay}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#128c4a] py-2.5 pl-3 pr-4 text-[13px] xl:pr-5 xl:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0e753d]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <BrandIcon name="WhatsApp" size={16} />
              </span>
              Hire Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-100 dark:text-white dark:hover:bg-white/10 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden",
          isOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="space-y-1 border-t border-slate-100 px-4 py-4 dark:border-white/10" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors",
                isActive(link.href) ? link.active : link.pill
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  isActive(link.href) ? "bg-white" : link.dot
                )}
                aria-hidden="true"
              />
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-3">
            <a
              href="/resume"
              download="Abu-Bakar-Siddique-Resume.pdf"
              aria-label="Download CV of Abu Bakar Siddique (PDF)"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-4 py-3 text-[15px] font-semibold text-slate-800 transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/20 dark:text-white"
            >
              <Download size={16} /> Download CV (PDF)
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hire me on WhatsApp ${contact.phoneDisplay}`}
              className="flex items-center justify-center gap-2 rounded-full bg-[#128c4a] py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0e753d]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <BrandIcon name="WhatsApp" size={16} />
              </span>
              Hire Me on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
