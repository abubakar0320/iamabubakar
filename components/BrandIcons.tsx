import React from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaInstagram, FaThreads, FaMicrosoft, FaFileWord, FaFileExcel, FaFilePowerpoint } from "react-icons/fa6";
import { SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiTypescript, SiTailwindcss, SiJavascript, SiHtml5, SiCss, SiExpress, SiVercel, SiGit, SiMysql, SiPhp, SiBootstrap, SiVite, SiSupabase, SiPostman, SiGoogleanalytics, SiGooglesearchconsole } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
export type Brand = { Icon: React.ElementType; color: string; label: string };
export const brands: Record<string, Brand> = {
  "React.js": { Icon: SiReact, color: "#61DAFB", label: "React" }, React: { Icon: SiReact, color: "#61DAFB", label: "React" }, "React Native": { Icon: SiReact, color: "#61DAFB", label: "React Native" },
  "Next.js": { Icon: SiNextdotjs, color: "#000000", label: "Next.js" }, JavaScript: { Icon: SiJavascript, color: "#E8C400", label: "JavaScript" }, TypeScript: { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  HTML5: { Icon: SiHtml5, color: "#E34F26", label: "HTML5" }, CSS3: { Icon: SiCss, color: "#1572B6", label: "CSS3" }, Bootstrap: { Icon: SiBootstrap, color: "#7952B3", label: "Bootstrap" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4", label: "Tailwind CSS" }, "Node.js": { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  "Express.js": { Icon: SiExpress, color: "#000000", label: "Express" }, Express: { Icon: SiExpress, color: "#000000", label: "Express" }, PHP: { Icon: SiPhp, color: "#777BB4", label: "PHP" },
  MongoDB: { Icon: SiMongodb, color: "#47A248", label: "MongoDB" }, MySQL: { Icon: SiMysql, color: "#4479A1", label: "MySQL" }, Git: { Icon: SiGit, color: "#F05032", label: "Git" },
  GitHub: { Icon: FaGithub, color: "#181717", label: "GitHub" }, Vercel: { Icon: SiVercel, color: "#000000", label: "Vercel" }, "VS Code": { Icon: VscVscode, color: "#007ACC", label: "VS Code" },
  Postman: { Icon: SiPostman, color: "#FF6C37", label: "Postman" }, "Google Search Console": { Icon: SiGooglesearchconsole, color: "#458CF5", label: "Search Console" },
  "Google Analytics": { Icon: SiGoogleanalytics, color: "#E37400", label: "Analytics" },
Vite: { Icon: SiVite, color: "#646CFF", label: "Vite" }, Supabase: { Icon: SiSupabase, color: "#3FCF8E", label: "Supabase" },
  LinkedIn: { Icon: FaLinkedinIn, color: "#0A66C2", label: "LinkedIn" }, WhatsApp: { Icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
  Instagram: { Icon: FaInstagram, color: "#E4405F", label: "Instagram" }, Threads: { Icon: FaThreads, color: "#000000", label: "Threads" },
  Microsoft: { Icon: FaMicrosoft, color: "#00A4EF", label: "Microsoft" }, Word: { Icon: FaFileWord, color: "#2B579A", label: "Microsoft Word" },
  Excel: { Icon: FaFileExcel, color: "#217346", label: "Microsoft Excel" }, PowerPoint: { Icon: FaFilePowerpoint, color: "#D24726", label: "PowerPoint" },
};
export function BrandIcon({ name, size = 28 }: { name: string; size?: number }) {
  const b = brands[name];
  if (!b) return <span className="font-black" style={{ fontSize: size * 0.55 }}>{name.slice(0, 2).toUpperCase()}</span>;
  const Icon = b.Icon;
  return <Icon size={size} color={b.color} aria-label={b.label} title={b.label} />;
}
