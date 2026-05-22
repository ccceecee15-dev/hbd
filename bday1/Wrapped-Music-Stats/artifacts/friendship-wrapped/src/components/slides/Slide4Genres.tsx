import { motion } from "framer-motion";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const genres = [
  {
    name: "late night calls, when we should be sleeping",
    number: "01",
    gradient: "from-[#0f0c29] via-[#302b63] to-[#24243e]",
    accent: "#a78bfa",
    accentRgb: "167,139,250",
    shape: "circle",
    plays: "every single week",
  },
  {
    name: "making plans",
    number: "02",
    gradient: "from-[#f7971e] via-[#e85d04] to-[#9b2226]",
    accent: "#fbbf24",
    accentRgb: "251,191,36",
    shape: "diamond",
    plays: "we'll get there eventually",
  },
  {
    name: "random political convos",
    number: "03",
    gradient: "from-[#005c4b] via-[#1db954] to-[#003d33]",
    accent: "#34d399",
    accentRgb: "52,211,153",
    shape: "wave",
    plays: "somehow always 1am",
  },
  {
    name: "bitching about annoying people",
    number: "04",
    gradient: "from-[#3d0066] via-[#c026d3] to-[#86198f]",
    accent: "#f0abfc",
    accentRgb: "240,171,252",
    shape: "ring",
    plays: "a necessary service",
  },
];

export function Slide4Genres({ isActive, onNext }: SlideProps) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative bg-black overflow-hidden snap-start cursor-pointer px-5 py-16"
      onClick={onNext}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-green-500/10 blur-3xl" />
      </div>

      <motion.div
        className="mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-white/40 text-xs tracking-[0.25em] uppercase font-sans mb-1">
          Your taste in friendship
        </p>
        <h2
          className="text-3xl font-bold tracking-tight text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Top Genres
        </h2>
      </motion.div>

      <div className="flex flex-col gap-3 w-full max-w-md">
        {genres.map((genre, index) => (
          <motion.div
            key={index}
            className={`w-full rounded-2xl bg-gradient-to-r ${genre.gradient} relative overflow-hidden`}
            style={{ height: "76px" }}
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, scale: 0.95 }}
            animate={
              isActive
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: index % 2 === 0 ? -60 : 60, scale: 0.95 }
            }
            transition={{
              duration: 0.55,
              delay: 0.3 + index * 0.12,
              type: "spring",
              stiffness: 120,
              damping: 18,
            }}
          >
            {/* Ghost number watermark */}
            <div
              className="absolute right-4 top-1/2 -translate-y-1/2 font-bold select-none pointer-events-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "72px",
                lineHeight: 1,
                color: `rgba(${genre.accentRgb}, 0.12)`,
                letterSpacing: "-0.05em",
              }}
            >
              {genre.number}
            </div>

            {/* Shimmer stripe */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)",
              }}
            />

            {/* Left accent bar */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
              style={{ background: genre.accent }}
            />

            {/* Decorative dot cluster */}
            <div className="absolute top-3 right-16 flex gap-[3px] opacity-25">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 rounded-full"
                  style={{ background: genre.accent }}
                />
              ))}
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-center h-full pl-5 pr-20 gap-4">
              <span
                className="text-xs font-bold opacity-50 shrink-0 tabular-nums"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: genre.accent }}
              >
                {genre.number}
              </span>
              <div className="flex-1 min-w-0 overflow-hidden">
                <div className="overflow-hidden">
                  {index === 0 ? (
                    <motion.div
                      className="flex whitespace-nowrap gap-12"
                      animate={isActive ? { x: ["0%", "-50%"] } : { x: "0%" }}
                      transition={{
                        duration: genre.name.length * 0.18,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop",
                      }}
                    >
                      {[0, 1].map((copy) => (
                        <span
                          key={copy}
                          className="font-bold text-white leading-tight shrink-0"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px" }}
                        >
                          {genre.name}
                        </span>
                      ))}
                    </motion.div>
                  ) : (
                    <span
                      className="font-bold text-white leading-tight block truncate"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px" }}
                    >
                      {genre.name}
                    </span>
                  )}
                </div>
                <p className="text-white/40 text-xs mt-0.5 font-sans">{genre.plays}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
