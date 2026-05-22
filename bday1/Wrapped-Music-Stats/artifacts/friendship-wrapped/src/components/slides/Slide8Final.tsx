import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onRestart: () => void;
}

export function Slide8Final({ isActive, onRestart }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-gradient-to-t from-[#1a0b2e] to-black overflow-hidden snap-start">
      {/* Soft particle rain */}
      {isActive && Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/40"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: -20,
            opacity: Math.random() * 0.5 + 0.3
          }}
          animate={{ 
            y: window.innerHeight + 20,
            x: `calc(${Math.random() * 100}vw - 50vw)`,
          }}
          transition={{ 
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}

      <div className="z-10 text-center px-8 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Happy 27th, Marla.
          </h2>
          <p className="text-white/60 font-sans text-base leading-relaxed mb-12">
            You're my best friend and it happened "accidentally". What's insane is that if I was given a choice, at any point, to come up with who my best friend should be, I would just be describing you. I'm so glad we talk as much as we do, and I'm sad we don't get to do more together. But I will be forever grateful we have what we do. Scared to do the math on how much we've spoken cause I'm sure it's a significant chunk of our lives. But as always with you. No regrets. Ly man
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <a
            href="https://open.spotify.com/playlist/63h8lgxGLGwsPrIZITriU9?si=gYokHRubTwSXvT21V7hX1g"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1DB954] text-black font-sans font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-full shadow-[0_0_30px_rgba(29,185,84,0.4)] hover:scale-105 active:scale-95 transition-transform"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
            Play the soundtrack
          </a>
        </motion.div>
      </div>

      {/* Deep glow at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-purple-900/40 to-transparent pointer-events-none" />
    </div>
  );
}
