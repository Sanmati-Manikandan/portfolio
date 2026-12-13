import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/logo.png';

const paintSplashes = [
  {
    color: '#A855F7',
    path: 'M50,12 C62,6 76,16 74,28 C88,30 92,46 80,56 C90,68 78,84 64,78 C58,92 40,92 36,78 C20,86 10,70 20,56 C8,46 14,28 28,28 C26,14 38,8 50,12 Z',
    rot: -15,
    delay: 0.05,
    scaleTo: 1.45,
  },
  {
    color: '#38BDF8',
    path: 'M48,8 C66,10 82,22 78,38 C92,46 88,66 72,70 C74,86 56,94 44,82 C28,90 14,76 22,60 C8,50 12,30 28,26 C26,12 36,6 48,8 Z',
    rot: 25,
    delay: 0.25,
    scaleTo: 1.35,
  },
  {
    color: '#F43F5E',
    path: 'M52,14 C68,8 84,24 76,40 C90,52 80,74 64,74 C58,90 36,88 32,72 C14,76 8,54 22,42 C12,26 28,10 42,18 Z',
    rot: 60,
    delay: 0.45,
    scaleTo: 1.28,
  },
  {
    color: '#10B981',
    path: 'M50,10 C64,14 78,24 72,38 C88,48 82,70 66,72 C62,88 42,90 36,76 C18,80 12,60 22,46 C10,34 22,14 38,18 Z',
    rot: -40,
    delay: 0.65,
    scaleTo: 1.22,
  },
];

const splashDroplets = [
  { angle: 12, dist: 96, r: 9, color: '#A855F7', delay: 0.1 },
  { angle: 48, dist: 112, r: 7, color: '#38BDF8', delay: 0.25 },
  { angle: 82, dist: 94, r: 10, color: '#10B981', delay: 0.35 },
  { angle: 118, dist: 116, r: 6, color: '#F59E0B', delay: 0.45 },
  { angle: 155, dist: 98, r: 9, color: '#F43F5E', delay: 0.55 },
  { angle: 196, dist: 110, r: 8, color: '#EC4899', delay: 0.65 },
  { angle: 232, dist: 95, r: 7, color: '#6366F1', delay: 0.75 },
  { angle: 268, dist: 114, r: 9, color: '#14B8A6', delay: 0.85 },
  { angle: 304, dist: 100, r: 6, color: '#F59E0B', delay: 0.95 },
  { angle: 338, dist: 108, r: 8, color: '#38BDF8', delay: 1.05 },
];

export default function PageLoader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#e7e6fc] dark:bg-[#0a1636] text-slate-900 dark:text-white overflow-hidden select-none"
        >
          {/* Ambient Paint Glow */}
          <motion.div
            animate={{
              scale: [0.95, 1.25, 1],
              rotate: [0, 90, 180],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#DDD6FE] via-[#BAE6FD] via-[#A7F3D0] to-[#FECDD3] dark:from-purple-600/30 dark:via-sky-500/30 dark:to-rose-500/30 blur-3xl pointer-events-none"
          />

          {/* Paint Splash Burst Stage + Center Logo */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-4">
            {/* Layered Organic SVG Paint Splashes */}
            {paintSplashes.map((splash, idx) => (
              <motion.svg
                key={idx}
                viewBox="0 0 100 100"
                initial={{ scale: 0.15, opacity: 0, rotate: splash.rot - 25 }}
                animate={{
                  scale: [0.2, splash.scaleTo, splash.scaleTo * 0.92, 0.2],
                  opacity: [0, 0.72, 0.5, 0],
                  rotate: [splash.rot - 20, splash.rot, splash.rot + 12, splash.rot - 20],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: splash.delay,
                  ease: 'easeOut',
                }}
                className="absolute w-28 h-28 pointer-events-none"
              >
                <path d={splash.path} fill={splash.color} fillOpacity="0.68" />
                <circle cx="14" cy="18" r="3.5" fill={splash.color} />
                <circle cx="88" cy="22" r="2.8" fill={splash.color} />
                <circle cx="84" cy="84" r="3.8" fill={splash.color} />
                <circle cx="16" cy="82" r="2.5" fill={splash.color} />
              </motion.svg>
            ))}

            {/* Radiating Paint Droplets */}
            {splashDroplets.map((d, idx) => {
              const rad = (d.angle * Math.PI) / 180;
              const tx = Math.cos(rad) * d.dist;
              const ty = Math.sin(rad) * d.dist;
              return (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: [0, tx * 0.85, tx * 1.05],
                    y: [0, ty * 0.85, ty * 1.05],
                    scale: [0.3, 1.35, 0],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: 1.45,
                    repeat: Infinity,
                    delay: d.delay,
                    ease: 'easeOut',
                  }}
                  style={{
                    width: d.r * 2,
                    height: d.r * 1.5,
                    backgroundColor: d.color,
                    borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
                    transform: `rotate(${d.angle}deg)`,
                  }}
                  className="absolute pointer-events-none"
                />
              );
            })}

            {/* Center Logo Card */}
            <motion.div
              animate={{ scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-3xl bg-white/95 dark:bg-slate-900/90 p-2 shadow-soft-lg border-2 border-white/90 dark:border-sky-400/40 flex items-center justify-center relative z-10"
            >
              <img
                src={logoImg}
                alt="Sanmati Mohan Kumar"
                width="48"
                height="48"
                className="w-full h-full object-contain rounded-2xl"
              />
            </motion.div>
          </div>

          {/* Animated Name & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center space-y-1.5 px-4 relative z-10"
          >
            <h2 className="text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r from-[#7C3AED] via-[#2563EB] via-[#10B981] to-[#F43F5E] dark:from-[#DDD6FE] dark:via-[#BAE6FD] dark:to-[#A7F3D0] bg-clip-text text-transparent animate-gradient-x">
              SANMATI MOHAN KUMAR
            </h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300">
              Developer &bull; Designer &bull; Coder
            </p>
          </motion.div>

          {/* 3-Second Progress Bar */}
          <div className="mt-6 w-56 h-2 rounded-full bg-white/75 dark:bg-slate-800 overflow-hidden border border-purple-200/70 dark:border-slate-700 relative z-10 shadow-xs">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3, ease: 'easeInOut' }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[#7C3AED] via-[#38BDF8] via-[#10B981] to-[#F43F5E]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
