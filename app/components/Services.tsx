"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  Smartphone,
  Bot,
  Building2,
  LayoutDashboard,
  Code2,
  ShoppingCart,
  FileText,
  Palette,
  Briefcase,
  GraduationCap,
  Cross,
  Store,
} from "lucide-react";

const services = [
  { icon: Globe, title: "Website Development" },
  { icon: Smartphone, title: "Mobile App Development" },
  { icon: Bot, title: "AI Chatbots" },
  { icon: Building2, title: "SaaS Development" },
  { icon: LayoutDashboard, title: "Dashboard Development" },
  { icon: Code2, title: "API Development" },
  { icon: ShoppingCart, title: "E-commerce" },
  { icon: FileText, title: "Landing Pages" },
  { icon: Palette, title: "UI Implementation" },
  { icon: Briefcase, title: "Portfolio Websites" },
  { icon: GraduationCap, title: "School Portals" },
  { icon: Cross, title: "Church Websites" },
  { icon: Store, title: "Business Websites" },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding relative px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              What I Do
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Services</span>
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="glass-card group flex flex-col items-center gap-3 p-6 text-center"
              >
                <div className="rounded-lg bg-blue-500/10 p-3 transition-colors group-hover:bg-blue-500/20">
                  <service.icon className="h-6 w-6 text-blue-400" />
                </div>
                <span className="text-sm font-medium text-foreground/80">
                  {service.title}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
