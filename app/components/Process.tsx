"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Search,
  PenTool,
  Palette,
  Code2,
  TestTube,
  Rocket,
  Wrench,
} from "lucide-react";

const steps = [
  { icon: Search, title: "Discovery", desc: "Understanding your vision, goals, and requirements" },
  { icon: PenTool, title: "Planning", desc: "Architecture design, tech stack, and project roadmap" },
  { icon: Palette, title: "Design", desc: "Wireframes, prototypes, and visual design" },
  { icon: Code2, title: "Development", desc: "Writing clean, scalable, and maintainable code" },
  { icon: TestTube, title: "Testing", desc: "Rigorous testing for quality and performance" },
  { icon: Rocket, title: "Deployment", desc: "Launch to production with CI/CD pipelines" },
  { icon: Wrench, title: "Maintenance", desc: "Ongoing support, updates, and improvements" },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              How I Work
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Process</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="glass-card group relative p-6"
              >
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <step.icon className="mb-3 h-6 w-6 text-blue-400" />
                <h3 className="mb-2 text-base font-semibold">{step.title}</h3>
                <p className="text-sm text-foreground/50">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
