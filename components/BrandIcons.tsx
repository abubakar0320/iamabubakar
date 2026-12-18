import React from "react";
import {
  FaGithub, FaLinkedinIn, FaWhatsapp, FaInstagram, FaThreads,
  FaMicrosoft, FaFileWord, FaFileExcel, FaFilePowerpoint,
} from "react-icons/fa6";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiTypescript, SiTailwindcss,
  SiJavascript, SiHtml5, SiCss, SiExpress, SiVercel, SiGit, SiMysql, SiPhp,
  SiBootstrap, SiVite, SiSupabase, SiPostman, SiGoogleanalytics,
  SiGooglesearchconsole, SiCoursera, SiDocker, SiCisco, SiCloudinary,
  SiPostgresql, SiPrisma, SiStripe, SiFirebase, SiFigma,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { GrOracle } from "react-icons/gr";
import { TbBrandAdobePhotoshop } from "react-icons/tb";
import { AiFillOpenAI } from "react-icons/ai";
import {
  Bot, Clapperboard, SearchCheck, ShieldCheck, Workflow, Database,
  Globe, Smartphone, LayoutDashboard, FileSpreadsheet, Award,
} from "lucide-react";

export type Brand = { Icon: React.ElementType; color: string; label: string };

/** Original Canva mark: white script C on the Canva purple/teal disc. */
function CanvaIcon({ size = 28 }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" role="img" aria-label="Canva">
      <defs>
        <radialGradient id="canva-disc" cx="78%" cy="88%" r="95%">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="55%" stopColor="#7D2AE7" />
          <stop offset="100%" stopColor="#6420FF" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="40" fill="url(#canva-disc)" />
      <path
        fill="#fff"
        d="M57.2691 48.2052C56.939 48.2052 56.6485 48.484 56.3462 49.0928C52.9323 56.0153 47.0358 60.9134 40.2125 60.9134C32.3228 60.9134 27.437 53.7913 27.437 43.9522C27.437 27.2855 36.7232 17.6491 44.8796 17.6491C48.691 17.6491 51.0186 20.0443 51.0186 23.8559C51.0186 28.3796 48.4485 30.7748 48.4485 32.3702C48.4485 33.0864 48.8939 33.5201 49.7773 33.5201C53.3264 33.5201 57.4918 29.4419 57.4918 23.6808C57.4918 18.0947 52.63 13.9888 44.4737 13.9888C30.994 13.9888 19.0142 26.4858 19.0142 43.777C19.0142 57.1614 26.6572 66.0061 38.45 66.0061C50.9668 66.0061 58.2043 53.5526 58.2043 49.5105C58.2043 48.6153 57.7466 48.2052 57.2691 48.2052Z"
      />
    </svg>
  );
}

/** Original NextAuth.js logo served from the project's own docs site. */
function NextAuthIcon({ size = 28 }: { size?: number; color?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://next-auth.js.org/img/logo/logo-sm.png"
      alt="NextAuth.js"
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain" }}
      loading="lazy"
    />
  );
}

/** Multicolour Google G, drawn with the four official brand colours. */
function GoogleIcon({ size = 28 }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export const brands: Record<string, Brand> = {
  "React.js": { Icon: SiReact, color: "#61DAFB", label: "React" },
  React: { Icon: SiReact, color: "#61DAFB", label: "React" },
  "React Native": { Icon: SiReact, color: "#61DAFB", label: "React Native" },
  "Next.js": { Icon: SiNextdotjs, color: "#000000", label: "Next.js" },
  JavaScript: { Icon: SiJavascript, color: "#E8C400", label: "JavaScript" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  HTML5: { Icon: SiHtml5, color: "#E34F26", label: "HTML5" },
  CSS3: { Icon: SiCss, color: "#1572B6", label: "CSS3" },
  Bootstrap: { Icon: SiBootstrap, color: "#7952B3", label: "Bootstrap" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4", label: "Tailwind CSS" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  "Express.js": { Icon: SiExpress, color: "#000000", label: "Express" },
  Express: { Icon: SiExpress, color: "#000000", label: "Express" },
  PHP: { Icon: SiPhp, color: "#777BB4", label: "PHP" },
  MongoDB: { Icon: SiMongodb, color: "#47A248", label: "MongoDB" },
  MySQL: { Icon: SiMysql, color: "#4479A1", label: "MySQL" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1", label: "PostgreSQL" },
  Prisma: { Icon: SiPrisma, color: "#2D3748", label: "Prisma" },
  Stripe: { Icon: SiStripe, color: "#635BFF", label: "Stripe" },
  Firebase: { Icon: SiFirebase, color: "#DD2C00", label: "Firebase" },
  Figma: { Icon: SiFigma, color: "#F24E1E", label: "Figma" },
  Git: { Icon: SiGit, color: "#F05032", label: "Git" },
  GitHub: { Icon: FaGithub, color: "#181717", label: "GitHub" },
  Vercel: { Icon: SiVercel, color: "#000000", label: "Vercel" },
  "VS Code": { Icon: VscVscode, color: "#007ACC", label: "VS Code" },
  Postman: { Icon: SiPostman, color: "#FF6C37", label: "Postman" },
  "Google Search Console": { Icon: SiGooglesearchconsole, color: "#458CF5", label: "Google Search Console" },
  "Google Analytics": { Icon: SiGoogleanalytics, color: "#E37400", label: "Google Analytics" },
  Vite: { Icon: SiVite, color: "#646CFF", label: "Vite" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E", label: "Supabase" },
  LinkedIn: { Icon: FaLinkedinIn, color: "#0A66C2", label: "LinkedIn" },
  WhatsApp: { Icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
  Instagram: { Icon: FaInstagram, color: "#E4405F", label: "Instagram" },
  Threads: { Icon: FaThreads, color: "#000000", label: "Threads" },
  Microsoft: { Icon: FaMicrosoft, color: "#00A4EF", label: "Microsoft" },
  Word: { Icon: FaFileWord, color: "#2B579A", label: "Microsoft Word" },
  "Microsoft Word": { Icon: FaFileWord, color: "#2B579A", label: "Microsoft Word" },
  Excel: { Icon: FaFileExcel, color: "#217346", label: "Microsoft Excel" },
  "Microsoft Excel": { Icon: FaFileExcel, color: "#217346", label: "Microsoft Excel" },
  PowerPoint: { Icon: FaFilePowerpoint, color: "#D24726", label: "Microsoft PowerPoint" },
  Google: { Icon: GoogleIcon, color: "#4285F4", label: "Google" },
  Coursera: { Icon: SiCoursera, color: "#0056D2", label: "Coursera" },
  Docker: { Icon: SiDocker, color: "#2496ED", label: "Docker" },
  Cisco: { Icon: SiCisco, color: "#1BA0D7", label: "Cisco" },
  CCNA: { Icon: SiCisco, color: "#1BA0D7", label: "Cisco CCNA" },
  Oracle: { Icon: GrOracle, color: "#F80000", label: "Oracle" },
  "Adobe Photoshop": { Icon: TbBrandAdobePhotoshop, color: "#31A8FF", label: "Adobe Photoshop" },
  Photoshop: { Icon: TbBrandAdobePhotoshop, color: "#31A8FF", label: "Adobe Photoshop" },
  Canva: { Icon: CanvaIcon, color: "#7D2AE7", label: "Canva" },
  NextAuth: { Icon: NextAuthIcon, color: "#000000", label: "NextAuth.js" },
  "NextAuth.js": { Icon: NextAuthIcon, color: "#000000", label: "NextAuth.js" },
  Cloudinary: { Icon: SiCloudinary, color: "#3448C5", label: "Cloudinary" },
  OpenAI: { Icon: AiFillOpenAI, color: "#000000", label: "OpenAI" },
  ChatGPT: { Icon: AiFillOpenAI, color: "#000000", label: "ChatGPT" },
};

/**
 * Concepts with no single brand mark get a deliberate, meaningful symbol
 * instead of two-letter initials.
 */
const conceptIcons: Record<string, { Icon: React.ElementType; color: string }> = {
  "REST APIs": { Icon: Workflow, color: "#0078D4" },
  "Technical SEO": { Icon: SearchCheck, color: "#107C10" },
  "Motion Graphics": { Icon: Clapperboard, color: "#881798" },
  "AI Chatbot": { Icon: Bot, color: "#5C2D91" },
  AI: { Icon: Bot, color: "#5C2D91" },
  "System Administration": { Icon: ShieldCheck, color: "#004B50" },
  Database: { Icon: Database, color: "#5C2D91" },
  "Web Development": { Icon: Globe, color: "#0078D4" },
  "Mobile App": { Icon: Smartphone, color: "#E10098" },
  Dashboard: { Icon: LayoutDashboard, color: "#107C10" },
  "Office Work": { Icon: FileSpreadsheet, color: "#217346" },
  Certificate: { Icon: Award, color: "#B7791F" },
};

export function BrandIcon({ name, size = 28 }: { name: string; size?: number }) {
  const b = brands[name];
  if (b) {
    const Icon = b.Icon;
    return <Icon size={size} color={b.color} aria-label={b.label} title={b.label} />;
  }
  const concept = conceptIcons[name];
  if (concept) {
    const Icon = concept.Icon;
    return <Icon size={size} color={concept.color} aria-label={name} />;
  }
  return <Award size={size} color="#5C2D91" aria-label={name} />;
}
