import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const stats = [
  {
    value: 3,
    label: "video calls",
    gradient: "from-[#7c3aed] to-[#4c1d95]",
    glow: "rgba(124,58,237,0.35)",
    accent: "#a78bfa",
    symbol: "◎",
    display: null,
  },
  {
    value: 2,
    label: "voice notes",
    gradient: "from-[#1db954] to-[#0f7a35]",
    glow: "rgba(29,185,84,0.35)",
    accent: "#1db954",
    symbol: "◈",
    display: null,
  },
  {
    value: 1,
    label: "cafe working sessions",
    gradient: "from-[#f97316] to-[#7c2d12]",
    glow: "rgba(249,115,22,0.35)",
    accent: "#fb923c",
    symbol: "ꞷ",
    display: null,
  },
  {
    value: 0,
    label: "movies watched together",
    gradient: "from-[#ec4899] to-[#701a75]",
    glow: "rgba(236,72,153,0.35)",
    accent: "#f9a8d4",
    symbol: "→",
    display: null,
  },
];

function Counter({
  value,
  isActive,
  isInfinity,
  accent,
}: {
  value: number;
  isActive: boolean;
  isInfinity?: boolean;
  accent: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCount(0);
      return;
    }
    if (isInfinity) return;

    let current = 0;
    const end = value;
    const duration = 1800;
    const steps = 40;
    const increment = Math.ceil(end / steps);
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isActive, isInfinity]);

  return (
    <span style={{ fontFamily: "'Space Grotesk', sans-serif", color: accent }}>
      {isInfinity ? "∞" : count}
    </span>
  );
}

export function Slide5Numbers({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative bg-[#050505] overflow-hidden snap-start cursor-pointer px-5"
      onClick={onNext}
    >
      {/* Background ambient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-green-500/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-pink-500/5 blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <p className="text-white/40 text-xs tracking-[0.25em] uppercase font-sans mb-1">
          The numbers don't lie
        </p>
        <h2
          className="text-3xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          This Year In Stats
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="relative rounded-2xl overflow-hidden"
            style={{ minHeight: "130px" }}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.55, delay: 0.4 + index * 0.15 }}
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-90`} />

            {/* Ghost symbol watermark */}
            <div
              className="absolute bottom-0 right-2 select-none pointer-events-none font-bold leading-none"
              style={{
                fontSize: "72px",
                color: "rgba(255,255,255,0.08)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {stat.symbol}
            </div>

            {/* Top shine */}
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${stat.accent}80, transparent)` }}
            />

            {/* Dot grid texture */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)`,
                backgroundSize: "12px 12px",
              }}
            />

            {/* Outer glow */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: `inset 0 0 20px ${stat.glow}` }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-between h-full p-4" style={{ minHeight: "130px" }}>
              <div
                className="text-4xl font-bold leading-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Counter
                  value={stat.value}
                  isActive={isActive}
                  isInfinity={stat.isInfinity}
                  accent="#fff"
                />
              </div>
              <p className="text-white/80 text-xs leading-tight font-sans font-medium mt-2">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="mt-6 text-white/35 text-sm font-sans italic text-center"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
      >
        We gotta pump up these numbers, period 😭
      </motion.p>
    </div>
  );
}
