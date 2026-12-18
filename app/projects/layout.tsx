import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live projects by Abu Bakar Siddique: Jamia Sher-e-Rabbani platform with Urdu AI chatbot, EstateHub MERN real estate, ScopeFlow AI, DigitalBanao and academic portfolios.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Abu Bakar Siddique",
    description: "Live projects by Abu Bakar Siddique: Jamia Sher-e-Rabbani platform with Urdu AI chatbot, EstateHub MERN real estate, ScopeFlow AI, DigitalBanao and academic portfolios.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
