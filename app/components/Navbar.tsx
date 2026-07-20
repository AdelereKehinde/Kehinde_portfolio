"use client";

import { useState, useEffect, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openCommandPalette = () => {
    const event = new CustomEvent("openCommandPalette");
    window.dispatchEvent(event);
  };

  const isHome = pathname === "/";

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const offset = 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      window.history.pushState(null, "", `#${sectionId}`);
    }
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      const sectionId = href.slice(1);

      if (isHome) {
        scrollToSection(sectionId);
      } else {
        router.push(`/${href}`);
        return;
      }
    }

    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 text-xl font-bold">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5">
            <Image
              src="/images/portfolio-icon.png"
              alt="Kehinde Adelere logo"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="gradient-text text-sm sm:text-base">Kehinde</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-foreground/40 sm:text-[10px]">
              Developer
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="text-sm text-foreground/70 transition-colors hover:text-blue-400"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-foreground/70 transition-colors hover:text-blue-400"
              >
                {link.label}
              </Link>
            )
          )}
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-foreground/50 transition-colors hover:border-blue-400/30 hover:text-foreground/80"
          >
            <Search size={14} />
            <span>Ctrl+K</span>
          </button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-foreground/70 hover:bg-white/5"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 glass md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {links.map((link) =>
                link.href.startsWith("#") ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.href)}
                    className="rounded-lg px-3 py-2 text-sm text-foreground/70 transition-colors hover:bg-white/5 hover:text-blue-400"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-foreground/70 transition-colors hover:bg-white/5 hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <button
                onClick={() => { openCommandPalette(); setOpen(false); }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/50 transition-colors hover:bg-white/5"
              >
                <Search size={14} />
                Search
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
