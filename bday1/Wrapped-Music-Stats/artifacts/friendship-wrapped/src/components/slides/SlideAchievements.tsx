import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const wins = [
  { icon: "⌂", text: "Found a new place. On your own.", note: "and made it home", color: "#fbbf24" },
  { icon: "→", text: "Drove a car", note: "four whole metres. legendary.", color: "#34d399" },
  { icon: "◈", text: "Read like 10 books", note: "including one with me", color: "#fb923c" },
  { icon: "◑", text: "Upped your iron intake", note: "small thing. big deal.", color: "#f472b6" },
  { icon: "◎", text: "Got your own laptop at work", note: "you deserved it", color: "#a78bfa" },
];

export function SlideAchievements({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-start justify-start relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "linear-gradient(155deg, #0a0a0a 0%, #120f1f 50%, #0a0f0a 100%)" }}
      onClick={onNext}
    >
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-yellow-500/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-sky-500/6 blur-3xl pointer-events-none" />

      <motion.div
        className="pt-16 pb-5 px-6 w-full shrink-0"
        initial={{ opacity: 0, y: -14 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-sans mb-1.5">
          the "small" ones
        </p>
        <h2
          className="text-[26px] font-bold text-white leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          lol these count too
        </h2>
        <p className="text-white/35 text-sm font-sans mt-1 italic">
          (You'd disagree. You're wrong.)
        </p>
      </motion.div>

      <div className="flex-1 overflow-y-auto px-5 pb-20 w-full" style={{ WebkitOverflowScrolling: "touch" }}>
        <div className="flex flex-col gap-2.5">
          {wins.map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 rounded-2xl px-4 py-4 relative overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.4, delay: isActive ? 0.3 + i * 0.1 : 0, type: "spring", stiffness: 200, damping: 24 }}
            >
              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl" style={{ background: item.color }} />
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(ellipse at 0% 50%, ${item.color}15 0%, transparent 55%)` }}
              />
              <div
                className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold relative z-10"
                style={{ background: `${item.color}18`, color: item.color }}
              >
                {item.icon}
              </div>
              <div className="flex-1 relative z-10 min-w-0">
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {item.text}
                </p>
                <p className="text-white/35 text-xs font-sans mt-0.5 italic">{item.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)" }}
      />

      <motion.p
        className="absolute bottom-6 left-0 right-0 text-center text-white/25 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 1.8 }}
      >
        Tap to continue
      </motion.p>
    </div>
  );
}
