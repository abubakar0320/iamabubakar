import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ConditionalNavbar, ConditionalFooter, ConditionalWhatsAppFloat } from "../components/ConditionalLayout";
import { CookieConsent } from "@/components/CookieConsent";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://iamabubakar.site";
const SITE_NAME = "Abu Bakar Siddique";
const SITE_DESCRIPTION =
  "Abu Bakar Siddique is a Full Stack Developer from Mananwala, Pakistan building web, mobile and AI products with React, Next.js, React Native, Node.js and MongoDB. Creator of jamiashererabbani.com with an Urdu AI chatbot and roll number slips search. Websites from $99, mobile apps from $199, AI chatbots from $79.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abu Bakar Siddique | Full Stack Developer — Web, Mobile & AI",
    template: "%s | Abu Bakar Siddique",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Abu Bakar Siddique",
    "Abubakar Siddique",
    "Full Stack Developer Pakistan",
    "MERN Developer",
    "React Developer",
    "Next.js Developer",
    "React Native Developer",
    "AI Chatbot Developer",
    "Urdu AI Chatbot",
    "Web Developer Mananwala",
    "Web Developer Sheikhupura",
    "Freelance Web Developer Pakistan",
    "jamiashererabbani.com",
    "iamabubakar.site",
  ],
  authors: [{ name: "Abu Bakar Siddique", url: SITE_URL }],
  creator: "Abu Bakar Siddique",
  publisher: "Abu Bakar Siddique",
  category: "technology",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Abu Bakar Siddique — Full Stack Developer",
    title: "Abu Bakar Siddique | Full Stack Developer — Web, Mobile & AI",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/profile-photo",
        width: 640,
        height: 640,
        alt: "Abu Bakar Siddique, Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abu Bakar Siddique | Full Stack Developer — Web, Mobile & AI",
    description: SITE_DESCRIPTION,
    images: ["/profile-photo"],
  },
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Mananwala, Sheikhupura, Pakistan",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Abu Bakar Siddique",
      alternateName: "Abubakar Siddique",
      url: SITE_URL,
      image: `${SITE_URL}/profile-photo`,
      jobTitle: "Full Stack Developer",
      description: SITE_DESCRIPTION,
      email: "abubakr.bgnu@gmail.com",
      telephone: "+923097354874",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mananwala",
        addressRegion: "Sheikhupura, Punjab",
        addressCountry: "PK",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Baba Guru Nanak University",
      },
      worksFor: {
        "@type": "Organization",
        name: "Jamia Sher-e-Rabbani, Mananwala",
        url: "https://jamiashererabbani.com",
      },
      knowsAbout: [
        "React", "Next.js", "React Native", "Node.js", "Express", "MongoDB",
        "TypeScript", "AI Chatbots", "MERN Stack", "REST APIs",
      ],
      sameAs: [
        "https://github.com/abubakar0320",
        "https://www.linkedin.com/in/abubakar0320/",
        "https://www.instagram.com/stark.07860/",
        "https://www.threads.com/@mehmad_al_fatih.05",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Abu Bakar Siddique — Full Stack Developer",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Abu Bakar Siddique — Web, Mobile & AI Development",
      url: SITE_URL,
      telephone: "+923097354874",
      email: "abubakr.bgnu@gmail.com",
      priceRange: "$79-$299+",
      areaServed: "Worldwide (remote)",
      founder: { "@id": `${SITE_URL}/#person` },
      makesOffer: [
        { "@type": "Offer", name: "Web Development", price: "99", priceCurrency: "USD" },
        { "@type": "Offer", name: "Mobile App Development", price: "199", priceCurrency: "USD" },
        { "@type": "Offer", name: "AI Chatbot & Automation", price: "79", priceCurrency: "USD" },
        { "@type": "Offer", name: "MERN Full Stack Systems", price: "149", priceCurrency: "USD" },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0067b8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M1RD17L9KY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-M1RD17L9KY');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300 flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <LayoutContent>{children}</LayoutContent>
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ConditionalNavbar />
      <main className="flex-grow pt-[72px]">
        {children}
      </main>
      <ConditionalFooter />
      <ConditionalWhatsAppFloat />
      <ScrollToTop />
      <CookieConsent />
    </>
  );
}
