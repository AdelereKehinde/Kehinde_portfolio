"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar } from "lucide-react";

export default function CTA() {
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
          className="holographic relative overflow-hidden rounded-2xl p-8 text-center sm:p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 pointer-events-none" />

          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Have an Amazing Idea?
            </h2>
            <p className="mb-8 text-lg text-foreground/60">
              Let&apos;s build it together. Turn your vision into reality.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25"
            >
              <Calendar size={16} />
              Book a Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
