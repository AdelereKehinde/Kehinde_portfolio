import type { Metadata } from "next";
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
    "Full Stack Developer specializing in Next.js, React, React Native, Flutter, FastAPI, and AI solutions. Building modern web and mobile applications that help businesses grow.",
  keywords: [
    "Kehinde Adelere",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "React Native",
    "Flutter",
    "FastAPI",
    "Web Developer",
    "Mobile Developer",
    "AI Solutions",
    "Nigeria Developer",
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
      "Full Stack Developer specializing in Next.js, React, React Native, Flutter, FastAPI, and AI solutions.",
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
      "Full Stack Developer specializing in Next.js, React, React Native, Flutter, FastAPI, and AI solutions.",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kehinde Adelere",
    url: "https://kehinde.vercel.app",
    image: "/portfolio.png",
    sameAs: [
      "https://github.com/AdelereKehinde",
      "https://ng.linkedin.com/kehinde-adelere22b7133a8",
      "https://medium.com/@adelerekehinde2",
      "https://twitter.com/AdelereK67083",
    ],
    jobTitle: "Full Stack Developer",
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
  };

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
