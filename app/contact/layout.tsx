import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Abu Bakar Siddique for web, mobile and AI projects. WhatsApp +92 309 7354874, email abubakr.bgnu@gmail.com, Mananwala, Sheikhupura, Pakistan. Remote worldwide.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Abu Bakar Siddique",
    description: "Contact Abu Bakar Siddique for web, mobile and AI projects. WhatsApp +92 309 7354874, email abubakr.bgnu@gmail.com, Mananwala, Sheikhupura, Pakistan. Remote worldwide.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
