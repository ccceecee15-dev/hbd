import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const words = [
  {
    word: "Big up",
    pronunciation: "/bɪɡ ʌp/",
    partOfSpeech: "exclamation",
    definition: "To show appreciation or respect for someone. Used in any situation where something — or someone — deserves recognition.",
    color: "bg-purple-900/40",
    rotate: -5,
    x: -15,
  },
  {
    word: "Fairs",
    pronunciation: "/fɛːz/",
    partOfSpeech: "exclamation",
    definition: "Short for \"fair enough\". An expression of agreement or quiet acknowledgment. Often deployed when you can't argue with it.",
    color: "bg-blue-900/40",
    rotate: 4,
    x: 18,
  },
  {
    word: "Word",
    pronunciation: "/wɜːd/",
    partOfSpeech: "exclamation",
    definition: "Expression of agreement, affirmation, or truth. No further explanation required. Just: word.",
    color: "bg-emerald-900/40",
    rotate: -3,
    x: -8,
  },
  {
    word: "Cali B",
    pronunciation: "/ˈkæl.i biː/",
    partOfSpeech: "noun",
    definition: "Short for California Burrito. A local Mexican chain in India. Not just a restaurant — a destination. A reason to make plans.",
    color: "bg-orange-900/40",
    rotate: 6,
    x: 20,
  },
];

export function Slide7Notes({ isActive, onNext }: SlideProps) {
  const [flipped, setFlipped] = useState<number[]>([]);

  useEffect(() => {
    if (!isActive) setFlipped([]);
  }, [isActive]);

  const toggleFlip = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFlipped(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-start pt-16 relative bg-[#080808] overflow-hidden snap-start cursor-pointer px-6"
      onClick={onNext}
    >
      <motion.div
        className="text-center mb-10 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-white/35 text-[10px] tracking-[0.3em] uppercase font-sans mb-1">
          words you "borrowed" from me
        </p>
        <h2 className="font-serif text-3xl font-bold text-white">
          Stolen Words
        </h2>
      </motion.div>

      <div className="relative w-full max-w-sm flex-1" style={{ minHeight: "380px" }}>
        {words.map((entry, index) => {
          const isFlipped = flipped.includes(index);
          return (
            <motion.div
              key={index}
              className="absolute left-0 right-0 mx-auto w-72 cursor-pointer"
              style={{
                top: `${index * 17}%`,
                zIndex: isFlipped ? 50 : 10 + index,
                height: "120px",
              }}
              initial={{ opacity: 0, scale: 0.85, rotate: entry.rotate, x: entry.x, y: 80 }}
              animate={isActive ? {
                opacity: 1,
                scale: isFlipped ? 1.05 : 1,
                rotate: isFlipped ? 0 : entry.rotate,
                x: isFlipped ? 0 : entry.x,
                y: isFlipped ? -30 : 0,
              } : { opacity: 0, scale: 0.85, y: 80 }}
              transition={{ duration: 0.55, delay: isActive ? index * 0.12 : 0, type: "spring", stiffness: 150, damping: 20 }}
              onClick={(e) => toggleFlip(index, e)}
            >
              <motion.div
                className="w-full h-full relative preserve-3d"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, type: "spring", stiffness: 200, damping: 22 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front */}
                <div
                  className={`absolute inset-0 backface-hidden rounded-2xl ${entry.color} border border-white/15 shadow-xl flex items-center justify-between px-6`}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <span className="font-serif text-xl font-bold text-white">{entry.word}</span>
                  <span className="text-white/35 text-xs tracking-widest font-mono border border-white/20 rounded-full px-3 py-1">TAP</span>
                </div>

                {/* Back — dictionary entry */}
                <div
                  className="absolute inset-0 backface-hidden rounded-2xl bg-[#f9f6f0] text-[#1a1a1a] shadow-2xl flex flex-col justify-center px-5 py-4"
                  style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                >
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-serif text-lg font-bold">{entry.word}</span>
                    <span className="text-[#888] text-xs font-mono">{entry.pronunciation}</span>
                    <span className="text-[#888] text-xs italic">{entry.partOfSpeech}</span>
                  </div>
                  <p className="text-[#333] text-xs leading-relaxed mt-1.5 font-sans">
                    {entry.definition}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        className="absolute bottom-10 text-white/25 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 2 }}
      >Tap cards · tap slide to continue</motion.p>
    </div>
  );
}
