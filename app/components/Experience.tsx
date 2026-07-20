"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    company: "Bitmates Organization",
    role: "Full Stack & Mobile Developer",
    period: "2023 - Present",
    responsibilities: [
      "Built responsive web apps using Next.js, React, and Tailwind CSS",
      "Developed cross-platform mobile apps with Flutter",
      "Designed RESTful APIs with FastAPI",
      "Managed PostgreSQL, Supabase, and MongoDB databases",
      "Implemented authentication, RBAC, and secure backend services",
    ],
    tech: ["Next.js", "React", "Flutter", "FastAPI", "PostgreSQL", "TypeScript"],
  },
  {
    company: "Handled Limited",
    role: "Full Stack Developer",
    period: "2024 - Present",
    responsibilities: [
      "Built responsive UIs with modern frontend technologies",
      "Built secure backend APIs and business logic with FastAPI",
      "Integrated authentication and database systems",
      "Collaborated on mobile and web app features",
      "Improved performance, maintainability, and code quality",
    ],
    tech: ["Next.js", "Flutter", "FastAPI", "PostgreSQL", "JWT", "REST APIs"],
  },
  {
    company: "Jonyx",
    role: "Software Developer",
    period: "2023 - 2024",
    responsibilities: [
      "Developed frontend interfaces with React and Next.js",
      "Built backend services and REST APIs",
      "Integrated third-party APIs",
      "Fixed bugs and improved app performance",
      "Collaborated with designers and developers",
    ],
    tech: ["React", "Next.js", "FastAPI", "PostgreSQL", "Tailwind CSS"],
  },
  {
    company: "Goridar",
    role: "Software Developer",
    period: "2023 - 2024",
    responsibilities: [
      "Developed web application features",
      "Built and maintained backend APIs",
      "Managed database operations and optimization",
      "Implemented authentication and authorization",
      "Participated in debugging, testing, and deployment",
    ],
    tech: ["FastAPI", "React", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    company: "Bincom Dev Center",
    role: "Python Developer Intern",
    period: "2022 - 2023",
    responsibilities: [
      "Assisted in backend API development with Python",
      "Worked with databases and data models",
      "Participated in debugging and code reviews",
      "Learned industry best practices",
      "Collaborated on project tasks and feature implementation",
    ],
    tech: ["Python", "FastAPI", "Flask", "PostgreSQL", "REST APIs"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Experience
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Work <span className="gradient-text">Timeline</span>
          </h2>

          <div className="relative">
            <div className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-3 top-1.5 h-3 w-3 rounded-full border-2 border-blue-400 bg-background" />
                  <div className="glass-card p-6">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold">{exp.company}</h3>
                      <span className="text-xs text-blue-400">{exp.period}</span>
                    </div>
                    <p className="mb-3 text-sm text-foreground/60">{exp.role}</p>
                    <ul className="mb-4 space-y-1">
                      {exp.responsibilities.map((r, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm text-foreground/50"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-blue-500/8 px-2.5 py-0.5 text-[10px] text-blue-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
