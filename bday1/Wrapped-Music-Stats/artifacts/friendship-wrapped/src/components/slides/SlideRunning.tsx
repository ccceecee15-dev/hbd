import { motion } from "framer-motion";

interface SlideProps { isActive: boolean; onNext: () => void; }

export function SlideRunning({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "linear-gradient(175deg, #020818 0%, #071a3e 50%, #0c2a60 100%)" }}
      onClick={onNext}
    >
      {/* Snowflake particles */}
      {isActive && Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/20 pointer-events-none select-none"
          style={{
            fontSize: `${6 + (i % 4) * 4}px`,
            left: `${5 + (i * 4.7) % 90}%`,
            top: `${-5}%`,
          }}
          animate={{ y: ["0vh", "110vh"], rotate: [0, 360], opacity: [0, 0.5, 0] }}
          transition={{
            duration: 6 + (i % 4),
            repeat: Infinity,
            delay: i * 0.5,
            ease: "linear",
          }}
        >❄</motion.div>
      ))}

      {/* Breath steam puffs */}
      {isActive && [0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${20 + i * 16}px`,
            height: `${12 + i * 8}px`,
            background: "rgba(200,230,255,0.12)",
            filter: "blur(6px)",
            left: "50%",
            top: "58%",
          }}
          animate={isActive ? {
            x: ["-50%", `calc(-50% + ${(i - 1) * 20}px)`],
            y: [0, -(30 + i * 20)],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1.4],
          } : {}}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Icy shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, rgba(150,200,255,0.05) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(100,150,255,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 text-center px-8 max-w-sm">
        <motion.p
          className="text-blue-300/50 text-[10px] tracking-[0.35em] uppercase font-sans mb-4"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          bruh. it was −10 degrees.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.9, delay: 0.5, type: "spring", stiffness: 100 }}
        >
          <h2
            className="font-bold leading-none"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(64px, 22vw, 108px)",
              color: "#dbeafe",
              textShadow: "0 0 80px rgba(96,165,250,0.4)",
              letterSpacing: "-0.04em",
            }}
          >
            −10°
          </h2>
          <p
            className="font-bold mt-1"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(20px, 6vw, 32px)",
              color: "rgba(219,234,254,0.7)",
              letterSpacing: "-0.02em",
            }}
          >
            and you went anyway.
          </p>
        </motion.div>

        <motion.div
          className="mt-7 rounded-2xl px-5 py-3"
          style={{ background: "rgba(96,165,250,0.07)", border: "1px solid rgba(96,165,250,0.15)" }}
          initial={{ opacity: 0, y: 12 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <p className="text-blue-200/55 text-sm font-sans italic">
            Insane that you ran in that temp, we're defo getting back to running asap
          </p>
        </motion.div>
      </div>

      <motion.p
        className="absolute bottom-10 text-white/25 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 2 }}
      >Tap to continue</motion.p>
    </div>
  );
}
