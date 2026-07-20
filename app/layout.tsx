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
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kehinde.vercel.app"),
  alternates: {
    canonical: "https://kehinde.vercel.app",
  },
  title: {
    default: "Kehinde Adelere | Full Stack Developer",
    template: "%s | Kehinde Adelere",
  },
  description:
    "Kehinde Adelere is a full stack developer building modern web apps, mobile apps, and AI-powered products with Next.js, React, React Native, Flutter, and FastAPI.",
  keywords: [
    "Kehinde Adelere",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "React Native Developer",
    "Flutter Developer",
    "FastAPI Developer",
    "Web Developer",
    "Mobile Developer",
    "AI Solutions Engineer",
    "Portfolio Website",
    "Nigeria Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Kehinde Adelere" }],
  creator: "Kehinde Adelere",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kehinde.vercel.app",
    siteName: "Kehinde Adelere Portfolio",
    title: "Kehinde Adelere | Full Stack Developer",
    description:
      "Full stack developer creating high-performing web apps, mobile apps, and AI-powered solutions with Next.js, React, React Native, Flutter, and FastAPI.",
    images: [
      {
        url: "/portfolio.png",
        width: 1200,
        height: 630,
        alt: "Kehinde Adelere Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kehinde Adelere | Full Stack Developer",
    description:
      "Full stack developer creating high-performing web apps, mobile apps, and AI-powered solutions with Next.js, React, React Native, Flutter, and FastAPI.",
    images: ["/portfolio.png"],
    creator: "@AdelereK67083",
  },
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
  icons: {
    icon: "/portfolio.png",
    apple: "/portfolio.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Kehinde Adelere",
      url: "https://kehinde.vercel.app",
      image: "https://kehinde.vercel.app/portfolio.png",
      sameAs: [
        "https://github.com/AdelereKehinde",
        "https://ng.linkedin.com/kehinde-adelere22b7133a8",
        "https://medium.com/@adelerekehinde2",
        "https://twitter.com/AdelereK67083",
      ],
      jobTitle: "Full Stack Developer",
      description:
        "Full stack developer building modern web apps, mobile apps, and AI-powered solutions with Next.js, React, React Native, Flutter, and FastAPI.",
      knowsAbout: [
        "Next.js",
        "React",
        "React Native",
        "Flutter",
        "FastAPI",
        "TypeScript",
        "PostgreSQL",
        "MongoDB",
        "AI",
        "Machine Learning",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Independent Developer",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Kehinde Adelere Portfolio",
      url: "https://kehinde.vercel.app",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://kehinde.vercel.app/#projects",
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <link rel="icon" href="/images/portfolio-icon.png" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
