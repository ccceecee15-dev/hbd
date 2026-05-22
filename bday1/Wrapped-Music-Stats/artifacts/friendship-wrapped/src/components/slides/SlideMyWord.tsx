import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

export function SlideMyWord({ isActive, onNext }: SlideProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!isActive) setFlipped(false);
  }, [isActive]);

  const toggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlipped(prev => !prev);
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative bg-[#080808] overflow-hidden snap-start cursor-pointer px-6"
      onClick={onNext}
    >
      {/* Soft glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-green-500/8 blur-3xl pointer-events-none" />

      <motion.div
        className="text-center mb-12 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-white/35 text-[10px] tracking-[0.3em] uppercase font-sans mb-1">
          and one word i'm stealing from you
        </p>
        <h2 className="font-serif text-3xl font-bold text-white">
          Consider it borrowed.
        </h2>
      </motion.div>

      {/* Single flip card */}
      <motion.div
        className="w-80 cursor-pointer z-10"
        style={{ height: "180px" }}
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={isActive ? { opacity: 1, scale: flipped ? 1.05 : 1, y: 0 } : { opacity: 0, scale: 0.85, y: 40 }}
        transition={{ duration: 0.6, delay: 0.5, type: "spring", stiffness: 140, damping: 18 }}
        onClick={toggleFlip}
      >
        <motion.div
          className="w-full h-full relative"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55, type: "spring", stiffness: 200, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-2xl bg-green-900/40 border border-white/15 shadow-xl flex items-center justify-between px-7"
            style={{ backfaceVisibility: "hidden" }}
          >
            <span className="font-serif text-2xl font-bold text-white">Fruies</span>
            <span className="text-white/35 text-xs tracking-widest font-mono border border-white/20 rounded-full px-3 py-1">TAP</span>
          </div>

          {/* Back — dictionary entry */}
          <div
            className="absolute inset-0 rounded-2xl bg-[#f9f6f0] text-[#1a1a1a] shadow-2xl flex flex-col justify-center px-7 py-5"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
          >
            <div className="flex items-baseline gap-2 flex-wrap mb-2">
              <span className="font-serif text-2xl font-bold">fruies</span>
              <span className="text-[#888] text-sm font-mono">/ˈfruː.iz/</span>
              <span className="text-[#888] text-sm italic">noun, plural</span>
            </div>
            <p className="text-[#333] text-sm leading-relaxed font-sans">
              A collective term for fruits and vegetables. Logical. Efficient. Inexplicably not in the dictionary yet. Will be adopting immediately.
            </p>
            <p className="text-[#aaa] text-xs font-sans mt-3 italic">
              "Should we get some fruies?" — yes. always yes.
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.p
        className="absolute bottom-10 text-white/25 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 2.5 }}
      >Tap card · tap slide to continue</motion.p>
    </div>
  );
}
