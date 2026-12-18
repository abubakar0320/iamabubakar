import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Starting Prices",
  description: "Web development from $99, mobile apps from $199, AI chatbots from $79 and MERN systems from $149 by Abu Bakar Siddique. Word, Excel and PowerPoint from $5/hour. Remote worldwide.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Starting Prices | Abu Bakar Siddique",
    description: "Web development from $99, mobile apps from $199, AI chatbots from $79 and MERN systems from $149 by Abu Bakar Siddique. Word, Excel and PowerPoint from $5/hour. Remote worldwide.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
