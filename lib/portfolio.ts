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
    image: "/project-cover/jamia",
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
    image: "/project-cover/estatehub",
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
    image: "/project-cover/scopeflow",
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
    image: "/project-cover/digitalbanao",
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
    image: "/project-cover/drfarooqali",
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
    image: "/project-cover/amina",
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
    image: "/project-cover/portfolio",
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

const verify = (id: string | undefined) =>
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

export type ProjectDetail = {
  problem: string;
  solution: string;
  highlights: string[];
  outcome: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
  jamia: {
    problem:
      "Students and parents needed admissions, fee, exam and roll number information quickly, mostly in Urdu, while the Jamia office handled the same questions again and again by phone and in person.",
    solution:
      "A live institutional platform with an admin dashboard, fee structures, news and announcement popups, a certificate-style roll number slips search for 141 students across 14 classes, and an AI assistant that understands Urdu, Roman Urdu, English, misspellings and follow-up questions.",
    highlights: [
      "AI chatbot answers fees, admissions, location and exam rules in the student's own language",
      "Roll number search by Urdu name or roll number, with the official Jamia stamp design",
      "Instant announcement popup slider that adapts to mobile and desktop",
      "Admin dashboard so Jamia staff can manage fees, news and content without code",
    ],
    outcome:
      "Live at jamiashererabbani.com and used by real students every day, with the Wafaq ul Madaris Al Islamiya Al Rizviya slips ready to go live the moment the board issues them.",
  },
  estatehub: {
    problem:
      "Property buyers need to browse, search and compare listings in one place, while owners need a structured way to present properties with photos and details.",
    solution:
      "A full-stack MERN real estate platform with property listings, search and filtering, user flows and a clean frontend/backend separation built on React, Node.js, Express and MongoDB.",
    highlights: [
      "Property listing and detail experience with search",
      "REST API backend with MongoDB data models",
      "Responsive React interface for mobile and desktop buyers",
      "Deployed live with a custom domain",
    ],
    outcome: "Live at estatehub.site as a complete MERN product, from database to deployed frontend.",
  },
  scopeflow: {
    problem:
      "Teams lose time turning scattered requirements into clear, structured project scope that everyone can follow.",
    solution:
      "An AI-focused workflow product built with React, TypeScript, Vite, Supabase and Tailwind CSS, designed around intelligent scoping and a modern dashboard experience.",
    highlights: [
      "AI-assisted workflow and dashboard interface",
      "Supabase backend with typed React frontend",
      "Fast Vite build and clean component structure",
      "Professional product presentation with live demo",
    ],
    outcome: "Live demo deployed on Vercel, showing AI product thinking beyond a basic CRUD app.",
  },
  digitalbanao: {
    problem:
      "Small businesses need one clear place to understand web, mobile and AI services, see proof of work and start a conversation without technical jargon.",
    solution:
      "A service-led brand website for DigitalBanao presenting web development, mobile apps and AI automation with a professional design and clear calls to action.",
    highlights: [
      "Services presented in simple, client-friendly language",
      "Next.js and TypeScript with fast, responsive pages",
      "Brand identity built around real delivered projects",
      "LinkedIn company presence connected to the website",
    ],
    outcome: "Live brand site that supports client outreach on LinkedIn and social media.",
  },
  drfarooqali: {
    problem:
      "An academic profile with biography, education and Ph.D. research needs a dignified, easy-to-read presentation instead of a plain document.",
    solution:
      "A Next.js academic portfolio with structured sections for biography, education and research, designed for clarity on every screen size.",
    highlights: [
      "Clean academic layout with strong typography",
      "Biography, education and research sections",
      "Fast static delivery on Vercel",
      "Mobile-friendly reading experience",
    ],
    outcome: "Live academic portfolio that presents a research career professionally online.",
  },
  amina: {
    problem:
      "A university lecturer needs a professional online profile covering teaching, qualifications and research that students and institutions can trust at a glance.",
    solution:
      "A Next.js lecturer portfolio focused on clear profile, teaching and research presentation with a polished, modern design.",
    highlights: [
      "Lecturer profile with teaching and research focus",
      "Professional visual identity and layout",
      "Responsive design for students on mobile",
      "Deployed live on Vercel",
    ],
    outcome: "Live portfolio giving a lecturer a credible, shareable academic presence.",
  },
  portfolio: {
    problem:
      "Clients and employers judge a developer by proof: live projects, verified certificates, clear services with starting prices and an easy way to make contact.",
    solution:
      "This portfolio itself: Next.js, TypeScript and MongoDB with projects, project detail pages, 13 verified certificates, services, an admin area and a contact form that saves messages and emails notifications when configured.",
    highlights: [
      "Seven live projects with detail pages and original brand icons",
      "Certificates page with issuer logos and verification links",
      "Services with clear starting prices",
      "WhatsApp-first contact with the official number everywhere",
    ],
    outcome: "Live at iamabubakar.site, updated continuously as new work ships.",
  },
};

export const article = {
  title: "EvoGuard AI: A Defense That Learns From Every Attack",
  description:
    "LinkedIn newsletter article in Building Web & Mobile Apps about my final year project EvoGuard AI by Abubakar Siddique — self-learning cyber defense and Urdu deepfake voice detection.",
  url: "https://www.linkedin.com/pulse/evoguard-ai-defense-learns-from-every-attack-abubakar-siddique-ijuvf/",
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  readMinutes: number;
  externalUrl?: string;
  source?: string;
  cover: string;
  body?: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "evoguard-ai-defense-that-learns",
    title: "EvoGuard AI: A Defense That Learns From Every Attack",
    description:
      "My final year project EvoGuard AI by Abubakar Siddique: a self-learning cyber defense that watches behaviour, blocks Urdu deepfake voice fraud, alerts in Urdu and learns from every verified attack.",
    date: "2026-12-19",
    dateLabel: "19 Dec 2026",
    category: "AI / Cyber Security",
    readMinutes: 6,
    externalUrl:
      "https://www.linkedin.com/pulse/evoguard-ai-defense-learns-from-every-attack-abubakar-siddique-ijuvf/",
    source: "LinkedIn Newsletter · Building Web & Mobile Apps",
    cover: "/blog-cover/evoguard",
  },
  {
    slug: "ai-that-helps-real-students",
    title: "AI That Helps Real Students: Roll Number Slips, Fees and Answers in Urdu",
    description:
      "How the Jamia Sher-e-Rabbani AI assistant answers roll number, fee and exam questions in Urdu, Roman Urdu and English for real students every day.",
    date: "2026-12-18",
    dateLabel: "18 Dec 2026",
    category: "AI Chatbot",
    readMinutes: 5,
    externalUrl:
      "https://www.linkedin.com/pulse/ai-helps-real-students-roll-number-slips-fees-answers-siddique-tgslf/",
    source: "LinkedIn Newsletter · Building Web & Mobile Apps",
    cover: "/project-cover/jamia",
  },
  {
    slug: "building-urdu-ai-chatbot-for-jamia",
    title: "Building an Urdu AI Chatbot That Understands the Question First",
    description:
      "Lessons from training the Jamia Assistant: understand the question before answering, handle misspellings and follow-ups, and never guess a fee or a date.",
    date: "2026-12-19",
    dateLabel: "19 Dec 2026",
    category: "AI / Next.js",
    readMinutes: 6,
    cover: "/section-bg/jamia",
    body: [
      {
        heading: "The problem was not technology, it was language",
        paragraphs: [
          "Students of Jamia Sher-e-Rabbani ask questions the way they speak: in Urdu script, in Roman Urdu, in English, and often with misspellings. A chatbot that only understands clean English is useless for them. The first version answered basic questions, but a simple location question once got a sorry, and a fee question for all classes once repeated a single class. That is when the real work started.",
          "The rule I set was simple: understand the question first, then answer only what was asked, in the same language the student used. If the answer is not known, say sorry plainly instead of giving a wrong or unrelated answer.",
        ],
      },
      {
        heading: "Fees come from the dashboard, never from guessing",
        paragraphs: [
          "Fee answers are read from the Jamia admin dashboard fee structures, so the bot always quotes the same numbers the office uses. When a student asks for one class, only that class is shown. When they ask for all classes, in Roman Urdu or Urdu script, all 17 classes are listed. Monthly or exam fees that are not in the dashboard are honestly reported as not available instead of invented.",
        ],
      },
      {
        heading: "Roll number slips: trained before they are issued",
        paragraphs: [
          "The Wafaq ul Madaris Al Islamiya Al Rizviya gazette for 2027 lists 141 Jamia students across 14 classes. The bot was trained on those records before the slips were issued, so it can already find a student by Urdu name or roll number, explain that slips are coming soon, and answer exam questions like mobile restrictions, winter clothing and free stay for distant students. The moment slips are issued, the same chat can hand over the download link.",
        ],
      },
      {
        heading: "What I would tell another developer",
        paragraphs: [
          "Test off-script. Misspelled questions, follow-up questions and questions asked in the wrong order are where chatbots break. Every fix on this bot came from a real failed question, not from a feature list. A small assistant that answers ten real questions correctly is worth more than a big one that guesses.",
        ],
      },
    ],
  },
  {
    slug: "from-basic-portfolio-to-proof-of-work",
    title: "From a Basic Portfolio to Proof of Work: Projects, Certificates and Prices",
    description:
      "How I rebuilt my own portfolio around live proof: seven live projects with detail pages, 13 verified certificates with issuer logos, clear starting prices and one-tap WhatsApp contact.",
    date: "2026-12-19",
    dateLabel: "19 Dec 2026",
    category: "Portfolio / Freelance",
    readMinutes: 5,
    cover: "/project-cover/portfolio",
    body: [
      {
        heading: "Clients judge proof, not claims",
        paragraphs: [
          "A portfolio that says full stack developer means little. A portfolio that opens seven live websites, shows 13 certificates with verification links, and puts a starting price next to every service answers the client's real questions before the first message. That is the standard I rebuilt iamabubakar.site to.",
        ],
      },
      {
        heading: "Every project gets its own story",
        paragraphs: [
          "Each project now has a detail page with the problem, the solution, key features and the outcome, plus live and GitHub links. The Jamia platform leads the homepage because it is the strongest proof: a live institutional website with an Urdu AI assistant, roll number slips search for 141 students and an announcement system used every day.",
        ],
      },
      {
        heading: "Original icons and honest numbers",
        paragraphs: [
          "Technology and certificate cards use the original brand icons of React, Next.js, Google, Coursera, Docker, Cisco and the rest, because initials in a coloured box look unfinished. Unverified claims like 30+ clients were removed and replaced with real numbers: 7 live projects, 13 certificates, 3 languages in the AI bot.",
        ],
      },
      {
        heading: "Make contact effortless",
        paragraphs: [
          "The official WhatsApp number is one tap away on every page, the CV downloads in one click, and services start from clear prices: websites from $99, mobile apps from $199 and AI chatbots from $79. A good portfolio does not decorate a developer. It removes every reason for a client to hesitate.",
        ],
      },
    ],
  },
];
