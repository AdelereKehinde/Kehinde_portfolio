"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
// GitHub icon removed - not exported from lucide-react

export default function GitHubStats() {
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
              Statistics
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            GitHub <span className="gradient-text">Stats</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass-card overflow-hidden"
            >
              <img
                src="https://github-readme-stats.vercel.app/api?username=AdelereKehinde&show_icons=true&count_private=true&hide_border=true&bg_color=0d111700&text_color=c9d1d9&icon_color=3b82f6&title_color=3b82f6"
                alt="GitHub Stats"
                className="h-auto w-full"
                loading="eager"
                decoding="async"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="glass-card overflow-hidden"
            >
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=AdelereKehinde&layout=compact&hide_border=true&bg_color=0d111700&text_color=c9d1d9&title_color=3b82f6"
                alt="Top Languages"
                className="h-auto w-full"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6"
          >
            <img
              src="https://github-readme-activity-graph.vercel.app/graph?username=AdelereKehinde&bg_color=0d111700&color=3b82f6&line=3b82f6&point=8b5cf6&area=true&hide_border=true"
              alt="Contribution Graph"
              className="h-auto w-full rounded-2xl glass-card"
              loading="eager"
              decoding="async"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
