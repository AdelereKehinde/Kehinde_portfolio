"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Eye, Mail } from "lucide-react";
import MagneticButton from "./MagneticButton";

const roles = [
  "Full Stack Developer",
  "Mobile App Developer",
  "AI Solutions Engineer",
  "UI/UX Enthusiast",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40);
    } else if (isDeleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((r) => (r + 1) % roles.length);
      }, 200);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 * i, duration: 0.6 },
    }),
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6 sm:pt-28 md:pt-32 lg:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400"
        >
          Available for freelance & full-time
        </motion.div>

        <motion.h1
          id="hero-heading"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6 text-3xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Kehinde Adelere</span>
        </motion.h1>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8 min-h-[3rem]"
        >
          <span className="text-lg text-foreground/60 sm:text-2xl md:text-3xl">
            {roles[roleIndex].substring(0, charIndex)}
            <span className="inline-block w-[3px] animate-pulse bg-blue-400 ml-0.5 h-[1em]" />
          </span>
        </motion.div>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mb-10 max-w-2xl text-sm leading-7 text-foreground/50 sm:text-lg"
        >
          Building modern websites, mobile apps, and AI-powered solutions
          that help businesses grow. I craft digital experiences that blend
          elegant design with powerful functionality.
        </motion.p>

        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <MagneticButton>
            <a
              href="#contact"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25 sm:w-auto"
            >
              <Mail size={16} />
              Hire Me
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#projects"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full glass border border-white/10 px-8 py-3.5 text-sm font-medium text-foreground/80 transition-all hover:border-blue-400/30 hover:text-blue-400 sm:w-auto"
            >
              <Eye size={16} />
              View Projects
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="/resume/Adelere Cv.pdf"
              download="Adelere-Cv.pdf"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full glass border border-white/10 px-8 py-3.5 text-sm font-medium text-foreground/60 transition-all hover:border-purple-400/30 hover:text-purple-400 sm:w-auto"
            >
              <Download size={16} />
              Download Resume
            </a>
          </MagneticButton>
        </motion.div>

        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-16"
        >
          <a
            href="#about"
            className="inline-flex animate-bounce flex-col items-center gap-1 text-foreground/30 transition-colors hover:text-blue-400"
          >
            <span className="text-xs">Scroll Down</span>
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
