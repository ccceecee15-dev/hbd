import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

export function Slide6Aura({ isActive, onNext }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-black overflow-hidden snap-start cursor-pointer" onClick={onNext}>
      <motion.div
        className="absolute top-20 text-center z-20 w-full"
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2 className="font-serif text-3xl font-bold tracking-widest text-white/90">
          Your Friendship Aura
        </h2>
      </motion.div>

      {/* Aura blobs */}
      <div className="relative w-full max-w-md aspect-square flex items-center justify-center z-10 mix-blend-screen filter blur-xl">
        <motion.div 
          className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 opacity-80"
          animate={isActive ? {
            x: [-40, 40, -20, -40],
            y: [-20, 30, 40, -20],
            scale: [1, 1.2, 0.9, 1],
          } : {}}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 opacity-80"
          animate={isActive ? {
            x: [40, -30, 20, 40],
            y: [30, -20, -40, 30],
            scale: [0.9, 1.1, 1.2, 0.9],
          } : {}}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating words */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
        {[
          { word: "nostalgic", top: "25%", left: "15%", delay: 1 },
          { word: "chaotic", top: "65%", left: "75%", delay: 1.5 },
          { word: "comforting", top: "30%", left: "65%", delay: 2 },
          { word: "dramatic", top: "70%", left: "20%", delay: 2.5 },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute font-serif text-xl md:text-2xl text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
            style={{ top: item.top, left: item.left }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isActive ? { opacity: [0, 1, 0.8, 1], y: [10, -10, 0] } : { opacity: 0, scale: 0.8 }}
            transition={{ 
              opacity: { duration: 2, delay: item.delay },
              y: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: item.delay }
            }}
          >
            {item.word}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
