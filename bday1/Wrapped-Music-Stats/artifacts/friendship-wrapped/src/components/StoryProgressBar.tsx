import { motion } from "framer-motion";

interface StoryProgressBarProps {
  totalSlides: number;
  currentSlide: number;
}

export function StoryProgressBar({ totalSlides, currentSlide }: StoryProgressBarProps) {
  return (
    <div className="fixed top-0 left-0 w-full z-50 flex gap-1 px-2 py-4 pointer-events-none">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <div
          key={index}
          className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden"
        >
          <motion.div
            className="h-full bg-white"
            initial={{ width: index < currentSlide ? "100%" : "0%" }}
            animate={{
              width: index < currentSlide ? "100%" : index === currentSlide ? "100%" : "0%"
            }}
            transition={{
              duration: index === currentSlide ? 5 : 0.3,
              ease: "linear"
            }}
          />
        </div>
      ))}
    </div>
  );
}
