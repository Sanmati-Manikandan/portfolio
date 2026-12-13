import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Smartphone,
  Layers,
  ArrowRight
} from 'lucide-react';
import {
  DesignerSlide,
  DeveloperSlide,
  CorePrincipleSlide,
  CoderSlide,
  TeamPlayerSlide
} from './AnimatedSlides';

function AnimatedSlideFrame({ id, badgeText, badgeColors, isActive, isReady = true, children }) {
  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {children}

      {/* Luminous shimmer sweep when slide is active */}
      {isReady && isActive && (
        <motion.div
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '160%', opacity: [0, 0.25, 0] }}
          transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.25 }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg] pointer-events-none z-20"
        />
      )}

      {/* Animated floating role pill */}
      <motion.div
        initial={false}
        animate={
          isActive
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0.75, y: -4, scale: 0.94 }
        }
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider backdrop-blur-md shadow-sm border z-20 ${badgeColors}`}
      >
        {badgeText}
      </motion.div>

      {/* Smooth 5s slide progress indicator */}
      {isReady && isActive && (
        <motion.div
          key={`progress-${id}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5, ease: 'linear' }}
          style={{ transformOrigin: 'left center' }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A7F3D0] via-[#38bdf8] to-[#c084fc] opacity-90 pointer-events-none z-20"
        />
      )}
    </div>
  );
}

const ORIGAMI_FACETS = [
  ['0,0 165,0 95,88', '#BAE6FD', 0.88, '#FED7AA', 0.9],
  ['165,0 320,0 225,75', '#DDD6FE', 0.84, '#FECDD3', 0.86],
  ['320,0 475,0 375,92', '#C7D2FE', 0.72, '#FDE68A', 0.72],
  ['475,0 630,0 520,82', '#BAE6FD', 0.58, '#FED7AA', 0.58],
  ['630,0 780,0 665,68', '#A7F3D0', 0.42, '#FECDD3', 0.42],
  ['0,0 95,88 0,175', '#93C5FD', 0.82, '#FDBA74', 0.82],
  ['95,88 165,0 225,75', '#C7D2FE', 0.85, '#FECDD3', 0.88],
  ['95,88 225,75 180,175', '#A7F3D0', 0.78, '#FED7AA', 0.82],
  ['225,75 320,0 375,92', '#BAE6FD', 0.8, '#FDA4AF', 0.72],
  ['225,75 375,92 295,180', '#DDD6FE', 0.74, '#A7F3D0', 0.68],
  ['375,92 475,0 520,82', '#DDD6FE', 0.62, '#FECDD3', 0.6],
  ['375,92 520,82 445,172', '#A7F3D0', 0.56, '#BAE6FD', 0.52],
  ['520,82 630,0 665,68', '#E0E7FF', 0.48, '#FED7AA', 0.45],
  ['520,82 665,68 595,160', '#FECDD3', 0.4, '#A7F3D0', 0.38],
  ['0,175 95,88 110,210', '#DDD6FE', 0.88, '#FECDD3', 0.88],
  ['95,88 180,175 110,210', '#BAE6FD', 0.84, '#FDBA74', 0.8],
  ['180,175 225,75 295,180', '#E0E7FF', 0.76, '#FED7AA', 0.78],
  ['180,175 295,180 245,275', '#99F6E4', 0.7, '#A7F3D0', 0.76],
  ['295,180 375,92 445,172', '#BAE6FD', 0.62, '#FECDD3', 0.6],
  ['295,180 445,172 375,260', '#DDD6FE', 0.55, '#99F6E4', 0.52],
  ['445,172 520,82 595,160', '#BAE6FD', 0.45, '#FDE68A', 0.44],
  ['445,172 595,160 525,245', '#DDD6FE', 0.36, '#DDD6FE', 0.36],
  ['0,175 110,210 0,320', '#FECDD3', 0.78, '#A7F3D0', 0.82],
  ['110,210 180,175 245,275', '#C4B5FD', 0.76, '#99F6E4', 0.78],
  ['110,210 245,275 135,345', '#BAE6FD', 0.8, '#BAE6FD', 0.78],
  ['0,320 110,210 135,345', '#FBCFE8', 0.74, '#A7F3D0', 0.85],
  ['245,275 295,180 375,260', '#DDD6FE', 0.6, '#FED7AA', 0.6],
  ['245,275 375,260 320,360', '#BAE6FD', 0.52, '#A7F3D0', 0.52],
  ['375,260 445,172 525,245', '#A7F3D0', 0.42, '#FECDD3', 0.42],
  ['375,260 525,245 455,335', '#FECDD3', 0.34, '#BAE6FD', 0.34],
  ['0,320 135,345 65,455', '#FECDD3', 0.84, '#99F6E4', 0.82],
  ['0,320 65,455 0,520', '#FDA4AF', 0.72, '#BAE6FD', 0.76],
  ['135,345 245,275 225,405', '#A7F3D0', 0.7, '#FED7AA', 0.7],
  ['135,345 225,405 145,485', '#DDD6FE', 0.68, '#FECDD3', 0.66],
  ['65,455 135,345 145,485', '#BAE6FD', 0.72, '#A7F3D0', 0.74],
  ['225,405 245,275 320,360', '#E0E7FF', 0.54, '#BAE6FD', 0.52],
  ['225,405 320,360 305,470', '#99F6E4', 0.44, '#FED7AA', 0.44],
  ['320,360 375,260 455,335', '#C7D2FE', 0.36, '#DDD6FE', 0.36],
  ['0,520 65,455 85,610', '#DDD6FE', 0.8, '#A7F3D0', 0.78],
  ['65,455 145,485 85,610', '#BAE6FD', 0.76, '#FED7AA', 0.74],
  ['145,485 225,405 215,545', '#A7F3D0', 0.64, '#BAE6FD', 0.62],
  ['145,485 215,545 170,635', '#C4B5FD', 0.56, '#FDE68A', 0.54],
  ['85,610 145,485 170,635', '#FECDD3', 0.62, '#FECDD3', 0.62],
  ['225,405 305,470 215,545', '#BAE6FD', 0.45, '#FECDD3', 0.44],
  ['0,520 85,610 0,700', '#BAE6FD', 0.82, '#FED7AA', 0.8],
  ['0,700 85,610 75,770', '#A7F3D0', 0.76, '#FECDD3', 0.76],
  ['85,610 170,635 75,770', '#DDD6FE', 0.65, '#A7F3D0', 0.65],
  ['170,635 215,545 255,675', '#99F6E4', 0.45, '#FED7AA', 0.45],
  ['170,635 255,675 145,785', '#BAE6FD', 0.48, '#BAE6FD', 0.48],
  ['75,770 170,635 145,785', '#FECDD3', 0.52, '#FED7AA', 0.52],
  ['0,700 75,770 0,855', '#DDD6FE', 0.78, '#99F6E4', 0.76],
  ['0,855 75,770 50,925', '#BAE6FD', 0.68, '#FECDD3', 0.68],
  ['75,770 145,785 95,900', '#A7F3D0', 0.42, '#FED7AA', 0.42],
  ['0,855 50,925 0,960', '#FECDD3', 0.62, '#BAE6FD', 0.62],
];

const ORIGAMI_RIDGES = [
  '0,0 95,88 180,175 245,275 320,360 305,470',
  '165,0 225,75 295,180 375,260 455,335',
  '320,0 375,92 445,172 525,245',
  '0,175 110,210 135,345 145,485 170,635 145,785',
  '0,520 85,610 75,770 50,925',
];

function OrigamiCluster({ side }) {
  const isLeft = side === 'left';
  const mask = isLeft
    ? 'radial-gradient(ellipse 96% 96% at 0% 0%, black 52%, rgba(0,0,0,0.6) 74%, transparent 98%)'
    : 'radial-gradient(ellipse 96% 96% at 100% 100%, black 52%, rgba(0,0,0,0.6) 74%, transparent 98%)';

  return (
    <svg
      className={`absolute ${isLeft ? 'top-0 left-0 animate-float' : 'bottom-0 right-0 animate-float-delayed'} w-[400px] sm:w-[580px] md:w-[760px] lg:w-[880px] h-[660px] sm:h-[820px] md:h-[940px] lg:h-[1020px] opacity-95 dark:opacity-50`}
      viewBox="0 0 840 960"
      preserveAspectRatio={isLeft ? 'xMinYMin meet' : 'xMaxYMax meet'}
      xmlns="http://www.w3.org/2000/svg"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <g transform={isLeft ? undefined : 'translate(840, 960) scale(-1, -1)'}>
        <g stroke="rgba(100, 116, 139, 0.24)" strokeWidth="1.1" strokeLinejoin="round">
          {ORIGAMI_FACETS.map(([pts, lFill, lOp, rFill, rOp], idx) => (
            <polygon key={idx} points={pts} fill={isLeft ? lFill : rFill} fillOpacity={isLeft ? lOp : rOp} />
          ))}
        </g>
        <g stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none">
          {ORIGAMI_RIDGES.map((pts, idx) => (
            <polyline key={idx} points={pts} />
          ))}
        </g>
      </g>
    </svg>
  );
}

const heroMetrics = [
  {
    value: '2+',
    label: 'Years frontend development experience',
    icon: Laptop,
    border: 'border-[#DDD6FE]',
    valueColor: 'text-[#4c1d95] dark:text-[#DDD6FE]',
    iconBg: 'bg-[#DDD6FE]/60 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300',
    delay: 0.42,
  },
  {
    value: '3+',
    label: 'Deployed enterprise web & mobile apps',
    icon: Smartphone,
    border: 'border-[#A7F3D0]',
    valueColor: 'text-emerald-700 dark:text-[#A7F3D0]',
    iconBg: 'bg-[#A7F3D0]/60 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
    delay: 0.5,
  },
  {
    value: '8+',
    label: 'Projects worked',
    icon: Layers,
    border: 'border-[#BAE6FD]',
    valueColor: 'text-blue-700 dark:text-[#BAE6FD]',
    iconBg: 'bg-[#BAE6FD]/60 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300',
    delay: 0.58,
  },
];

const slidesData = [
  {
    id: 'designer',
    title: 'Designer',
    caption: 'UI/UX Design & Glassmorphic Systems',
    previewGradient: 'from-[#eef2ff] to-[#e0f2fe] dark:from-[#0b1e4a] dark:to-[#1e3a8a]',
    renderVisual: ({ darkMode, isActive, isReady }) => (
      <AnimatedSlideFrame
        id="designer"
        badgeText="01 • Designer"
        badgeColors="bg-white/80 dark:bg-[#0f2557]/85 text-purple-800 dark:text-purple-200 border-purple-200/70 dark:border-purple-400/30"
        isActive={isActive}
        isReady={isReady}
      >
        <DesignerSlide darkMode={darkMode} isActive={isActive && isReady} />
      </AnimatedSlideFrame>
    )
  },
  {
    id: 'developer',
    title: 'Developer',
    caption: 'Full-Stack Engineering & API Architecture',
    previewGradient: 'from-[#eff6ff] to-[#ecfeff] dark:from-[#091b42] dark:to-[#122c68]',
    renderVisual: ({ darkMode, isActive, isReady }) => (
      <AnimatedSlideFrame
        id="developer"
        badgeText="02 • Developer"
        badgeColors="bg-white/80 dark:bg-[#0f2557]/85 text-blue-800 dark:text-sky-200 border-sky-200/70 dark:border-sky-400/30"
        isActive={isActive}
        isReady={isReady}
      >
        <DeveloperSlide darkMode={darkMode} isActive={isActive && isReady} />
      </AnimatedSlideFrame>
    )
  },
  {
    id: 'quote-slide',
    title: 'Core Principle',
    caption: 'Core Engineering Philosophy',
    previewGradient: 'from-[#e0f2fe] to-[#ede9fe] dark:from-[#0a1c47] dark:to-[#172e6e]',
    renderVisual: ({ typewriterText, cursorVisible, isActive, isReady, darkMode }) => (
      <AnimatedSlideFrame
        id="quote-slide"
        badgeText="03 • Core Principle"
        badgeColors="bg-white/80 dark:bg-[#0f2557]/85 text-indigo-800 dark:text-cyan-200 border-indigo-200/70 dark:border-cyan-400/30"
        isActive={isActive}
        isReady={isReady}
      >
        <CorePrincipleSlide
          darkMode={darkMode}
          isActive={isActive && isReady}
          typewriterText={typewriterText}
          cursorVisible={cursorVisible}
        />
      </AnimatedSlideFrame>
    )
  },
  {
    id: 'coder',
    title: 'Coder',
    caption: 'Clean Architecture & Algorithmic Precision',
    previewGradient: 'from-[#ecfdf5] to-[#f0fdfa] dark:from-[#091f44] dark:to-[#0f3057]',
    renderVisual: ({ darkMode, isActive, isReady }) => (
      <AnimatedSlideFrame
        id="coder"
        badgeText="04 • Coder"
        badgeColors="bg-white/80 dark:bg-[#0f2557]/85 text-emerald-800 dark:text-emerald-200 border-emerald-200/70 dark:border-emerald-400/30"
        isActive={isActive}
        isReady={isReady}
      >
        <CoderSlide darkMode={darkMode} isActive={isActive && isReady} />
      </AnimatedSlideFrame>
    )
  },
  {
    id: 'team-player',
    title: 'Team Player',
    caption: 'Agile Collaboration & Mentorship',
    previewGradient: 'from-[#fff7ed] to-[#f0f9ff] dark:from-[#0c1f4e] dark:to-[#172e6e]',
    renderVisual: ({ darkMode, isActive, isReady }) => (
      <AnimatedSlideFrame
        id="team-player"
        badgeText="05 • Team Player"
        badgeColors="bg-white/80 dark:bg-[#0f2557]/85 text-amber-800 dark:text-sky-200 border-amber-200/70 dark:border-sky-400/30"
        isActive={isActive}
        isReady={isReady}
      >
        <TeamPlayerSlide darkMode={darkMode} isActive={isActive && isReady} />
      </AnimatedSlideFrame>
    )
  }
];

export default function HeroComponent({ darkMode = false, isReady = true }) {
  // Start directly from third slide on initial page load (index 2)
  const [currentSlide, setCurrentSlide] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  const fullQuote = "There's no use case that can't be solved through code";
  const timerRef = useRef(null);

  // Auto slide loop every 5 seconds (starts only after loader stops)
  useEffect(() => {
    if (!isReady || isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, isReady]);

  // Typewriter effect on third slide (index 2)
  useEffect(() => {
    if (!isReady) return;
    if (currentSlide === 2) {
      setTypewriterText('');
      let index = 0;
      const typeInterval = setInterval(() => {
        if (index <= fullQuote.length) {
          setTypewriterText(fullQuote.slice(0, index));
          index++;
        } else {
          clearInterval(typeInterval);
        }
      }, 50);

      const cursorInterval = setInterval(() => {
        setCursorVisible((v) => !v);
      }, 500);

      return () => {
        clearInterval(typeInterval);
        clearInterval(cursorInterval);
      };
    }
  }, [currentSlide, isReady]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Helper to calculate card coverflow offset & styling
  const getSlideOffset = (index) => {
    let diff = (index - currentSlide + slidesData.length) % slidesData.length;
    if (diff > 2) diff -= slidesData.length;
    return diff; // -2, -1, 0, 1, 2
  };

  return (
      <section id="home" className="relative isolate min-h-[92vh] flex flex-col justify-center overflow-hidden pt-6 pb-16 md:pt-10 md:pb-24">

        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
          <OrigamiCluster side="left" />
          <OrigamiCluster side="right" />
        </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col items-center">

            {/* =========================================================================
            TOP SECTION: 3D COVERFLOW SLIDESHOW (LIKE SLIDE.JPG)
           ========================================================================= */}
            <div
              className="w-full mx-auto mb-10 md:mb-14 relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Coverflow Stage Container (65vh height) */}
              <div className="relative w-full h-[65vh] flex items-center justify-center overflow-hidden sm:overflow-visible">

                {/* Navigation Chevron Left */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                  className="absolute left-2 sm:left-6 md:left-10 z-40 p-2.5 sm:p-3.5 rounded-full bg-white/90 dark:bg-[#0f2557]/90 text-slate-700 dark:text-sky-100 shadow-soft hover:bg-white dark:hover:bg-[#172e6e] hover:scale-110 active:scale-95 transition-all duration-200 border border-white/60 dark:border-sky-400/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Navigation Chevron Right */}
                <button
                  onClick={handleNext}
                  aria-label="Next Slide"
                  className="absolute right-2 sm:right-6 md:right-10 z-40 p-2.5 sm:p-3.5 rounded-full bg-white/90 dark:bg-[#0f2557]/90 text-slate-700 dark:text-sky-100 shadow-soft hover:bg-white dark:hover:bg-[#172e6e] hover:scale-110 active:scale-95 transition-all duration-200 border border-white/60 dark:border-sky-400/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* 3D Stacked Cascading Slides */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {slidesData.map((slide, idx) => {
                    const offset = getSlideOffset(idx);
                    const isActive = offset === 0;

                    // 3D Coverflow positioning parameters
                    let xPercent = 0;
                    let scaleVal = 1;
                    let zIndexVal = 30;
                    let opacityVal = 1;

                    if (offset === 0) {
                      xPercent = 0;
                      scaleVal = 1;
                      zIndexVal = 30;
                      opacityVal = 1;
                    } else if (offset === -1) {
                      xPercent = -30;
                      scaleVal = 0.86;
                      zIndexVal = 20;
                      opacityVal = 0.85;
                    } else if (offset === -2) {
                      xPercent = -52;
                      scaleVal = 0.74;
                      zIndexVal = 10;
                      opacityVal = 0.5;
                    } else if (offset === 1) {
                      xPercent = 30;
                      scaleVal = 0.86;
                      zIndexVal = 20;
                      opacityVal = 0.85;
                    } else if (offset === 2) {
                      xPercent = 52;
                      scaleVal = 0.74;
                      zIndexVal = 10;
                      opacityVal = 0.5;
                    }

                    return (
                      <motion.div
                        key={slide.id}
                        onClick={() => !isActive && setCurrentSlide(idx)}
                        animate={{
                          x: `${xPercent}%`,
                          scale: scaleVal,
                          zIndex: zIndexVal,
                          opacity: opacityVal
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 26
                        }}
                        style={{
                          transformOrigin: 'center center'
                        }}
                        className={`absolute w-[60vw] min-w-[290px] h-[65vh] cursor-pointer transition-shadow duration-300 ${isActive ? 'cursor-default' : 'hover:opacity-100'
                          }`}
                      >
                        {/* Photo-frame mount */}
                        <div className="w-full h-full p-2 sm:p-3 rounded-3xl bg-white dark:bg-slate-900/80 shadow-2xl border border-white/90 dark:border-slate-700/80 flex flex-col justify-between overflow-hidden">
                          {/* Inner card canvas */}
                          <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${slide.previewGradient} shadow-inner overflow-hidden relative flex flex-col justify-between`}>
                            {slide.renderVisual({
                              typewriterText,
                              cursorVisible,
                              isActive,
                              isReady,
                              darkMode
                            })}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

              </div>

              {/* Centered Caption Banner below active card */}
              <div className="mt-4 text-center flex flex-col items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slidesData[currentSlide].id}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="inline-block px-5 sm:px-8 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-white/80 dark:border-slate-800 shadow-soft"
                  >
                    <span className="font-serif italic sm:text-base md:text-lg font-semibold text-slate-800 dark:text-slate-100 tracking-wide block">
                      {slidesData[currentSlide].caption}
                    </span>
                  </motion.div>
                </AnimatePresence>

                {/* Dot indicators */}
                <div className="flex items-center space-x-1 mt-3">
                  {slidesData.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setCurrentSlide(idx)}
                      className="p-2 flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400"
                      aria-label={`Jump to slide ${idx + 1}`}
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${currentSlide === idx
                            ? 'w-6 bg-[#7C3AED] dark:bg-[#DDD6FE]'
                            : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                          }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* =========================================================================
            BELOW THE SLIDESHOW:
            NAME, DEVELOPER|DESIGNER|CODER, AND BUILDING WITH PASSION LINES
           ========================================================================= */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="text-center max-w-4xl mx-auto space-y-4 pt-2"
            >

              {/* Top Pill Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="inline-flex items-center space-x-2 bg-white/75 dark:bg-slate-900/75 border border-white/70 dark:border-slate-800 px-4 py-1.5 rounded-full shadow-xs backdrop-blur-md"
              >
                <Sparkles className="w-4 h-4 text-[#7C3AED] animate-pulse" />
                <span className="text-xs font-bold tracking-wide uppercase text-slate-700 dark:text-slate-300">
                  Welcome to my portfolio
                </span>
              </motion.div>

              {/* Line 1: SANMATI MOHAN KUMAR */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5 }}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-[#1e293b] dark:text-white tracking-tight leading-tight"
              >
                SANMATI MOHAN KUMAR
              </motion.h1>

              {/* Line 2: DEVELOPER | DESIGNER | CODER */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.5 }}
                className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-wider bg-gradient-to-r from-[#4c1d95] via-[#2563EB] to-[#0D9488] dark:from-[#DDD6FE] dark:via-[#BAE6FD] dark:to-[#A7F3D0] bg-clip-text text-transparent animate-gradient-x"
              >
                DEVELOPER | DESIGNER | CODER
              </motion.h2>

              {/* Line 3: BUILDING WITH PASSION */}
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5 }}
                className="text-base sm:text-xl font-bold tracking-widest text-slate-600 dark:text-slate-300 uppercase"
              >
                BUILDING WITH PASSION
              </motion.h3>

              {/* Subtext description */}
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal pt-1">
                Transforming complex business requirements into high-performance web applications and live mobile experiences. Combining disciplined software engineering, modern cloud data architectures, and empathetic design craftsmanship.
              </p>

              {/* Action Call-To-Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white font-bold text-sm shadow-soft hover:shadow-soft-lg transition-shadow duration-200 flex items-center space-x-2 group card-shine"
                >
                  <span>Explore Featured Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 text-slate-800 dark:text-slate-200 font-bold text-sm border border-white/70 dark:border-slate-800 shadow-soft hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200"
                >
                  Let&apos;s Connect
                </motion.button>
              </div>

              {/* Key Metrics: 3 Cards directly below the hero text block */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 max-w-3xl mx-auto">
                {heroMetrics.map(({ value, label, icon: Icon, border, valueColor, iconBg, delay }) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay, duration: 0.45 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className={`p-4 rounded-3xl bg-white/75 dark:bg-slate-900/80 border ${border} dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 backdrop-blur-md text-left card-shine`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-3xl font-black ${valueColor}`}>{value}</span>
                      <div className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-snug">
                      {label}
                    </p>
                  </motion.div>
                ))}
              </div>

            </motion.div>

          </div>
      </section>
      );
}
