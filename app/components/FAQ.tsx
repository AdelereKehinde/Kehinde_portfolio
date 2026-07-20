"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How much do you charge?",
    a: "My rates vary depending on project complexity, scope, and timeline. I offer competitive pricing for web development, mobile apps, and AI solutions. Contact me with your project details for a custom quote.",
  },
  {
    q: "How long does development take?",
    a: "Timeline depends on project scope. A simple landing page can take 1-2 weeks, while a full-featured web/mobile app may take 4-12 weeks. I'll provide a clear timeline after understanding your requirements.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes, I work remotely and have experience collaborating with teams and clients across different time zones. I use modern tools for communication, project management, and version control.",
  },
  {
    q: "What technologies do you use?",
    a: "I primarily use Next.js, React, TypeScript, and Tailwind CSS for web; Flutter and React Native for mobile; and FastAPI, Node.js, and PostgreSQL for backend. I'm always learning and adapting to the best tools for each project.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes, I offer maintenance and support packages after launch to ensure your application runs smoothly, stays updated, and continues to meet your needs.",
  },
  {
    q: "Can you work with my existing team?",
    a: "Absolutely. I'm experienced in collaborating with existing teams, integrating into your workflow, and following your established practices and code standards.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              FAQ
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="text-sm font-medium text-foreground/80">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-foreground/30 transition-transform ${
                      open === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: open === i ? "auto" : 0,
                    opacity: open === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-white/5 px-5 pb-5 pt-3 text-sm text-foreground/50">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
