import { useState, useEffect, useRef } from "react";
import { StoryProgressBar } from "@/components/StoryProgressBar";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { Slide1Intro } from "@/components/slides/Slide1Intro";
import { SlideSwimming } from "@/components/slides/SlideSwimming";
import { SlidePilates } from "@/components/slides/SlidePilates";
import { SlideRunning } from "@/components/slides/SlideRunning";
import { SlidePhd } from "@/components/slides/SlidePhd";
import { SlideAchievements } from "@/components/slides/SlideAchievements";
import { Slide2Soundtrack } from "@/components/slides/Slide2Soundtrack";
import { SlideCallsPhoto } from "@/components/slides/SlideCallsPhoto";
import { Slide3Memory } from "@/components/slides/Slide3Memory";
import { Slide4Genres } from "@/components/slides/Slide4Genres";
import { Slide5Numbers } from "@/components/slides/Slide5Numbers";
import { SlideBook } from "@/components/slides/SlideBook";
import { Slide7Notes } from "@/components/slides/Slide7Notes";
import { SlideMyWord } from "@/components/slides/SlideMyWord";
import { Slide6Aura } from "@/components/slides/Slide6Aura";
import { Slide8Final } from "@/components/slides/Slide8Final";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 16;
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    setTimeout(() => {
      setStarted(true);
    }, 3000);
  }, []);

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      const nextSlide = currentSlide + 1;
      setCurrentSlide(nextSlide);
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: nextSlide * window.innerHeight,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentSlide(1);
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const slide = Math.round(target.scrollTop / window.innerHeight);
    if (slide !== currentSlide) {
      setCurrentSlide(slide);
    }
  };

  if (!started) {
    return (
      <div className="w-full h-[100dvh] bg-black flex flex-col items-center justify-center text-white font-serif overflow-hidden relative">
        <NoiseOverlay />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/30 to-yellow-900/20 animate-pulse" />
        <span className="text-6xl animate-[pulse_2s_ease-in-out_infinite] relative z-10 drop-shadow-lg select-none">
          🎂
        </span>
        <h1 className="text-3xl font-bold animate-[pulse_2s_ease-in-out_infinite] tracking-widest relative z-10 drop-shadow-lg mt-5">
          Happy Birthday
        </h1>
        <p className="text-sm font-sans tracking-[0.3em] uppercase text-white/50 mt-4 animate-[pulse_2s_ease-in-out_infinite] relative z-10" style={{ animationDelay: '1s' }}>
          A year in review 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[100dvh] bg-black relative text-white font-sans overflow-hidden">
      <NoiseOverlay />
      <StoryProgressBar totalSlides={totalSlides} currentSlide={currentSlide} />

      <div
        ref={containerRef}
        id="snap-container"
        className="snap-container"
        onScroll={handleScroll}
      >
        {/* — PART 1: Her year — */}
        <Slide1Intro        isActive={currentSlide === 0}  onNext={handleNext} />
        <SlideSwimming      isActive={currentSlide === 1}  onNext={handleNext} />
        <SlidePilates       isActive={currentSlide === 2}  onNext={handleNext} />
        <SlideRunning       isActive={currentSlide === 3}  onNext={handleNext} />
        <SlidePhd           isActive={currentSlide === 4}  onNext={handleNext} />
        <SlideAchievements  isActive={currentSlide === 5}  onNext={handleNext} />

        {/* — PART 2: Together — */}
        <Slide2Soundtrack   isActive={currentSlide === 6}  onNext={handleNext} />
        <SlideCallsPhoto    isActive={currentSlide === 7}  onNext={handleNext} />
        <Slide3Memory       isActive={currentSlide === 8}  onNext={handleNext} />
        <Slide4Genres       isActive={currentSlide === 9}  onNext={handleNext} />
        <Slide5Numbers      isActive={currentSlide === 10} onNext={handleNext} />
        <SlideBook          isActive={currentSlide === 11} onNext={handleNext} />
        <Slide7Notes        isActive={currentSlide === 12} onNext={handleNext} />
        <SlideMyWord        isActive={currentSlide === 13} onNext={handleNext} />
        <Slide6Aura         isActive={currentSlide === 14} onNext={handleNext} />
        <Slide8Final        isActive={currentSlide === 15} onRestart={handleRestart} />
      </div>
    </div>
  );
}
