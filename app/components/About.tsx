"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Smartphone, Brain, Globe } from "lucide-react";
import Image from "next/image";

const highlights = [
  { icon: Code, label: "Projects Completed", value: "30+" },
  { icon: Smartphone, label: "Mobile Apps", value: "15+" },
  { icon: Brain, label: "Business Solutions", value: "10+" },
  { icon: Globe, label: "Towns Served", value: "2" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" aria-labelledby="about-heading" className="section-padding relative px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              About Me
            </span>
          </div>
          <h2 id="about-heading" className="mb-6 text-center text-2xl font-bold sm:text-3xl lg:text-4xl">
            Passionate About{" "}
            <span className="gradient-text">Building Solutions</span>
          </h2>

          <div className="mx-auto mb-12 max-w-3xl text-center text-base text-foreground/60 sm:text-lg">
            <p className="mb-4">
              I&apos;m a Full Stack Developer with 4+ years of experience building
              modern web and mobile applications. My journey started with curiosity
              about how websites work, and evolved into a passion for creating
              digital solutions that make a real impact.
            </p>
            <p>
              I specialize in Next.js, React, React Native, Flutter, and FastAPI —
              building everything from responsive landing pages to complex
              AI-powered platforms. I love turning complex problems into simple,
              beautiful, and intuitive solutions.
            </p>
          </div>

          <div className="mx-auto mb-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="glass-card flex flex-col items-center gap-2 p-6 text-center"
              >
                <item.icon className="h-6 w-6 text-blue-400" />
                <span className="text-2xl font-bold gradient-text">{item.value}</span>
                <span className="text-xs text-foreground/50">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl glass-card">
            <div className="grid md:grid-cols-2">
              <div className="relative flex items-center justify-center p-6 sm:p-8">
                <div className="relative h-64 w-64 overflow-hidden rounded-full">
                  <Image
                    src="/portfolio.png"
                    alt="Kehinde Adelere"
                    fill
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <h3 className="mb-3 text-xl font-semibold">
                  What Makes Me Different?
                </h3>
                <ul className="space-y-3 text-sm text-foreground/60">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    Full-stack & mobile expertise across multiple frameworks
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    Focused on practical digital products that solve real problems
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    End-to-end ownership from idea to deployment
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    Clean code, performance optimization, and SEO best practices
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
