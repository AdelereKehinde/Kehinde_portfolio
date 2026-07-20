"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Resume
            </span>
          </div>
          <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Resume</span>
          </h2>

          <div className="glass-card p-8 text-center">
            <FileText className="mx-auto mb-4 h-12 w-12 text-blue-400" />
            <p className="mb-2 text-lg font-semibold">Kehinde Adelere</p>
            <p className="mb-6 text-sm text-foreground/50">
              Full Stack Developer | Mobile Developer | AI Solutions Engineer
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/resume/Adelere Cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25"
              >
                <Eye size={16} />
                Preview Resume
              </a>
              <a
                href="/resume/Adelere Cv.pdf"
                download="Adelere-Cv.pdf"
                className="inline-flex items-center gap-2 rounded-full glass border border-white/10 px-6 py-3 text-sm font-medium text-foreground/70 transition-all hover:border-blue-400/30 hover:text-blue-400"
              >
                <Download size={16} />
                Download PDF
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
