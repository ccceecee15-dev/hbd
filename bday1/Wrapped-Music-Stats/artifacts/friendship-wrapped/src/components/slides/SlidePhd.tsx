import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface SlideProps { isActive: boolean; onNext: () => void; }

const terminalLines = [
  { text: "> loading marla.phd...", delay: 0.4, color: "#86efac" },
  { text: "> reading the codebase...", delay: 0.9, color: "#86efac" },
  { text: "> understanding it...", delay: 1.5, color: "#86efac" },
  { text: "> actually understanding it.", delay: 2.1, color: "#4ade80" },
  { text: "> STATUS: almost done.", delay: 2.8, color: "#fbbf24" },
  { text: "> you got this.", delay: 3.4, color: "#a78bfa" },
];

function TypingLine({ text, delay, color, isActive }: { text: string; delay: number; color: string; isActive: boolean }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!isActive) { setDisplayed(""); return; }
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, 28);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isActive, text, delay]);

  return (
    <div className="font-mono text-sm leading-relaxed" style={{ color, fontFamily: "'Courier New', monospace" }}>
      {displayed}
      {displayed.length < text.length && displayed.length > 0 && (
        <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>▋</motion.span>
      )}
    </div>
  );
}

export function SlidePhd({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "linear-gradient(170deg, #010c05 0%, #021a0a 50%, #032b10 100%)" }}
      onClick={onNext}
    >
      {/* Matrix rain dots */}
      {isActive && Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-green-500/10 pointer-events-none select-none font-mono text-xs"
          style={{ left: `${5 + i * 8}%`, top: "-5%" }}
          animate={{ y: ["0vh", "110vh"], opacity: [0, 0.4, 0] }}
          transition={{ duration: 4 + (i % 3), repeat: Infinity, delay: i * 0.6, ease: "linear" }}
        >
          {["0", "1", "{", "}", "<>", "fn", "//"][i % 7]}
        </motion.div>
      ))}

      {/* Green glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-green-600/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm px-6">
        <motion.p
          className="text-green-400/50 text-[10px] tracking-[0.35em] uppercase font-sans mb-5"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          the PhD chapter
        </motion.p>

        <motion.h2
          className="font-bold leading-tight mb-8"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(34px, 11vw, 52px)",
            color: "#bbf7d0",
            textShadow: "0 0 40px rgba(74,222,128,0.25)",
            letterSpacing: "-0.02em",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          You figured<br />out the code.
        </motion.h2>

        {/* Terminal block */}
        <motion.div
          className="rounded-xl p-4 w-full"
          style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(74,222,128,0.15)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Terminal title bar */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            <span className="ml-2 text-white/20 text-[10px] font-mono">bash — marla@phd</span>
          </div>
          <div className="flex flex-col gap-0.5">
            {terminalLines.map((line, i) => (
              <TypingLine key={i} {...line} isActive={isActive} />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.p
        className="absolute bottom-10 text-white/20 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.7, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 4 }}
      >Tap to continue</motion.p>
    </div>
  );
}
