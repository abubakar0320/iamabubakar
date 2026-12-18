import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Abu Bakar Siddique, Full Stack Developer and BSIT student at Baba Guru Nanak University, IT & System Administrator at Jamia Sher-e-Rabbani, Mananwala since 2025.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Abu Bakar Siddique",
    description: "About Abu Bakar Siddique, Full Stack Developer and BSIT student at Baba Guru Nanak University, IT & System Administrator at Jamia Sher-e-Rabbani, Mananwala since 2025.",
    url: "/about",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
