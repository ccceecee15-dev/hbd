import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

export function Slide2Soundtrack({ isActive, onNext }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-gradient-to-br from-[#2a0845] to-[#043324] overflow-hidden snap-start cursor-pointer" onClick={onNext}>
      <div className="z-10 text-center px-6 max-w-md w-full">
        <motion.p
          className="text-white/35 text-[10px] tracking-[0.3em] uppercase font-sans mb-3"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          now — the stuff we did together
        </motion.p>
        <motion.h2 
          className="font-serif text-4xl font-bold tracking-tight text-white mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Part Two.
        </motion.h2>

        <motion.div 
          className="relative aspect-square w-64 max-w-full mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {/* Vinyl / CD background */}
          <div className="absolute inset-0 rounded-full bg-black border-4 border-gray-800 shadow-2xl overflow-hidden animate-[spin_4s_linear_infinite]">
            <div className="absolute inset-0 rounded-full border border-gray-700 m-2"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 m-4"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 m-6"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 m-8"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 m-10"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 m-12"></div>
            
            <div className="absolute inset-1/4 rounded-full bg-gradient-to-br from-green-500 to-purple-600 flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-full shadow-inner"></div>
            </div>
            
            {/* Glossy reflection */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
          </div>
        </motion.div>
        
        <motion.div
          className="mt-8 flex flex-col gap-2"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="text-white/80 font-sans text-sm tracking-wider uppercase">Now Playing</div>
          <div className="text-white font-bold text-xl">Daft Punk - The 'rapper'</div>
          <div className="text-green-400 font-sans text-sm">For today, sure they're rappers</div>
        </motion.div>
      </div>
      {/* Floating particles */}
      {isActive && Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/30"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 20,
            opacity: Math.random() * 0.5 + 0.3
          }}
          animate={{ 
            y: -20,
            x: `calc(${Math.random() * 100}vw - 50vw)`,
          }}
          transition={{ 
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 2
          }}
        />
      ))}
    </div>
  );
}
