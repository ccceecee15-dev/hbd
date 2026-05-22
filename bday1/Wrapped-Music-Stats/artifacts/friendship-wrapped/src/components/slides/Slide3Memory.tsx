import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

export function Slide3Memory({ isActive, onNext }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-[#0a0a0a] overflow-hidden snap-start cursor-pointer" onClick={onNext}>
      {/* Soft animated bokeh lights */}
      {isActive && Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full mix-blend-screen filter blur-3xl"
          style={{
            background: i % 2 === 0 ? 'rgba(255, 100, 100, 0.15)' : 'rgba(100, 100, 255, 0.15)',
            width: `${Math.random() * 300 + 100}px`,
            height: `${Math.random() * 300 + 100}px`,
          }}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth
            ],
            y: [
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight
            ],
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
      <div className="z-10 px-8 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="text-white/60 font-sans tracking-widest text-sm uppercase mb-4">
            Most Replayed Memory
          </div>
        </motion.div>

        <motion.div
          className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {/* Subtle film grain/glow on the card */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent mix-blend-overlay"></div>
          
          <h3 className="font-serif text-3xl font-medium text-white leading-relaxed relative z-10">"The one unplanned destination-less drive that we managed to pull off, after the billion plans we made. Very us."</h3>
          
          <div className="mt-8 flex items-center justify-between relative z-10">
            <div className="flex gap-1">
              <div className="w-1 h-3 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1 h-5 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '100ms' }}></div>
              <div className="w-1 h-4 bg-white/80 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
              <div className="w-1 h-6 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
              <div className="w-1 h-3 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
            </div>
            <span className="text-white/40 font-sans text-xs tracking-wider">ON REPEAT</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
