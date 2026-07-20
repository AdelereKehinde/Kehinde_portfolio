import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
import Navbar from "@/app/components/Navbar";
import LoadingScreen from "@/app/components/LoadingScreen";
import CursorFollower from "@/app/components/CursorFollower";
import CommandPalette from "@/app/components/CommandPalette";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://kehinde-portfolio.vercel.app";
const SITE_NAME = "Kehinde Adelere | Full Stack Developer";
const DEFAULT_DESCRIPTION =
  "Kehinde Adelere is a full-stack developer building modern web apps, mobile apps, and AI-powered products. Specializing in Next.js, React, React Native, Flutter, and FastAPI.";
const OG_IMAGE = "/portfolio.png";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | Kehinde Adelere",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  keywords: [
    "Kehinde Adelere",
    "Adelere Kehinde",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "React Native Developer",
    "Flutter Developer",
    "FastAPI Developer",
    "Web Developer Nigeria",
    "Mobile Developer",
    "AI Solutions Engineer",
    "Portfolio",
    "Software Engineer Nigeria",
    "Frontend Developer",
    "Backend Developer",
    "TypeScript Developer",
    "Python Developer",
    "Lagos Developer",
  ],
  authors: [
    { name: "Kehinde Adelere", url: "https://github.com/AdelereKehinde" },
  ],
  creator: "Kehinde Adelere",
  publisher: "Kehinde Adelere",
  category: "technology",
  classification: "Portfolio Website",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-US": BASE_URL,
    },
  },
  icons: {
    icon: [
      { url: "/portfolio-icon.png", sizes: "32x32", type: "image/png" },
      { url: "/portfolio.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/portfolio-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/portfolio-icon.png",
        color: "#3b82f6",
      },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: BASE_URL,
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    determiner: "",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Kehinde Adelere — Full Stack Developer Portfolio",
        type: "image/png",
      },
    ],
    videos: [],
    audio: [],
    emails: ["adelerekehinde01@gmail.com"],
    phoneNumbers: [],
    faxNumbers: [],
    countryName: "Nigeria",
  },
  twitter: {
    card: "summary_large_image",
    site: "@AdelereK67083",
    creator: "@AdelereK67083",
    creatorId: "AdelereK67083",
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
    startupImage: [OG_IMAGE],
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  bookmarks: [BASE_URL],
  verification: {
    google: "",
    yandex: "",
    yahoo: "",
  },
  other: {
    "google-site-verification": "",
    "yandex-verification": "",
    "facebook-domain-verification": "",
    "pinterest-rich-pin": "true",
    "revisit-after": "7 days",
    "geo.region": "NG",
    "geo.placename": "Lagos",
    "geo.position": "6.5244;3.3792",
    "ICBM": "6.5244, 3.3792",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  colorScheme: "dark light",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "Kehinde Adelere",
    url: BASE_URL,
    image: `${BASE_URL}${OG_IMAGE}`,
    logo: `${BASE_URL}/portfolio-icon.png`,
    description: DEFAULT_DESCRIPTION,
    email: "adelerekehinde01@gmail.com",
    telephone: "",
    jobTitle: "Full Stack Developer",
    nationality: {
      "@type": "Country",
      name: "Nigeria",
      sameAs: "https://www.wikidata.org/wiki/Q1033",
    },
    homeLocation: {
      "@type": "Place",
      name: "Lagos, Nigeria",
      sameAs: "https://www.wikidata.org/wiki/Q8673",
    },
    birthPlace: {
      "@type": "Place",
      name: "Nigeria",
    },
    knowsAbout: [
      "Full Stack Development",
      "Mobile App Development",
      "Artificial Intelligence",
      "UI/UX Design",
      "Cloud Infrastructure",
      "DevOps",
    ],
    knowsLanguage: [
      { "@type": "Language", name: "English" },
      { "@type": "Language", name: "Yoruba" },
    ],
    sameAs: [
      "https://github.com/AdelereKehinde",
      "https://ng.linkedin.com/in/kehinde-adelere-22b7133a8",
      "https://medium.com/@adelerekehinde2",
      "https://twitter.com/AdelereK67083",
      "https://wa.me/2348132181488",
    ],
    alumniOf: [],
    worksFor: {
      "@type": "Organization",
      name: "Independent / Freelance",
      description: "Full-stack development & AI solutions",
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Solutions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design" } },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: SITE_NAME,
    url: BASE_URL,
    image: `${BASE_URL}${OG_IMAGE}`,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${BASE_URL}/#person` },
    inLanguage: "en-US",
    copyrightYear: new Date().getFullYear(),
    copyrightHolder: { "@id": `${BASE_URL}/#person` },
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${BASE_URL}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      {
        "@type": "ReadAction",
        target: [`${BASE_URL}/blog`],
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/#webpage`,
    url: BASE_URL,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    image: `${BASE_URL}${OG_IMAGE}`,
    about: { "@id": `${BASE_URL}/#person` },
    isPartOf: { "@id": `${BASE_URL}/#website` },
    primaryImageOfPage: { "@type": "ImageObject", url: `${BASE_URL}${OG_IMAGE}` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE_URL}/#projects` },
        { "@type": "ListItem", position: 3, name: "Blog", item: `${BASE_URL}/blog` },
        { "@type": "ListItem", position: 4, name: "Contact", item: `${BASE_URL}/#contact` },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: BASE_URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#ogimage`,
    url: `${BASE_URL}${OG_IMAGE}`,
    width: 1200,
    height: 630,
    caption: "Kehinde Adelere Portfolio Preview",
    description: "Screenshot of Kehinde Adelere's full stack developer portfolio website",
    contentUrl: `${BASE_URL}${OG_IMAGE}`,
    representativeOfPage: true,
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: "2025-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    mainEntity: { "@id": `${BASE_URL}/#person` },
    significantLink: [
      `${BASE_URL}/#about`,
      `${BASE_URL}/#projects`,
      `${BASE_URL}/#skills`,
      `${BASE_URL}/blog`,
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <link rel="icon" href="/images/portfolio-icon.png" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <meta name="theme-color" content="#020617" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <meta name="google-site-verification" content="" />
        <meta name="yandex-verification" content="" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 2) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.classList.toggle('dark', theme === 'dark');
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased transition-colors duration-300">
        <ThemeProvider>
          <LoadingScreen />
          <CursorFollower />
          <CommandPalette />
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
