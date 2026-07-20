"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Code, GitFork, Star } from "lucide-react";

const awards = [
  { icon: Code, title: "Open Source Contributor", desc: "Active contributions to multiple open-source projects" },
  { icon: Star, title: "Top Rated Developer", desc: "Consistently delivering high-quality software solutions" },
  { icon: GitFork, title: "Innovation Award", desc: "Building creative solutions for real-world problems" },
  { icon: Trophy, title: "Hackathon Participant", desc: "Participated in coding competitions and hackathons" },
];

export default function Awards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Recognition
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Awards &{" "}
            <span className="gradient-text">Recognition</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card flex items-start gap-4 p-6"
              >
                <div className="rounded-lg bg-blue-500/10 p-3">
                  <award.icon className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold">{award.title}</h3>
                  <p className="text-sm text-foreground/50">{award.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
