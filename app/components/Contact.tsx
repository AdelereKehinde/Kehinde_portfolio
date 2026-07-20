"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, Phone, MapPin, Check, Loader2 } from "lucide-react";
import { sendEmail } from "@/app/actions/sendEmail";

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const result = await sendEmail(formData);
    if (result.success) {
      setStatus("success");
      setMessage("Message sent successfully! I'll get back to you soon.");
      formRef.current?.reset();
    } else {
      setStatus("error");
      setMessage(result.error || "Something went wrong. Please try again.");
    }
    setTimeout(() => setStatus("idle"), 5000);
  }

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-500/5 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 text-center">
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
              Get In Touch
            </span>
          </div>
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Let&apos;s Work{" "}
            <span className="gradient-text">Together</span>
          </h2>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="glass-card relative overflow-hidden rounded-[28px] border border-white/10 p-5 sm:p-6 lg:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.24),_transparent_45%)]" />
                <div className="relative space-y-6">
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-blue-400">
                      Available for new projects
                    </span>
                    <h3 className="text-2xl font-semibold sm:text-3xl">
                      Let&apos;s build something remarkable together.
                    </h3>
                    <p className="max-w-xl text-sm leading-7 text-foreground/60 sm:text-base">
                      Whether you need a polished product, a fast MVP, or a full-scale digital solution, I&apos;d love to hear about it.
                    </p>
                  </div>

                  <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                    <a
                      href="mailto:adelerekehinde01@gmail.com"
                      className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-blue-400/30 hover:bg-blue-500/10"
                    >
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                        <Mail className="h-5 w-5" />
                      </div>
                      <p className="text-xs uppercase tracking-[0.24em] text-foreground/40">Email</p>
                      <p className="mt-1 text-sm font-medium text-foreground/80 group-hover:text-blue-400">
                        adelerekehinde01@gmail.com
                      </p>
                    </a>
                    <a
                      href="tel:+2348142436225"
                      className="group rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-blue-400/30 hover:bg-blue-500/10"
                    >
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                        <Phone className="h-5 w-5" />
                      </div>
                      <p className="text-xs uppercase tracking-[0.24em] text-foreground/40">Phone</p>
                      <p className="mt-1 text-sm font-medium text-foreground/80 group-hover:text-purple-400">
                        +234 814 243 6225
                      </p>
                    </a>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm text-foreground/70">
                      <MapPin className="h-4 w-4 text-blue-400" />
                      <span>Based in Nigeria, available worldwide</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a href="https://github.com/AdelereKehinde" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 text-foreground/60 transition-colors hover:text-blue-400">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                      </a>
                      <a href="https://ng.linkedin.com/kehinde-adelere22b7133a8" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 text-foreground/60 transition-colors hover:text-blue-400">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                      </a>
                      <a href="https://twitter.com/AdelereK67083" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 text-foreground/60 transition-colors hover:text-blue-400">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                      </a>
                      <a href="https://medium.com/@adelerekehinde2" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 text-foreground/60 transition-colors hover:text-blue-400">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24V3H0zm6.8 14.3c0 .6-.5 1.1-1.1 1.1-.3 0-.6-.1-.8-.4l-3.2-4V8.8l4.3 5.2c.4.5.8 1.2.8 2v1.3zm3.3-1.4c0 .7-.6 1.2-1.2 1.2s-1.2-.5-1.2-1.2V8.8c0-.7.6-1.2 1.2-1.2s1.2.5 1.2 1.2v5.1zm8.4 1.4c0 .7-.6 1.2-1.2 1.2-.4 0-.7-.2-1-.5l-5.5-7.5v6.7c0 .6-.5 1.1-1.1 1.1-.6 0-1.1-.5-1.1-1.1V8.8c0-.7.5-1.2 1.1-1.2.4 0 .8.2 1 .5l5.5 7.5V8.8c0-.6.5-1.1 1.1-1.1s1.1.5 1.1 1.1v6.6h.1z" /></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <form ref={formRef} onSubmit={handleSubmit} className="glass-card relative overflow-hidden rounded-[28px] border border-white/10 p-5 sm:p-6 lg:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.18),_transparent_35%)]" />
                <div className="relative space-y-4">
                  <div className="mb-2">
                    <p className="text-xs uppercase tracking-[0.25em] text-blue-400">Send a message</p>
                    <h3 className="mt-1 text-xl font-semibold">Start a conversation</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground/60">
                      Share your idea and I&apos;ll get back to you with a thoughtful response.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <label className="mb-1 block text-xs uppercase tracking-[0.24em] text-foreground/40">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground/80 outline-none transition-all placeholder:text-foreground/20 focus:border-blue-400/40 focus:bg-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="mb-1 block text-xs uppercase tracking-[0.24em] text-foreground/40">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground/80 outline-none transition-all placeholder:text-foreground/20 focus:border-blue-400/40 focus:bg-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="mb-1 block text-xs uppercase tracking-[0.24em] text-foreground/40">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground/80 outline-none transition-all placeholder:text-foreground/20 focus:border-blue-400/40 focus:bg-white/10"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : status === "success" ? (
                      <Check size={16} />
                    ) : (
                      <Send size={16} />
                    )}
                    {status === "loading"
                      ? "Sending..."
                      : status === "success"
                      ? "Sent!"
                      : "Send Message"}
                  </button>
                  {message && (
                    <div
                      className={`rounded-2xl border px-4 py-3 text-center text-sm ${
                        status === "success"
                          ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-400"
                          : "border-red-400/20 bg-red-500/10 text-red-400"
                      }`}
                    >
                      {message}
                    </div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
