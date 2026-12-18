export const contact = {
  name: "Abu Bakar Siddique",
  email: "abubakr.bgnu@gmail.com",
  phone: "+923097354874",
  phoneDisplay: "+92 309 7354874",
  whatsapp: "https://wa.me/923097354874",
  location: "Mananwala, Sheikhupura, Pakistan",
  github: "https://github.com/abubakar0320",
  linkedin: "https://www.linkedin.com/in/abubakar0320/",
  instagram: "https://www.instagram.com/stark.07860/",
  threads: "https://www.threads.com/@mehmad_al_fatih.05",
};

export const projects = [
  {
    id: "jamia",
    title: "Jamia Sher-e-Rabbani — Official Website & AI Assistant",
    description:
      "Live institutional platform for Jamia Sher-e-Rabbani, Mananwala with admissions, admin dashboard, fee information, announcement popups, news, and an AI chatbot trained in Urdu, Roman Urdu and English. Students can search Wafaq ul Madaris Al Islamiya Al Rizviya roll number records by Urdu name or roll number, check fees, and get exam guidance including mobile restrictions, winter clothing and free stay for distant students.",
    tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "AI Chatbot"],
    category: "AI / Full Stack",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
    live: "https://jamiashererabbani.com",
    github: "https://github.com/abubakar0320/jamia_shar_e_rabbani",
    featured: true,
  },
  {
    id: "estatehub",
    title: "EstateHub — MERN Real Estate Platform",
    description:
      "Full-stack MERN real estate platform with property listings, search, user flows and a structured frontend/backend architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop",
    live: "https://estatehub.site",
    github: "https://github.com/abubakar0320/Estatehub-mern",
    featured: true,
  },
  {
    id: "scopeflow",
    title: "ScopeFlow AI",
    description:
      "AI-focused product built with React, TypeScript, Vite, Supabase and Tailwind CSS, designed around intelligent workflows and a modern dashboard experience.",
    tech: ["React", "TypeScript", "Vite", "Supabase", "Tailwind CSS", "AI"],
    category: "AI / Full Stack",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop",
    live: "https://scopeflow-ai.vercel.app",
    github: "https://github.com/abubakar0320/scopeflow-ai",
    featured: true,
  },
  {
    id: "digitalbanao",
    title: "DigitalBanao — Web, Mobile & AI Services",
    description:
      "Digital services brand website presenting web development, mobile app and AI automation services for businesses, with a professional service-led design.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
    live: "https://digitalbanao.vercel.app",
    github: "https://github.com/abubakar0320/digitalbanao",
    featured: true,
  },
  {
    id: "drfarooqali",
    title: "Dr. Farooq Ali — Academic Portfolio",
    description:
      "Next.js academic portfolio covering biography, education and Ph.D. research with a clean, professional presentation.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600&auto=format&fit=crop",
    live: "https://drfarooqali.vercel.app",
    github: "https://github.com/abubakar0320/drfarooqali",
    featured: true,
  },
  {
    id: "amina",
    title: "Amina Mumtaz — Lecturer Portfolio",
    description:
      "Academic portfolio website for a university lecturer, built with Next.js and focused on clear profile, teaching and research presentation.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop",
    live: "https://amina-mumtaz.vercel.app",
    github: "https://github.com/abubakar0320/amina",
    featured: true,
  },
  {
    id: "portfolio",
    title: "iamabubakar.site — Personal Portfolio",
    description:
      "Personal portfolio and services platform built with Next.js, TypeScript, MongoDB, NextAuth and Cloudinary, with projects, certificates, contact and admin features.",
    tech: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Cloudinary"],
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1600&auto=format&fit=crop",
    live: "https://iamabubakar.site",
    github: "https://github.com/abubakar0320/iamabubakar",
    featured: false,
  },
];

export const experience = [
  {
    period: "Jan 2025 – Present",
    role: "IT and System Administrator",
    company: "Jamia Sher-e-Rabbani, Mananwala",
    description:
      "Managing Jamia digital systems and the official website jamiashererabbani.com, including the AI chatbot, roll number slips search, announcement popups, news and admin dashboard. Associated with Jamia since Jan 2022.",
    tech: ["Next.js", "TypeScript", "MongoDB", "AI Chatbot", "System Administration"],
  },
  {
    period: "May 2024 – Present",
    role: "Full Stack Developer",
    company: "Freelance",
    description:
      "Building websites, dashboards, e-commerce and AI-assisted products for clients using React, Next.js, React Native, Node.js, Express and MongoDB.",
    tech: ["React", "Next.js", "React Native", "Node.js", "MongoDB"],
  },
];

const verify = (id: string) =>
  `https://www.coursera.org/account/accomplishments/verify/${id}`;

export const certificates = [
  {
    title: "Google Project Management Specialization",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#e10098",
    skills: ["Project Management", "Agile", "Planning", "Execution"],
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/specialization/31FVJBP6P87D",
  },
  {
    title: "Accelerate Your Job Search with AI",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#00d4ff",
    skills: ["AI", "Job Search", "Career Development"],
    verifyUrl: verify("YEPNYGWC0BEL"),
  },
  {
    title: "Capstone: Applying Project Management in the Real World",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#5c2d91",
    skills: ["Capstone", "Project Management", "Real World Delivery"],
    verifyUrl: verify("8HSRV00WSCQX"),
  },
  {
    title: "Agile Project Management",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#e10098",
    skills: ["Agile", "Scrum", "Sprint Planning"],
    verifyUrl: verify("FDBO57AICNDR"),
  },
  {
    title: "Project Execution: Running the Project",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#00d4ff",
    skills: ["Execution", "Risk Management", "Quality"],
    verifyUrl: verify("YXT7EL0FTZU0"),
  },
  {
    title: "Docker for Beginners with Hands-on Labs",
    issuer: "KodeKloud (Coursera)",
    date: "14 Dec 2026",
    badge: "DOCKER",
    color: "#2496ed",
    skills: ["Docker", "Containers", "DevOps"],
    verifyUrl: verify("KHEBI5PX0PBE"),
  },
  {
    title: "Project Planning: Putting It All Together",
    issuer: "Google (Coursera)",
    date: "14 Dec 2026",
    badge: "GOOGLE",
    color: "#5c2d91",
    skills: ["Project Planning", "Budgeting", "Procurement"],
    verifyUrl: verify("EB9AD3MLVU91"),
  },
  {
    title: "CCNA 200-301 — Mastering the Basics",
    issuer: "Logical Operations (Coursera)",
    date: "26 Jul 2026",
    badge: "CCNA",
    color: "#00d4ff",
    skills: ["Networking", "Switching", "Routing", "Addressing"],
    verifyUrl: verify("2DNS3GR1EVNT"),
  },
  {
    title: "Oracle Java Foundations",
    issuer: "Oracle (Coursera)",
    date: "26 Jul 2026",
    badge: "ORACLE",
    color: "#f80000",
    skills: ["Java", "OOP", "Problem Solving"],
    verifyUrl: verify("88ZV5QBVG293"),
  },
  {
    title: "Project Initiation: Starting a Successful Project",
    issuer: "Google (Coursera)",
    date: "24 Jun 2026",
    badge: "GOOGLE",
    color: "#e10098",
    skills: ["Stakeholder Analysis", "Project Scoping", "Goal Setting"],
    verifyUrl: verify("FNJWNNTBDAPH"),
  },
  {
    title: "Foundations of Project Management",
    issuer: "Google (Coursera)",
    date: "24 Jun 2026",
    badge: "GOOGLE",
    color: "#00d4ff",
    skills: ["Project Planning", "Change Management", "Life Cycle"],
    verifyUrl: verify("J0ITNIREGXBY"),
  },
  {
    title: "ChatGPT Advanced Data Analysis",
    issuer: "Vanderbilt University (Coursera)",
    date: "22 Jun 2026",
    badge: "COURSERA",
    color: "#5c2d91",
    skills: ["AI Workflows", "Data Analysis", "Prompt Engineering"],
    verifyUrl: verify("JYG5S8PZWIQ2"),
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "31 Oct 2025",
    badge: "CISCO",
    color: "#e10098",
    skills: ["Network Security", "Cyber Threats", "Data Privacy"],
    verifyUrl: "",
  },
];

export const article = {
  title: "AI That Helps Real Students: Roll Number Slips, Fees and Answers in Urdu",
  description:
    "LinkedIn newsletter article in Building Web & Mobile Apps about building a practical AI assistant for Jamia students — roll number slips, fees and answers in Urdu.",
  url: "https://www.linkedin.com/pulse/ai-helps-real-students-roll-number-slips-fees-answers-siddique-tgslf/",
};
