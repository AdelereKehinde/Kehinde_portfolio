"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Bitmates Team",
    role: "Technology Organization",
    content:
      "Kehinde is a highly skilled developer who delivers exceptional work. His ability to handle both frontend and backend with equal proficiency makes him a valuable asset to any team.",
    rating: 5,
    image: "/portfolio.png",
  },
  {
    name: "Handled Founder",
    role: "Startup Founder",
    content:
      "Working with Kehinde on the Handled app was a great experience. He understood our vision for helping users with ADHD and built an intuitive, accessible platform.",
    rating: 5,
    image: "/portfolio.png",
  },
  {
    name: "Church Project Client",
    role: "Church Administrator",
    content:
      "Kehinde built a beautiful, functional website for our church. He was professional, communicative, and delivered on time. Highly recommended for any web development project.",
    rating: 5,
    image: "/portfolio.png",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Testimonials
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            What People <span className="gradient-text">Say</span>
          </h2>

          <div className="glass-card relative p-8 text-center">
            <div className="relative mx-auto mb-6 h-20 w-20 overflow-hidden rounded-full">
              <Image
                src={testimonials[index].image}
                alt={testimonials[index].name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <p className="mb-6 text-base italic text-foreground/60">
              &ldquo;{testimonials[index].content}&rdquo;
            </p>
            <div className="mb-2 flex justify-center gap-1">
              {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <h4 className="font-semibold">{testimonials[index].name}</h4>
            <p className="text-sm text-foreground/50">{testimonials[index].role}</p>

            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={prev}
                className="rounded-full glass p-2 text-foreground/60 transition-colors hover:text-foreground"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="rounded-full glass p-2 text-foreground/60 transition-colors hover:text-foreground"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
