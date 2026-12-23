import React from "react";
import Link from "next/link";
import Image from "next/image";

interface MicrosoftBannerProps {
  title?: string;
  description?: string;
  image?: string;
  cta?: string;
  link?: string;
}

export function MicrosoftBanner({ title, description, image, cta, link }: MicrosoftBannerProps) {
  return (
    <div className="relative w-full min-h-[350px] md:h-[500px] overflow-hidden flex items-center bg-[#1a1a1a] py-16 md:py-0">
      <div className="absolute inset-0 z-0">
        {image && (
          <Image
            src={image}
            alt={title ?? ""}
            fill
            className="object-cover opacity-60 md:opacity-100"
            sizes="100vw"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-black/40 md:bg-black/50 z-10"></div>
      
      <div className="relative z-20 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <div className="max-w-xl text-white text-center md:text-left">
          <h2 className="text-2xl md:text-4xl font-semibold mb-4 leading-tight">{title}</h2>
          <p className="text-sm md:text-lg mb-8 text-gray-200 leading-relaxed">{description}</p>
          <Link 
            href={link ?? "/"}
            className="inline-flex items-center justify-center bg-[#0b2a4a] text-white font-semibold py-2.5 px-8 hover:bg-gradient-to-r from-[#c00082] via-[#4a2474] to-[#00b8cc] transition-colors shadow-lg"
            aria-label={`${cta} - ${title}`}
          >
            {cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
