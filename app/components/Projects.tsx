"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const projects = [
  {
    title: "Handled",
    description:
      "A decision-making application designed for users with ADHD challenges. Built with React Native, FastAPI, and Next.js.",
    image: "/handled.PNG",
    tags: ["React Native", "FastAPI", "Next.js", "PostgreSQL"],
    live: "https://handleds.vercel.app",
    github: "https://github.com/HandledFounder/Handled-app",
    challenges:
      "Building an intuitive UX for users with attention difficulties required careful research and accessibility-first design.",
    solutions:
      "Implemented guided workflows, minimalist UI, and smart reminders to reduce cognitive load.",
    features: [
      "Guided Decision Workflows",
      "Smart Reminders",
      "Progress Tracking",
      "Minimalist UI",
    ],
  },
  {
    title: "Crypto App",
    description:
      "A cryptocurrency trading platform for buying and selling crypto assets. Built with Flutter and Django REST Framework.",
    image: "/crypto.png",
    tags: ["Flutter", "Django REST", "PostgreSQL", "REST API"],
    github: "https://github.com/AdelereKehinde/CryptoTracker",
    challenges: "Real-time price updates and secure transaction handling.",
    solutions:
      "Used WebSocket connections for live data and implemented robust encryption.",
    features: ["Live Price Tracking", "Secure Transactions", "Portfolio Management"],
  },
  {
    title: "Sentinel X",
    description:
      "An AI desktop robot that answers questions via voice and recognizes people. Built with PyQt5, FastAPI, and OpenAI.",
    image: "/sentinel.png",
    tags: ["Python", "PyQt5", "FastAPI", "OpenAI"],
    github: "https://github.com/AdelereKehinde/Sentinel-X",
    challenges: "Voice recognition accuracy and real-time response generation.",
    solutions:
      "Integrated OpenAI Whisper for speech recognition and GPT for responses.",
    features: ["Voice Interaction", "AI Responses", "Person Recognition"],
  },
  {
    title: "Estate Management Admin Board",
    description:
      "A modern estate management admin dashboard for tracking properties, tenants, payments, and maintenance tasks. Built with Flask, HTML, CSS, and JavaScript.",
    image: "/estate.PNG",
    tags: ["Flask", "HTML", "CSS", "JavaScript"],
    live: "https://estate-management-gules.vercel.app",
    github: "https://github.com/AdelereKehinde/Estate-management-",
    challenges: "Handling large datasets and real-time result updates.",
    solutions: "Built efficient data processing with Flask and optimized queries.",
    features: ["Property Tracking", "Tenant Management", "Payment Oversight", "Maintenance Alerts"],
  },
  {
    title: "CampusOS",
    description:
      "A comprehensive campus app for payments, reading, trading, and messaging. Built with Next.js, Flutter, and Flask.",
    image: "/campus.PNG",
    tags: ["Next.js", "Flutter", "Flask", "PostgreSQL"],
    github: "https://github.com/CampusOS-Official/wefrontend",
    live: "https://campuxos.vercel.app",
    challenges: "Integrating multiple complex features into a unified experience.",
    solutions:
      "Modular architecture with separate services for each feature domain.",
    features: [
      "Campus Payments",
      "Reading Library",
      "Trading Platform",
      "Messaging",
    ],
  },
  {
    title: "PickEAT",
    description:
      "A food delivery application connecting users with local restaurants. Built with React Native, NestJS, and FastAPI.",
    image: "/pickeat.png",
    tags: ["React Native", "NestJS", "FastAPI", "PostgreSQL"],
    github: "https://github.com/AdelereKehinde/pickeat-frontend",
    challenges: "Real-time order tracking and payment integration.",
    solutions: "Used WebSockets for live tracking and secure payment gateways.",
    features: ["Restaurant Discovery", "Real-time Tracking", "In-app Payments"],
  },
  {
    title: "Church Website",
    description:
      "Official church website with ministry info, events, and sermons. Built with Vue.js and FastAPI.",
    image: "/church.png",
    tags: ["Vue.js", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/AdelereKehinde/FCCG_Church_Official_website",
    challenges: "Content management and sermon media organization.",
    solutions: "Built a custom CMS with media upload and management.",
    features: ["Sermon Library", "Event Calendar", "Ministry Pages"],
  },
  {
    title: "Code Collaborator Board",
    description:
      "Real-time collaborative code editing platform. Built with Vue.js and FastAPI.",
    image: "/home.PNG",
    tags: ["Vue.js", "FastAPI", "WebSocket", "PostgreSQL"],
    github: "https://github.com/AdelereKehinde/codeCollaborateBoard",
    challenges: "Real-time synchronization and conflict resolution.",
    solutions: "Implemented CRDT-based collaboration with WebSocket broadcasting.",
    features: ["Live Collaboration", "Code Editing", "Version History"],
  },
  {
    title: "Memora",
    description:
      "A real-time collaborative document editing platform. Built with Next.js and FastAPI.",
    image: "/memora.PNG",
    tags: ["Next.js", "FastAPI", "WebSocket", "PostgreSQL"],
    github: "https://github.com/AdelereKehinde/memora_website",
    live: "https://memora-one-omega.vercel.app",
    challenges: "Real-time document synchronization.",
    solutions: "Operational Transform with WebSocket-based collaboration.",
    features: ["Real-time Editing", "Document Sharing", "Version Control"],
  },
  {
    title: "E-commerce Website",
    description:
      "Full-featured e-commerce platform built with Flask.",
    image: "/ecommerce.png",
    tags: ["Flask", "HTML", "CSS", "JavaScript", "PostgreSQL"],
    github: "https://github.com/AdelereKehinde/e-commerce-website",
    challenges: "Shopping cart and checkout flow implementation.",
    solutions: "Session-based cart with secure checkout processing.",
    features: [
      "Product Catalog",
      "Shopping Cart",
      "Checkout System",
      "Admin Dashboard",
    ],
  },
];

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl glass-card p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full glass p-2 text-foreground/60 transition-colors hover:text-foreground"
        >
          <X size={18} />
        </button>

        <div className="relative mb-6 aspect-video overflow-hidden rounded-xl bg-slate-950/40">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain p-3"
          />
        </div>

        <h3 className="mb-2 text-2xl font-bold">{project.title}</h3>
        <p className="mb-4 text-sm text-foreground/60">{project.description}</p>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-4 space-y-3">
          <div>
            <h4 className="mb-1 text-sm font-semibold text-foreground/80">
              Challenges
            </h4>
            <p className="text-sm text-foreground/50">{project.challenges}</p>
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold text-foreground/80">
              Solutions
            </h4>
            <p className="text-sm text-foreground/50">{project.solutions}</p>
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold text-foreground/80">
              Features
            </h4>
            <ul className="list-inside list-disc text-sm text-foreground/50">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass border border-white/10 px-5 py-2.5 text-sm font-medium text-foreground/70 transition-all hover:border-blue-400/30"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Source Code
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/3 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              My Work
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => setSelected(project)}
                className="glass-card group cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-950/40">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-3 left-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
                      >
                        <ExternalLink size={14} className="text-white" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 text-white" />
                    </a>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
                  <p className="mb-3 line-clamp-2 text-sm text-foreground/50">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-500/8 px-2.5 py-0.5 text-[10px] text-blue-400"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] text-foreground/30">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
