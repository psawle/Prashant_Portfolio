"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Download, Globe, Link2, Mail, MessageCircle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCursorGlow } from "@/hooks/use-cursor-glow";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { experiences, navItems, projects, skillGroups } from "@/lib/site-data";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";

const stats = [
  { label: "Enterprise Products", value: "8+" },
  { label: "Global Client Regions", value: "3" },
  { label: "Years of Experience", value: "3+" },
];

const floatingSnippets = [
  "React + Next.js Architecture",
  "Design System Consistency",
  "Fintech Workflow UI",
  "Animation With Purpose",
];

export const PortfolioPage = () => {
  useCursorGlow();
  useGsapReveal();
  const [formState, setFormState] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const backendUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
  const ctaRowRef = useRef<HTMLDivElement | null>(null);

  const typedWords = useMemo(
    () => ["Frontend Systems", "MERN Products", "Enterprise Experiences", "Scalable UIs"],
    []
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % typedWords.length);
    }, 1900);
    return () => window.clearInterval(id);
  }, [typedWords]);

  useEffect(() => {
    if (!ctaRowRef.current) return;
    const buttons = Array.from(
      ctaRowRef.current.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>("[data-magnetic]")
    );
    const cleanups: Array<() => void> = [];

    buttons.forEach((button) => {
      const xTo = gsap.quickTo(button, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(button, "y", { duration: 0.35, ease: "power3.out" });

      const onMove = (event: Event) => {
        if (!(event instanceof MouseEvent)) return;
        const rect = button.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        xTo(x * 0.22);
        yTo(y * 0.22);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      button.addEventListener("mousemove", onMove);
      button.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        button.removeEventListener("mousemove", onMove);
        button.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("Message sent. I will get back to you soon.");
      setFormState({ name: "", email: "", company: "", message: "" });
    } catch {
      setStatus("Unable to submit right now. Please email directly at psawle4@gmail.com.");
    }
  };

  return (
    <div className="relative overflow-x-clip bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_var(--cursor-x,50%)_var(--cursor-y,50%),rgba(34,211,238,0.12),transparent_35%)]" />
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="text-sm font-semibold tracking-[0.2em] text-cyan-300">PRASHANT SAWLE</a>
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">{item.label}</a>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-14 sm:px-6 lg:gap-28">
        <section id="hero" className="relative min-h-[88vh] pt-12">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.09)_1px,transparent_1px)] bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_35%,#000_62%,transparent_100%)]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pointer-events-none absolute right-0 top-16 -z-10 hidden h-[24rem] w-[24rem] lg:block"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 34, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-cyan-300/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute inset-7 rounded-full border border-indigo-300/30"
            />
            <div className="absolute inset-12 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.45),rgba(14,116,144,0.06)_68%)] blur-[1px]" />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-cyan-300">
            Frontend Engineer / MERN Developer
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Building Frontend Systems That Power Real Businesses Globally.
          </motion.h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
            MERN / Frontend Engineer with experience in fintech, compliance systems, enterprise apps, and scalable user experiences.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm text-cyan-200">
            {typedWords.map((word) => <span key={word} className="rounded-full border border-cyan-300/30 px-3 py-1">{word}</span>)}
          </div>
          <div className="mt-4 min-h-9 text-base font-medium text-cyan-300">
            Building now:{" "}
            <motion.span
              key={typedWords[wordIndex]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="inline-block"
            >
              {typedWords[wordIndex]}
            </motion.span>
          </div>
          <div ref={ctaRowRef} className="mt-10 flex flex-wrap gap-4">
            <div data-magnetic>
              <Button size="lg" onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>View Projects <ArrowRight className="h-4 w-4" /></Button>
            </div>
            <a data-magnetic href="/resume/prashant-sawle-resume.pdf" download><Button size="lg" variant="outline"><Download className="h-4 w-4" />Download Resume</Button></a>
            <a data-magnetic href="#contact"><Button size="lg" variant="ghost">Hire Me</Button></a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {floatingSnippets.map((snippet, idx) => (
              <motion.span
                key={snippet}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 + idx * 0.08 }}
                className="rounded-full border border-slate-300/70 bg-white/80 px-3 py-1 text-xs text-slate-700 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                {snippet}
              </motion.span>
            ))}
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl border border-slate-300/70 bg-white/80 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-2xl font-semibold text-cyan-300">{item.value}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="about" data-reveal className="space-y-4">
          <h2 className="text-3xl font-semibold">About</h2>
          <p className="max-w-4xl text-slate-600 dark:text-slate-300">I started as a frontend enthusiast and evolved into a product-focused engineer trusted with real enterprise systems. I have delivered products for clients across Australia, South Africa, and India, translating business complexity into elegant, performant user experiences.</p>
        </section>

        <section id="experience" data-reveal className="space-y-6">
          <h2 className="text-3xl font-semibold">Experience Timeline</h2>
          <div className="space-y-5 border-l border-slate-300/80 pl-6 dark:border-white/20">
            {experiences.map((exp, idx) => (
              <motion.article
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                key={exp.company}
                className="rounded-2xl border border-slate-300/70 bg-white/80 p-5 dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-sm text-cyan-300">{exp.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{exp.company}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{exp.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.highlights.map((point) => <li key={point} className="rounded-full bg-slate-200 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">{point}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" data-reveal className="space-y-6">
          <h2 className="text-3xl font-semibold">Featured Projects</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="rounded-2xl border border-slate-300/70 bg-white/85 p-5 shadow-xl transition hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:hover:bg-white/[0.08]"
              >
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Challenge solved: {project.challenges}</p>
                <ul className="mt-3 space-y-1 text-sm text-cyan-200">
                  {project.features.map((f) => <li key={f}>- {f}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => <span key={t} className="rounded-full border border-cyan-200/30 px-2 py-1 text-xs">{t}</span>)}
                </div>
                <div className="mt-4 flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <a href="#" aria-label="Live Demo" className="hover:text-slate-950 dark:hover:text-white">Live Demo</a>
                  <a href="#" aria-label="Case Study" className="hover:text-slate-950 dark:hover:text-white">Case Study</a>
                  <a href="#" aria-label="GitHub" className="hover:text-slate-950 dark:hover:text-white">GitHub</a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" data-reveal className="space-y-5">
          <h2 className="text-3xl font-semibold">Skills</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <motion.div
                key={group.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-slate-300/70 bg-white/80 p-5 transition hover:border-cyan-300/50 dark:border-white/10 dark:bg-white/5"
              >
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" data-reveal className="rounded-3xl border border-slate-300/70 bg-white/85 p-6 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-3xl font-semibold">Let&apos;s Build Something Great Together.</h2>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">I build real products, take ownership, understand business workflows, and balance UI quality with engineering depth.</p>
          <form onSubmit={onSubmit} className="mt-6 grid gap-3 sm:grid-cols-2">
            <input aria-label="Name" required value={formState.name} onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))} placeholder="Your name" className="rounded-xl border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400" />
            <input aria-label="Email" required type="email" value={formState.email} onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))} placeholder="Your email" className="rounded-xl border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400" />
            <input aria-label="Company" value={formState.company} onChange={(e) => setFormState((s) => ({ ...s, company: e.target.value }))} placeholder="Company (optional)" className="rounded-xl border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 sm:col-span-2" />
            <textarea aria-label="Message" required value={formState.message} onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))} placeholder="Tell me what you are building..." className="min-h-32 rounded-xl border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 sm:col-span-2" />
            <Button type="submit" className="sm:col-span-2">Send Message</Button>
          </form>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{status}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
            <a href="mailto:psawle4@gmail.com" className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white"><Mail className="h-4 w-4" />psawle4@gmail.com</a>
            <a href="https://linkedin.com/in/prashantsawle" className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white"><Link2 className="h-4 w-4" />LinkedIn</a>
            <a href="https://github.com/" className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white"><Globe className="h-4 w-4" />GitHub</a>
            <a href="https://wa.me/919999999999" className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white"><MessageCircle className="h-4 w-4" />WhatsApp</a>
          </div>
        </section>
      </main>
    </div>
  );
};
