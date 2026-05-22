import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

export function Slide1Intro({ isActive, onNext }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-black overflow-hidden snap-start cursor-pointer" onClick={onNext}>
      <div className="absolute inset-0 blob-1 mix-blend-screen opacity-50 w-[150%] h-[150%] -top-[25%] -left-[25%] animate-[spin_10s_linear_infinite]" />
      <div className="absolute inset-0 blob-2 mix-blend-screen opacity-50 w-[120%] h-[120%] top-[10%] right-[10%] animate-[spin_15s_linear_infinite_reverse]" />
      <div className="z-10 text-center px-6 max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase font-sans mb-4">
            happy 27th, Marla
          </p>
          <h1 className="font-serif text-5xl font-bold tracking-tight text-white mb-6">
            Your Year,<br />Wrapped.
          </h1>
        </motion.div>
        
        <motion.p 
          className="text-white/70 font-sans text-base leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          Everything you did this year that you've already forgotten about, because you refuse to give yourself credit for anything.
        </motion.p>
        <motion.p
          className="text-white/40 font-sans text-sm leading-relaxed mt-3 italic"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
        >I kept track, that's what besties are for. You're welcome.</motion.p>
      </div>
      <motion.div 
        className="absolute bottom-12 text-white/50 text-sm font-sans uppercase tracking-widest"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 1, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, delay: 2.5 }}
      >
        Tap to continue
      </motion.div>
    </div>
  );
}
