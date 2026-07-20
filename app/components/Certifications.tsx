"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  {
    title: "Full Stack Development",
    issuer: "Self-Taught & Practical Experience",
    year: "2020 - Present",
  },
  {
    title: "Mobile App Development",
    issuer: "Flutter & React Native Projects",
    year: "2022 - Present",
  },
  {
    title: "AI & Machine Learning",
    issuer: "OpenAI, LangChain, RAG Systems",
    year: "2023 - Present",
  },
  {
    title: "Python Development",
    issuer: "FastAPI, Flask, Automation",
    year: "2021 - Present",
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Credentials
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Certifications &{" "}
            <span className="gradient-text">Achievements</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {certs.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card flex items-start gap-4 p-6"
              >
                <div className="rounded-lg bg-blue-500/10 p-3">
                  <Award className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold">{cert.title}</h3>
                  <p className="text-sm text-foreground/50">{cert.issuer}</p>
                  <span className="text-xs text-blue-400">{cert.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
