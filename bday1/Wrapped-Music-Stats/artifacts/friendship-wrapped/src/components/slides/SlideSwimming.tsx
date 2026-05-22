import { motion } from "framer-motion";

interface SlideProps { isActive: boolean; onNext: () => void; }

export function SlideSwimming({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "linear-gradient(175deg, #001a3a 0%, #00497a 45%, #006994 70%, #00b4d8 100%)" }}
      onClick={onNext}
    >
      {/* Animated water rings */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/10 pointer-events-none"
          style={{ width: `${160 + i * 100}px`, height: `${160 + i * 100}px` }}
          animate={isActive ? { scale: [1, 1.25, 1], opacity: [0.3, 0.05, 0.3] } : {}}
          transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
        />
      ))}
      {/* Wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-0 right-0"
          animate={isActive ? { x: [0, -40, 0] } : {}}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 400 60" className="w-full" preserveAspectRatio="none" style={{ height: "60px" }}>
            <path d="M0,30 C80,10 160,50 240,30 C320,10 380,50 400,30 L400,60 L0,60 Z" fill="rgba(0,180,216,0.18)" />
            <path d="M0,40 C60,20 140,55 220,35 C300,15 370,50 400,35 L400,60 L0,60 Z" fill="rgba(0,180,216,0.1)" />
          </svg>
        </motion.div>
      </div>
      {/* Floating water droplets */}
      {isActive && Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${4 + (i % 3) * 3}px`,
            height: `${4 + (i % 3) * 3}px`,
            background: "rgba(0,180,216,0.4)",
            left: `${15 + i * 10}%`,
            bottom: "20%",
          }}
          animate={{ y: [0, -(40 + i * 15)], opacity: [0, 0.8, 0] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
        />
      ))}
      <div className="relative z-10 text-center px-8 max-w-sm">
        <motion.p
          className="text-cyan-300/60 text-[10px] tracking-[0.35em] uppercase font-sans mb-4"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          achievement unlocked
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring", stiffness: 120 }}
        >
          <h2
            className="font-bold leading-none mb-2"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(52px, 16vw, 80px)",
              color: "#e0f7ff",
              textShadow: "0 0 60px rgba(0,180,216,0.5)",
              letterSpacing: "-0.03em",
            }}
          >
            You learned<br />to swim.
          </h2>
        </motion.div>

        <motion.div
          className="mt-6 inline-block rounded-full px-5 py-2"
          style={{ background: "rgba(0,180,216,0.15)", border: "1px solid rgba(0,180,216,0.3)" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <p className="text-cyan-200/80 text-sm font-sans">It counts. You're practically there.</p>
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
