"use client";

import { useRef, useState, createElement } from "react";
import { motion, useInView } from "framer-motion";
import { Search } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiVuedotjs,
  SiNestjs, SiCss, SiJavascript, SiHtml5, SiFastapi, SiNodedotjs,
  SiExpress, SiPostgresql, SiMongodb, SiSupabase, SiFlutter, SiDart,
  SiDocker, SiVercel, SiGithubactions, SiFirebase, SiFigma,
  SiGit, SiPython, SiFlask,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

const techIcons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Vue JS": SiVuedotjs,
  "Nest JS": SiNestjs,
  CSS: SiCss,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  "React Native": SiReact,
  FastAPI: SiFastapi,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  Flutter: SiFlutter,
  Dart: SiDart,
  Docker: SiDocker,
  Vercel: SiVercel,
  "GitHub Actions": SiGithubactions,
  OpenAI: RiOpenaiFill,
  Firebase: SiFirebase,
  Figma: SiFigma,
  Git: SiGit,
  Python: SiPython,
  Flask: SiFlask,
};

const allTechs = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Vue JS", category: "Frontend" },
  { name: "Nest JS", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Language" },
  { name: "HTML", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "FastAPI", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "Flutter", category: "Mobile" },
  { name: "Dart", category: "Language" },
  { name: "Docker", category: "DevOps" },
  { name: "Vercel", category: "DevOps" },
  { name: "GitHub Actions", category: "DevOps" },
  { name: "OpenAI", category: "AI" },
  { name: "Firebase", category: "Backend" },
  { name: "Figma", category: "Design" },
  { name: "Git", category: "DevOps" },
  { name: "Python", category: "Language" },
  { name: "Flask", category: "Backend" },
];

const categories = ["All", "Frontend", "Backend", "Mobile", "Database", "DevOps", "AI", "Language", "Design"];

const categoryColors: Record<string, string> = {
  Frontend: "#3b82f6",
  Backend: "#8b5cf6",
  Mobile: "#06b6d4",
  Database: "#10b981",
  DevOps: "#f59e0b",
  AI: "#ef4444",
  Language: "#ec4899",
  Design: "#14b8a6",
};

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = allTechs.filter(
    (t) =>
      (filter === "All" || t.category === filter) &&
      t.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section id="techstack" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Technologies
            </span>
          </div>
          <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">
            Tech <span className="gradient-text">Stack</span>
          </h2>

          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30"
              />
              <input
                type="text"
                placeholder="Search technologies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64 rounded-full glass px-9 py-2 text-sm text-foreground/80 outline-none placeholder:text-foreground/30 focus:border-blue-400/30"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
                    filter === cat
                      ? "bg-blue-500/20 text-blue-400"
                      : "glass text-foreground/50 hover:text-foreground/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
            {filtered.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.03, duration: 0.3 }}
                className="glass-card group flex flex-col items-center gap-2 p-4 text-center"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${categoryColors[tech.category]}15`,
                    color: categoryColors[tech.category],
                  }}
                >
                  {(() => {
                    const Icon = techIcons[tech.name];
                    return Icon ? createElement(Icon, { size: 24 }) : <span className="text-lg font-bold">{tech.name.charAt(0)}</span>;
                  })()}
                </div>
                <span className="text-[10px] text-foreground/40">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
