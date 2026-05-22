import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const img1 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(7)_1779465788366.jpeg";
const img2 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(6)_1779465788367.jpeg";
const img3 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(5)_1779465788367.jpeg";
const img4 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(4)_1779465788368.jpeg";
const img5 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(3)_1779465788368.jpeg";
const img6 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(2)_1779465788368.jpeg";
const img7 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_(1)_1779465788368.jpeg";
const img8 = "/images/WhatsApp_Image_2026-05-22_at_9.29.22_PM_1779465788369.jpeg";

interface SlideProps {
  isActive: boolean;
  onNext: () => void;
}

const photos = [
  { src: img1, rotate: -14, x: -95, y: 20  },
  { src: img2, rotate: -7,  x: -45, y: -15 },
  { src: img3, rotate: 2,   x: 5,   y: 10  },
  { src: img4, rotate: 11,  x: 55,  y: -20 },
  { src: img5, rotate: -11, x: -70, y: 50  },
  { src: img6, rotate: 5,   x: 20,  y: 55  },
  { src: img7, rotate: 16,  x: 75,  y: 30  },
  { src: img8, rotate: -3,  x: -20, y: -50 },
];

const BURST_DELAY = 2200;   // wait for all cards to land
const SPOTLIGHT_MS = 1500;  // how long each card stays centred

export function SlideCallsPhoto({ isActive, onNext }: SlideProps) {
  const [burst, setBurst] = useState(false);       // cards have landed
  const [featured, setFeatured] = useState<number | null>(null);
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const burstRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isActive) {
      // reset when slide goes inactive
      setBurst(false);
      setFeatured(null);
      if (cycleRef.current) clearInterval(cycleRef.current);
      if (burstRef.current) clearTimeout(burstRef.current);
      return;
    }

    // wait for burst to finish, then start cycling
    burstRef.current = setTimeout(() => {
      setBurst(true);
      let idx = 0;
      setFeatured(idx);
      cycleRef.current = setInterval(() => {
        idx = (idx + 1) % photos.length;
        setFeatured(idx);
      }, SPOTLIGHT_MS);
    }, BURST_DELAY);

    return () => {
      if (cycleRef.current) clearInterval(cycleRef.current);
      if (burstRef.current) clearTimeout(burstRef.current);
    };
  }, [isActive]);

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden snap-start cursor-pointer"
      style={{ background: "radial-gradient(ellipse at 50% 100%, #1a0533 0%, #05020d 60%)" }}
      onClick={onNext}
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-48 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-32 rounded-full bg-fuchsia-500/15 blur-2xl pointer-events-none" />

      {/* Spotlight glow that follows the featured card */}
      <AnimatePresence>
        {featured !== null && (
          <motion.div
            key={featured}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: "220px",
              height: "320px",
              background: "radial-gradient(ellipse, rgba(167,139,250,0.18) 0%, transparent 70%)",
              zIndex: 40,
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>

      {/* Caption */}
      <motion.div
        className="absolute top-16 left-0 right-0 text-center px-8 z-30"
        initial={{ opacity: 0, y: -16 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <p className="text-xs tracking-[0.28em] uppercase text-white/40 mb-2 font-sans">
          Mandatory acknowledgemnt of our neverending calls
        </p>
        <h2
          className="text-3xl font-bold text-white leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          It's all just one big phone call anyway
        </h2>
      </motion.div>

      {/* Card area */}
      <div
        className="relative w-full flex items-center justify-center"
        style={{ height: "72vw", maxHeight: "340px" }}
      >
        {photos.map((photo, i) => {
          const isFeatured = featured === i;

          return (
            <motion.div
              key={i}
              className="absolute rounded-[18px] overflow-hidden shadow-2xl border border-white/10"
              style={{
                width: "120px",
                height: "208px",
                transformOrigin: "center center",
                // featured card sits on top, others stack naturally
                zIndex: isFeatured ? 50 : i + 1,
              }}
              initial={{
                opacity: 0,
                y: 280,
                x: 0,
                rotate: 0,
                scale: 0.6,
              }}
              animate={
                !isActive
                  ? { opacity: 0, y: 280, x: 0, rotate: 0, scale: 0.6 }
                  : isFeatured
                  ? {
                      opacity: 1,
                      x: 0,
                      y: -10,
                      rotate: [-2, 2, -1, 1, 0],   // gentle swivel as it lands centre
                      scale: 1.28,
                    }
                  : burst
                  ? {
                      // slightly pull back non-featured cards to make room
                      opacity: 0.55,
                      x: photo.x * 0.85,
                      y: photo.y * 0.85,
                      rotate: photo.rotate,
                      scale: 0.88,
                    }
                  : {
                      // normal burst landing position
                      opacity: 1,
                      y: photo.y,
                      x: photo.x,
                      rotate: photo.rotate,
                      scale: 1,
                    }
              }
              transition={
                isFeatured
                  ? { type: "spring", stiffness: 200, damping: 20, rotate: { duration: 0.5 } }
                  : burst
                  ? { type: "spring", stiffness: 140, damping: 22 }
                  : {
                      type: "spring",
                      stiffness: 160,
                      damping: 18,
                      delay: isActive ? 0.25 + i * 0.07 : 0,
                    }
              }
            >
              <img
                src={photo.src}
                alt=""
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              {/* Bright ring on featured card */}
              {isFeatured && (
                <motion.div
                  className="absolute inset-0 rounded-[18px] border-2 border-violet-400/60 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-16 flex gap-1.5 z-30">
        {photos.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: featured === i ? "18px" : "5px",
              height: "5px",
              background: featured === i ? "rgba(167,139,250,0.9)" : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>

      {/* Tap prompt */}
      <motion.p
        className="absolute bottom-8 text-white/30 text-xs tracking-[0.25em] uppercase font-sans"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 1.2 }}
      >
        Tap to continue
      </motion.p>
    </div>
  );
}
