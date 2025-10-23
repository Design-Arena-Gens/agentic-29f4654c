"use client";

import { motion } from "framer-motion";

const layers = [
  {
    gradient: "from-sky-400/40 via-fuchsia-400/30 to-transparent",
    size: "h-[60%] w-[60%]",
    top: "-15%",
    left: "-10%",
    delay: 0,
  },
  {
    gradient: "from-indigo-500/40 via-cyan-500/30 to-transparent",
    size: "h-[55%] w-[55%]",
    top: "35%",
    left: "45%",
    delay: 6,
  },
  {
    gradient: "from-purple-500/30 via-emerald-500/30 to-transparent",
    size: "h-[65%] w-[65%]",
    top: "10%",
    left: "20%",
    delay: 3,
  },
];

export default function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_55%)]" />
      {layers.map((layer, index) => (
        <motion.div
          key={`aurora-layer-${index}`}
          className={`absolute ${layer.size} rounded-full blur-[140px]`}
          style={{
            top: layer.top,
            left: layer.left,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 0.9, 1],
            x: [0, 40, -20, 0],
            y: [0, 20, 40, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
            delay: layer.delay,
          }}
        >
          <div
            className={`h-full w-full bg-gradient-to-br ${layer.gradient} opacity-80`}
          />
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(15,118,110,0.2),transparent_60%)]" />
    </div>
  );
}
