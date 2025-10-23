"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import AuroraBackground from "@/components/AuroraBackground";

const HeroCanvas = dynamic(() => import("@/components/HeroCanvas"), {
  ssr: false,
});

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerParent = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

type FeatureVisualType = "board" | "network" | "wave";

type Feature = {
  title: string;
  description: string;
  visual: FeatureVisualType;
  accent: string;
};

const features: Feature[] = [
  {
    title: "Adaptive Opening Trees",
    description:
      "Auto-build opening repertoires that expand when you’re ready and condense when you need focus.",
    visual: "board",
    accent: "from-sky-400/40 via-indigo-500/40 to-emerald-400/30",
  },
  {
    title: "Tactics Reinforcement Engine",
    description:
      "AI curates tactics that mirror your recent games, reinforcing weak patterns before they reappear.",
    visual: "network",
    accent: "from-purple-500/40 via-fuchsia-500/35 to-cyan-400/30",
  },
  {
    title: "Realtime Neural Coach",
    description:
      "Whisper-style commentary tracks your calculation voice and corrects blind spots without breaking flow.",
    visual: "wave",
    accent: "from-emerald-400/40 via-teal-400/40 to-blue-500/40",
  },
];

const modules = [
  {
    title: "Sense",
    tagline: "Profile openings by feel",
    description:
      "Real-time heatmaps reveal your comfort zones and risk pockets across every variation you explore.",
  },
  {
    title: "Encode",
    tagline: "Lock ideas into muscle memory",
    description:
      "Adaptive spaced repetition rebuilds lines as holographic scripts you can replay in seconds.",
  },
  {
    title: "Perform",
    tagline: "Rehearse against live engines",
    description:
      "Stage simulations pit you against AI sparring partners tuned to mimic your upcoming opponents.",
  },
];

const insights = [
  {
    label: "Memory Delta",
    value: "+42%",
    detail: "Retention boost in 3 weeks",
  },
  {
    label: "Pattern Closure",
    value: "18",
    detail: "Recurring blunders neutralized",
  },
  {
    label: "Prep Velocity",
    value: "4×",
    detail: "Faster repertoire coverage",
  },
];

const testimonials = [
  {
    quote:
      "Feels like a personal grandmaster living inside my prep—Chess Trainer AI surfaces exactly what I forget before I notice it.",
    name: "IM Sofia Calderón",
    title: "FIDE 2374 • Rapid Specialist",
  },
  {
    quote:
      "The spatial memory drills are unreal. Openings that once took hours to revisit now lock in after a single cinematic run-through.",
    name: "WGM Natalie Chen",
    title: "Chessable Author & Coach",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <AuroraBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto flex w-full max-w-6xl flex-col px-6 pb-24 pt-10 sm:px-8 lg:px-12">
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-3 shadow-[0_0_60px_0_rgba(56,189,248,0.25)] backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 text-xl font-semibold">
                ♞
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wide uppercase text-slate-300">
                  Chess Trainer AI
                </p>
                <p className="text-xs text-slate-400">
                  Neural openings, cinematic drills
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium text-slate-200">
              <a className="hidden text-slate-300/90 transition hover:text-white md:inline">
                Features
              </a>
              <a className="hidden text-slate-300/90 transition hover:text-white md:inline">
                Modules
              </a>
              <a className="hidden text-slate-300/90 transition hover:text-white md:inline">
                Insights
              </a>
              <button className="rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 px-5 py-2 font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition-transform hover:scale-[1.03]">
                Get Early Access
              </button>
            </div>
          </motion.nav>

          <div className="mt-16 grid items-center gap-12 lg:gap-20 xl:grid-cols-[1.1fr_minmax(0,1fr)]">
            <div className="space-y-10">
              <motion.section
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300 backdrop-blur">
                  Engineered for Elite Focus
                </span>
                <motion.h1
                  className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-[3.7rem]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                >
                  Master Chess Openings & Tactics —{" "}
                  <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-teal-300 bg-clip-text text-transparent">
                    Smarter, Faster, Forever.
                  </span>
                </motion.h1>
                <motion.p
                  className="max-w-xl text-lg leading-relaxed text-slate-300/90"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                >
                  AI-powered spaced repetition that helps you remember every move.
                  Experience cinematic memory drills, adaptive opening blueprints,
                  and neural guidance that evolves with your style.
                </motion.p>
              </motion.section>

              <motion.div
                className="flex flex-wrap gap-4 text-sm text-slate-300"
                variants={staggerParent}
                initial="hidden"
                animate="visible"
              >
                {[
                  {
                    title: "3D rehearsal rooms",
                    subtitle: "Feel every tactic in motion",
                  },
                  {
                    title: "Opponent cloning",
                    subtitle: "Clone your next rival’s prep",
                  },
                  {
                    title: "Adaptive tempo",
                    subtitle: "Practice accelerates on demand",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative min-w-[220px] flex-1 overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-4 shadow-[0_0_40px_rgba(59,130,246,0.25)] backdrop-blur"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
                    <div className="relative">
                      <p className="text-base font-semibold text-white/90">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="flex flex-col gap-4 sm:flex-row"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              >
                <button className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 px-8 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-indigo-500/40 transition-transform hover:scale-[1.03]">
                  Start Training Free
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-sm text-white transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
                <button className="rounded-full border border-white/30 px-8 py-3 text-base font-semibold text-slate-200 backdrop-blur transition hover:border-white/50 hover:bg-white/10">
                  Watch Experience Reel
                </button>
              </motion.div>
            </div>

            <motion.div
              className="relative aspect-square w-full rounded-[2.75rem] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-[1px] shadow-[0_30px_120px_-40px_rgba(34,211,238,0.75)]"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2.65rem] bg-slate-950/80 backdrop-blur-xl">
                <div className="absolute inset-x-8 top-8 z-10 flex items-center justify-between rounded-full border border-white/10 bg-slate-900/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 backdrop-blur">
                  <span>Live Rehearsal</span>
                  <span className="flex items-center gap-2 text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online
                  </span>
                </div>
                <div className="absolute right-6 top-24 z-10 flex flex-col gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-slate-300">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200/90">
                    4D Opening Map
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200/90">
                    Tactical Pulse
                  </span>
                </div>
                <HeroCanvas />
              </div>
            </motion.div>
          </div>
        </header>

        <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-32 px-6 pb-24 sm:px-8 lg:px-12">
          <motion.section
            id="features"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeIn}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Holistic Prep Stack
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  Build a mind palace for every opening you touch.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                Each card mirrors the environment you’ll train in—from living
                repertoire graphs to neural voice coaching—crafted to keep your
                senses immersed and your memory in orbit.
              </p>
            </div>

            <motion.div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {features.map((feature, index) => (
                <motion.article
                  key={feature.title}
                  variants={fadeIn}
                  transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-60`}
                  />
                  <div className="relative flex h-full flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-200/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg text-slate-100 shadow-inner">
                        ✦
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-200/80">
                      {feature.description}
                    </p>
                    <FeatureVisual type={feature.visual} />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            id="modules"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeIn}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="overflow-hidden rounded-[38px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-1 shadow-[0_40px_120px_-40px_rgba(129,140,248,0.6)] backdrop-blur-xl"
          >
            <div className="rounded-[34px] bg-slate-950/80 px-8 py-12 sm:px-12 sm:py-16">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Immersive Flightpath
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-white sm:max-w-xl sm:text-4xl">
                    Scroll through your prep like a cinematic storyboard.
                  </h2>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/70">
                  <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
                    ⟳ Sync Engine
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
                    ◉ VR Ready
                  </span>
                </div>
              </div>

              <motion.div
                className="mt-12 grid gap-10 lg:grid-cols-3"
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                {modules.map((module, index) => (
                  <motion.div
                    key={module.title}
                    variants={fadeIn}
                    transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200/90 backdrop-blur-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-50" />
                    <div className="relative flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between text-sm uppercase tracking-[0.28em] text-slate-400">
                        <span>{module.title}</span>
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-200/80">
                          Stage {index + 1}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold text-white">
                        {module.tagline}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-200/80">
                        {module.description}
                      </p>
                      <ModuleVisual index={index} />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.section>

          <motion.section
            id="insights"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeIn}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="grid gap-12 lg:grid-cols-[1.1fr_minmax(0,1fr)]"
          >
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                Cognitive Telemetry
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Track the invisible metrics behind your breakthroughs.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                Your training pulses through visual analytics that pulse alive with
                every rehearsal—from neural recall curves to moment-to-moment
                precision. This dashboard sample mirrors what you’ll see during live
                sessions.
              </p>
              <motion.div
                className="flex flex-wrap gap-4"
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                {insights.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    variants={fadeIn}
                    transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
                    className="min-w-[180px] flex-1 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                  >
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-300/80">{metric.detail}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 backdrop-blur-xl"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="absolute -top-24 right-6 h-48 w-48 rounded-full bg-sky-400/40 blur-3xl" />
              <div className="relative flex h-full flex-col gap-6 rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_20px_80px_rgba(99,102,241,0.35)] backdrop-blur-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                    Neural Recall Curve
                  </h3>
                  <span className="rounded-full border border-emerald-400/60 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Stabilized
                  </span>
                </div>
                <div className="relative h-48 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-indigo-500/20 via-slate-950/80 to-indigo-900/40">
                  <motion.svg
                    viewBox="0 0 400 200"
                    className="h-full w-full"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: "easeInOut" }}
                  >
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#c084fc" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 160 C90 40, 160 120, 220 70 C280 40, 330 90, 390 30"
                      stroke="url(#lineGradient)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="transparent"
                    />
                    <path
                      d="M10 170 C90 90, 160 140, 220 100 C280 80, 330 130, 390 80"
                      stroke="rgba(148,163,184,0.25)"
                      strokeWidth="1"
                      strokeDasharray="6 10"
                      fill="transparent"
                    />
                  </motion.svg>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      Tactical Retention
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">92%</p>
                    <p className="text-xs text-emerald-300">+13% this week</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      Opening Stability
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">87%</p>
                    <p className="text-xs text-sky-300">+3% since Monday</p>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-slate-200/70">
                  <span>Sync with Lichess • Chess.com</span>
                  <span className="flex items-center gap-2 text-slate-200">
                    Auto
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            id="voices"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-12 rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_40px_120px_-50px_rgba(45,212,191,0.5)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Trusted by elite minds
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  Voices from the frontlines of preparation.
                </h2>
              </div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-300">
                <span className="rounded-full border border-white/10 px-4 py-2">
                  Grandmasters
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  Coaches
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  Creators
                </span>
              </div>
            </div>

            <motion.div
              className="grid gap-6 md:grid-cols-2"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.blockquote
                  key={testimonial.name}
                  variants={fadeIn}
                  transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 }}
                  className="relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 text-slate-200/90 backdrop-blur-xl"
                >
                  <div className="absolute -top-16 right-0 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
                  <div className="relative">
                    <p className="text-lg leading-relaxed text-slate-50/90">
                      “{testimonial.quote}”
                    </p>
                  </div>
                  <div className="relative">
                    <p className="text-base font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                      {testimonial.title}
                    </p>
                  </div>
                </motion.blockquote>
              ))}
            </motion.div>
          </motion.section>
        </main>

        <motion.footer
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mt-24 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent px-6 pb-16 pt-12 sm:px-8 lg:px-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(14,165,233,0.25),transparent_65%)]" />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-[36px] border border-white/10 bg-white/5 p-10 text-slate-200 backdrop-blur-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Final Move
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Ready to rehearse your next masterpiece?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                  Join the closed beta to unlock cinematic openings, neural voice
                  coaching, and a prep environment born for the next generation of
                  chess athletes.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 px-8 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition-transform hover:scale-[1.04]">
                  Claim Beta Access
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-sm text-white transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
                <button className="rounded-full border border-white/30 px-8 py-3 text-base font-semibold text-slate-200 backdrop-blur transition hover:border-white/50 hover:bg-white/10">
                  View Release Notes
                </button>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  Headquarters
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Quantum Prep Lab, Reykjavik • Remote-first collective of GMs,
                  engineers, and neuroscientists.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  Integrations
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Lichess, Chess.com, Play Magnus, Study GPT, VR Rift.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  Contact
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  hello@chesstrainer.ai • Weekly drop-ins every Friday at 17:00 UTC.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.28em] text-slate-500 sm:flex-row">
              <span>© {new Date().getFullYear()} Chess Trainer AI</span>
              <div className="flex gap-6">
                <a className="transition hover:text-white">Privacy</a>
                <a className="transition hover:text-white">Terms</a>
                <a className="transition hover:text-white">Press Kit</a>
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}

function FeatureVisual({ type }: { type: FeatureVisualType }) {
  if (type === "board") {
    return (
      <div className="relative mt-auto h-40 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-3 shadow-inner">
        <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative grid h-full grid-cols-4 gap-1">
          {Array.from({ length: 16 }).map((_, idx) => (
            <div
              key={idx}
              className={`rounded-lg ${
                idx % 2 === (Math.floor(idx / 4) % 2)
                  ? "bg-slate-800/90"
                  : "bg-white/20"
              }`}
            />
          ))}
          <div className="absolute right-2 top-2 flex flex-col gap-2">
            <span className="rounded-full bg-gradient-to-br from-emerald-400/80 via-teal-400/70 to-sky-400/80 px-2 py-1 text-[0.6rem] font-semibold text-slate-950">
              Launch
            </span>
            <span className="rounded-full bg-gradient-to-br from-purple-500/80 via-fuchsia-500/70 to-sky-500/80 px-2 py-1 text-[0.6rem] font-semibold text-slate-950">
              Defense
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "network") {
    return (
      <div className="relative mt-auto h-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-900/80 via-slate-950/80 to-slate-900/80 p-4 shadow-inner">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(236,72,153,0.35),transparent_55%)]" />
        <svg viewBox="0 0 180 140" className="relative h-full w-full">
          <defs>
            <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {[
            [20, 60, 80, 40],
            [80, 40, 120, 70],
            [120, 70, 160, 35],
            [80, 40, 60, 100],
            [60, 100, 130, 110],
          ].map((line, idx) => (
            <motion.line
              key={idx}
              x1={line[0]}
              y1={line[1]}
              x2={line[2]}
              y2={line[3]}
              stroke="url(#linkGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
            />
          ))}
          {[20, 80, 60, 130, 160].map((cx, idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={[60, 40, 100, 110, 35][idx]}
              r={[10, 12, 9, 8, 10][idx]}
              fill="#ffffff08"
              stroke="url(#linkGradient)"
              strokeWidth="2"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative mt-auto h-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-tr from-teal-900/80 via-slate-950/80 to-slate-900/80 p-4 shadow-inner">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(52,211,153,0.35),transparent_55%)]" />
      <svg viewBox="0 0 180 140" className="relative h-full w-full">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {[0, 12, 24].map((offset, idx) => (
          <motion.path
            key={idx}
            d={`M0 ${90 - offset} C40 ${70 - offset}, 80 ${110 - offset}, 120 ${
              70 - offset
            } C150 ${50 - offset}, 180 ${80 - offset}, 220 ${60 - offset}`}
            stroke="url(#waveGradient)"
            strokeWidth={idx === 0 ? 5 : 2}
            strokeLinecap="round"
            strokeOpacity={idx === 0 ? 0.9 : 0.4}
            fill="transparent"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: idx * 0.1 }}
          />
        ))}
      </svg>
      <div className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.32em] text-slate-200">
        Vocal Neural Sync
      </div>
    </div>
  );
}

function ModuleVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="relative mt-auto h-32 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-transparent p-3 shadow-inner">
        <div className="relative grid h-full grid-cols-5 gap-1 text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
          {["Najdorf", "Catalan", "Berlin", "Nimzo", "French"].map((opening, idx) => (
            <span
              key={opening}
              className={`flex items-center justify-center rounded-lg border border-white/5 py-2 ${
                idx === 2 ? "bg-sky-500/30 text-white" : "bg-white/5"
              }`}
            >
              {opening.split(" ")[0]}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-6 bottom-4 h-1 rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400">
          <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-white text-xs font-semibold text-slate-900 shadow-lg shadow-sky-500/40">
            ●
          </span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative mt-auto h-32 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-transparent p-3 shadow-inner">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.3),transparent_55%)]" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
            <span>Drill Speed</span>
            <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-emerald-200">
              Smooth
            </span>
          </div>
          <motion.div
            className="flex items-end gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {[40, 70, 55, 90, 65].map((height, idx) => (
              <div
                key={idx}
                className="relative flex-1 rounded-full bg-white/10"
                style={{ height }}
              >
                <div
                  className={`absolute bottom-0 w-full rounded-full ${
                    idx === 3
                      ? "bg-gradient-to-t from-fuchsia-400 via-purple-400 to-sky-400"
                      : "bg-white/20"
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-auto h-32 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent p-3 shadow-inner">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(45,212,191,0.35),transparent_55%)]" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.28em] text-slate-400">
          <span>Engine Persona</span>
          <span className="rounded-full border border-white/10 bg-white/10 px-2 py-1 text-white">
            Opponent X
          </span>
        </div>
        <div className="grid grid-cols-6 gap-1">
          {["1.e4", "c5", "Nf3", "d6", "d4", "cxd4"].map((move, idx) => (
            <span
              key={move}
              className={`rounded-lg border border-white/10 px-2 py-1 text-[0.65rem] font-semibold ${
                idx >= 4
                  ? "bg-gradient-to-r from-sky-400/40 to-emerald-400/40 text-white"
                  : "bg-white/5 text-slate-300"
              }`}
            >
              {move}
            </span>
          ))}
        </div>
        <motion.div
          className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.28em] text-emerald-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span>Simulation Ready</span>
          <span className="flex items-center gap-1">
            98% Sync
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </motion.div>
      </div>
    </div>
  );
}
