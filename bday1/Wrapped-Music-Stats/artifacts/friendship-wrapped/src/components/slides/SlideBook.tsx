import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const steamPaths = [
  { x: 0,   delay: 0,    dur: 2.8 },
  { x: -8,  delay: 0.6,  dur: 3.2 },
  { x: 8,   delay: 1.1,  dur: 2.6 },
];

export function SlideBook({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{
        background:
          "radial-gradient(ellipse at 50% 80%, #3b1a06 0%, #1a0c04 40%, #080401 100%)",
      }}
      onClick={onNext}
    >
      {/* Warm ambient glow from the cup */}
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full bg-amber-700/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-40 h-24 rounded-full bg-orange-400/10 blur-2xl pointer-events-none" />

      {/* Floating dust / café particles */}
      {isActive &&
        Array.from({ length: 14 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: i % 3 === 0 ? "2px" : "1px",
              height: i % 3 === 0 ? "2px" : "1px",
              background: `rgba(251,191,36,${0.15 + (i % 4) * 0.07})`,
              left: `${10 + (i * 6.5) % 80}%`,
              bottom: `${15 + (i * 8) % 50}%`,
            }}
            animate={{
              y: [0, -(30 + (i % 4) * 20)],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3.5 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeOut",
            }}
          />
        ))}

      {/* Main content column */}
      <div className="relative z-10 flex flex-col items-center px-8 w-full max-w-sm">

        {/* Coffee cup SVG */}
        <motion.div
          className="relative mb-6"
          initial={{ opacity: 0, y: 30, scale: 0.85 }}
          animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.85 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          {/* Steam wisps */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-3">
            {steamPaths.map((s, i) => (
              <motion.div
                key={i}
                className="rounded-full"
                style={{
                  width: "3px",
                  height: "28px",
                  background:
                    "linear-gradient(to top, rgba(251,191,36,0.5), transparent)",
                  x: s.x,
                }}
                animate={
                  isActive
                    ? {
                        opacity: [0, 0.7, 0],
                        y: [0, -22],
                        scaleX: [1, 1.4, 0.8, 1.2, 0.6],
                      }
                    : { opacity: 0 }
                }
                transition={{
                  duration: s.dur,
                  repeat: Infinity,
                  delay: s.delay,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Cup body */}
          <svg width="96" height="88" viewBox="0 0 96 88" fill="none">
            {/* Saucer */}
            <ellipse cx="48" cy="80" rx="42" ry="7" fill="#5c2d0a" opacity="0.7" />
            <ellipse cx="48" cy="78" rx="38" ry="5" fill="#7c3f12" opacity="0.6" />
            {/* Cup */}
            <path
              d="M16 30 Q14 68 28 74 Q48 80 68 74 Q82 68 80 30 Z"
              fill="url(#cupGrad)"
            />
            {/* Rim */}
            <ellipse cx="48" cy="30" rx="32" ry="8" fill="#a0522d" opacity="0.9" />
            <ellipse cx="48" cy="28" rx="30" ry="6" fill="#cd7c3a" opacity="0.7" />
            {/* Coffee surface */}
            <ellipse cx="48" cy="30" rx="26" ry="5" fill="#3b1a06" opacity="0.95" />
            <ellipse cx="48" cy="30" rx="20" ry="3.5" fill="#4e240c" opacity="0.6" />
            {/* Handle */}
            <path
              d="M80 40 Q98 40 98 55 Q98 70 80 68"
              stroke="#a0522d"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M80 44 Q92 44 92 55 Q92 66 80 64"
              stroke="#7c3f12"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <defs>
              <linearGradient id="cupGrad" x1="16" y1="30" x2="80" y2="78" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#cd7c3a" />
                <stop offset="50%" stopColor="#8b4513" />
                <stop offset="100%" stopColor="#5c2d0a" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Label above title */}
        <motion.p
          className="text-amber-400/60 text-[10px] tracking-[0.35em] uppercase font-sans mb-3"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          the book we read together
        </motion.p>

        {/* Title */}
        <motion.h2
          className="text-center font-bold leading-tight mb-5"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "28px",
            color: "#fde68a",
            textShadow: "0 0 40px rgba(251,191,36,0.3)",
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          Before the Coffee<br />Gets Cold
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="w-12 h-px mb-5"
          style={{ background: "rgba(251,191,36,0.3)" }}
          initial={{ scaleX: 0 }}
          animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        />

        {/* Quote */}
        <motion.p
          className="text-center leading-relaxed font-sans text-sm"
          style={{ color: "rgba(253,230,138,0.65)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          "You cannot change what happens in the present — only how you feel about it."
        </motion.p>

        {/* Personal note */}
        <motion.div
          className="mt-6 rounded-2xl px-5 py-4 text-center"
          style={{
            background: "rgba(251,191,36,0.06)",
            border: "1px solid rgba(251,191,36,0.12)",
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, delay: 2.0 }}
        >
          <p
            className="font-sans text-sm leading-relaxed"
            style={{ color: "rgba(253,230,138,0.55)" }}
          >
            We read it across two time zones.<br />
            That counts for something.<br /><br />
            Ugh, we really need to read something else cause this can't be the only book we read together xD
          </p>
        </motion.div>
      </div>

      {/* Tap prompt */}
      <motion.p
        className="absolute bottom-9 text-amber-400/30 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 2.5 }}
      >
        Tap to continue
      </motion.p>
    </div>
  );
}
