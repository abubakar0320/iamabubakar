"use client";

import React from "react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

/**
 * Floating WhatsApp button shown on every public page.
 * Official number only: +92 309 7354874.
 */
export function WhatsAppFloat() {
  const href = `${contact.whatsapp}?text=${encodeURIComponent(
    "Assalamualaikum Abubakar, I saw your portfolio and I want to discuss a project."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Abu Bakar Siddique on WhatsApp ${contact.phoneDisplay}`}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-0 rounded-full bg-[#128c4a] py-3 pl-3 pr-3 text-white shadow-[0_12px_32px_rgba(18,140,74,0.45)] transition-all duration-300 hover:bg-[#0e753d] hover:pr-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#128c4a]/40 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
        <BrandIcon name="WhatsApp" size={20} />
        <span
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2fbf71]"
          aria-hidden="true"
        />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-[140px]">
        Chat with me
      </span>
    </a>
  );
}
