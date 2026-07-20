"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Users, Globe, Clock, GitBranch, Zap } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { icon: Code2, value: 50, suffix: "+", label: "Projects Completed" },
  { icon: Users, value: 20, suffix: "+", label: "Happy Clients" },
  { icon: Globe, value: 8, suffix: "+", label: "Countries Served" },
  { icon: Clock, value: 4, suffix: "+", label: "Years Experience" },
  { icon: GitBranch, value: 500, suffix: "K+", label: "Lines of Code" },
  { icon: Zap, value: 30, suffix: "+", label: "Technologies Used" },
];

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              By the Numbers
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Stats</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card flex flex-col items-center gap-3 p-8 text-center"
              >
                <stat.icon className="h-8 w-8 text-blue-400" />
                <span className="text-4xl font-bold gradient-text">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-sm text-foreground/50">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
