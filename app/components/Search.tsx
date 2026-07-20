"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon, X, ExternalLink } from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const searchableItems = [
  { title: "Handled App", type: "Project", href: "#projects", github: "https://github.com/HandledFounder/Handled-app" },
  { title: "Crypto App", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/CryptoTracker" },
  { title: "Sentinel X", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/Sentinel-X" },
  { title: "CampusOS", type: "Project", href: "#projects", github: "https://github.com/CampusOS-Official/wefrontend" },
  { title: "PickEAT", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/pickeat-frontend" },
  { title: "Church Website", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/FCCG_Church_Official_website" },
  { title: "Memora", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/memora_website" },
  { title: "E-commerce Website", type: "Project", href: "#projects", github: "https://github.com/AdelereKehinde/e-commerce-website" },
  { title: "About Me", type: "Page", href: "#about" },
  { title: "Skills", type: "Page", href: "#skills" },
  { title: "Services", type: "Page", href: "#services" },
  { title: "Experience", type: "Page", href: "#experience" },
  { title: "Tech Stack", type: "Page", href: "#techstack" },
  { title: "Blog", type: "Page", href: "/blog" },
  { title: "Contact", type: "Page", href: "#contact" },
];

export default function Search() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = query
    ? searchableItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.type.toLowerCase().includes(query.toLowerCase()),
      )
    : searchableItems;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full glass p-2 text-foreground/50 transition-colors hover:text-blue-400"
      >
        <SearchIcon size={16} />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-0 top-full mt-2 w-[min(88vw,20rem)] overflow-hidden rounded-2xl glass-card sm:w-80"
        >
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <SearchIcon size={14} className="text-foreground/30" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="flex-1 bg-transparent text-sm text-foreground/80 outline-none placeholder:text-foreground/30"
            />
            <button
              onClick={() => setOpen(false)}
              className="text-foreground/30 hover:text-foreground/60"
            >
              <X size={14} />
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto p-2">
            {filtered.length === 0 && (
              <p className="p-3 text-center text-xs text-foreground/30">
                No results found.
              </p>
            )}
            {filtered.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-foreground/60 transition-colors hover:bg-white/5"
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex-1"
                >
                  <span>{item.title}</span>
                  <span className="ml-2 text-[10px] text-blue-400">{item.type}</span>
                </a>
                <div className="flex gap-1">
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-foreground/30 hover:text-blue-400"
                    >
                      <GitHubIcon className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-foreground/30 hover:text-blue-400"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
