import { motion } from "framer-motion";

interface SlideProps { isActive: boolean; onNext: () => void; }

export function SlidePilates({ isActive, onNext }: SlideProps) {
  const bars = [40, 65, 55, 80, 70, 90, 60, 85, 75, 95];

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "linear-gradient(160deg, #1a0a00 0%, #3d1a08 40%, #7c3522 70%, #b85c38 100%)" }}
      onClick={onNext}
    >
      {/* Warm glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />

      {/* Animated activity bars */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-1.5 px-6 pb-0 pointer-events-none" style={{ height: "120px" }}>
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-sm"
            style={{ height: `${h}%`, background: `rgba(251,146,60,${0.12 + (h / 100) * 0.2})`, transformOrigin: "bottom" }}
            initial={{ scaleY: 0 }}
            animate={isActive ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.06, ease: "easeOut" }}
          />
        ))}
      </div>

      {/* Horizontal rule */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "rgba(251,146,60,0.2)" }}
        initial={{ scaleX: 0 }}
        animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <div className="relative z-10 text-center px-8 max-w-sm">
        <motion.p
          className="text-orange-300/60 text-[10px] tracking-[0.35em] uppercase font-sans mb-4"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          consistency is the achievement
        </motion.p>

        <motion.h2
          className="font-bold leading-tight mb-4"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(44px, 14vw, 68px)",
            color: "#fde8d0",
            textShadow: "0 0 50px rgba(184,92,56,0.5)",
            letterSpacing: "-0.03em",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Showed up.<br />Kept going.
        </motion.h2>

        <motion.p
          className="font-sans text-sm leading-relaxed"
          style={{ color: "rgba(253,232,208,0.5)" }}
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          A ton of boxing & pilates sessions.<br />
          Even when you didn't feel like it.
        </motion.p>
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
