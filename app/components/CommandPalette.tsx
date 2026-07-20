"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

const items = [
  { label: "Home", href: "#hero", category: "Pages" },
  { label: "About", href: "#about", category: "Pages" },
  { label: "Skills", href: "#skills", category: "Pages" },
  { label: "Services", href: "#services", category: "Pages" },
  { label: "Projects", href: "#projects", category: "Pages" },
  { label: "Experience", href: "#experience", category: "Pages" },
  { label: "Contact", href: "#contact", category: "Pages" },
  { label: "FAQ", href: "#faq", category: "Pages" },
  { label: "Tech Stack", href: "#techstack", category: "Pages" },
  { label: "Resume", href: "#resume", category: "Pages" },
  { label: "Blog", href: "/blog", category: "Pages" },
  { label: "View Resume", href: "/resume/Adelere Cv.pdf", category: "Actions" },
  { label: "Send Email", href: "mailto:adelerekehinde01@gmail.com", category: "Actions" },
  { label: "Call Phone", href: "tel:+2348142436225", category: "Actions" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const toggle = useCallback(() => {
    setOpen((o) => !o);
    setQuery("");
    setActiveIdx(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  useEffect(() => {
    const onCustom = () => toggle();
    window.addEventListener("openCommandPalette", onCustom);
    return () => window.removeEventListener("openCommandPalette", onCustom);
  }, [toggle]);

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()),
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter" && filtered[activeIdx]) {
      const item = filtered[activeIdx];
      if (item.href.startsWith("#")) {
        document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
      } else if (item.href.startsWith("mailto:") || item.href.startsWith("tel:") || item.href.startsWith("/")) {
        window.location.href = item.href;
      } else {
        window.open(item.href, "_blank");
      }
      setOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 pt-[15vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl glass-card"
          >
            <div className="flex items-center gap-3 border-b border-white/5 px-5 py-4">
              <Search size={16} className="text-foreground/30" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search pages, actions..."
                className="flex-1 bg-transparent text-sm text-foreground/80 outline-none placeholder:text-foreground/30"
              />
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-foreground/30 hover:text-foreground/60"
              >
                <X size={16} />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="p-4 text-center text-sm text-foreground/30">
                  No results found.
                </p>
              )}
              {filtered.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => {
                    if (item.href.startsWith("#")) {
                      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                    } else if (item.href.startsWith("mailto:") || item.href.startsWith("tel:") || item.href.startsWith("/")) {
                      window.location.href = item.href;
                    } else {
                      window.open(item.href, "_blank");
                    }
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${
                    i === activeIdx
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-foreground/60 hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-foreground/20">
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
