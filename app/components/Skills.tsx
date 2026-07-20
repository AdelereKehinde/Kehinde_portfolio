"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    name: "Frontend",
    color: "#3b82f6",
    skills: [
      { name: "Next.js", level: 95 },
      { name: "React", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "Vue JS", level: 75 },
      { name: "Nest JS", level: 78 },
      { name: "React Native", level: 85 },
    ],
  },
  {
    name: "Backend",
    color: "#8b5cf6",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Express", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "Supabase", level: 78 },
    ],
  },
  {
    name: "Mobile",
    color: "#06b6d4",
    skills: [
      { name: "Flutter", level: 82 },
      { name: "Dart", level: 80 },
      { name: "Android", level: 70 },
      { name: "React Native", level: 85 },
    ],
  },
  {
    name: "DevOps & AI",
    color: "#10b981",
    skills: [
      { name: "Docker", level: 72 },
      { name: "Vercel", level: 90 },
      { name: "GitHub Actions", level: 78 },
      { name: "OpenAI", level: 85 },
      { name: "Gemini", level: 80 },
      { name: "LangChain", level: 75 },
    ],
  },
];

function SkillBar({
  name,
  level,
  index,
  isInView,
  color,
}: {
  name: string;
  level: number;
  index: number;
  isInView: boolean;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm text-foreground/70">{name}</span>
        <span className="text-xs" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}dd)`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ delay: index * 0.05, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/3 to-blue-500/3 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Skills & Expertise
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Toolkit</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((category, ci) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: ci * 0.15, duration: 0.5 }}
                className="glass-card p-6"
              >
                <h3 className="mb-4 text-lg font-semibold" style={{ color: category.color }}>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs text-foreground/60"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {skill.name}
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={i}
                      isInView={isInView}
                      color={category.color}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
