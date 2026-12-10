import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/* ============================================================================
   SLIDE 1: DESIGNER (Animated Flowing Waves + Interactive Dashboard & Mobile)
   ============================================================================ */
export function DesignerSlide({ darkMode, isActive }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-6 ${
        darkMode
          ? 'bg-gradient-to-br from-[#0b1e4a] via-[#172e6e] to-[#1e3a8a]'
          : 'bg-gradient-to-br from-[#DDD6FE] via-[#FCE7F3] to-[#BAE6FD]'
      }`}
    >
      {/* Background: Animated Flowing Abstract Waves */}
      <motion.svg
        animate={isActive ? { x: [0, -18, 0] } : { x: 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-[110%] h-full pointer-events-none"
        viewBox="0 0 800 450"
        preserveAspectRatio="none"
      >
        <path
          d="M-40,130 C140,40 280,210 460,100 C620,10 720,130 840,70 L840,-20 L-40,-20 Z"
          fill={darkMode ? '#4338ca' : '#C4B5FD'}
          fillOpacity={darkMode ? 0.35 : 0.78}
        />
        <path
          d="M-40,330 C160,240 310,380 510,280 C670,200 740,310 840,240 L840,470 L-40,470 Z"
          fill={darkMode ? '#0284c7' : '#7DD3FC'}
          fillOpacity={darkMode ? 0.32 : 0.72}
        />
        <path
          d="M-40,390 C180,330 360,430 560,345 C700,285 760,380 840,330 L840,470 L-40,470 Z"
          fill={darkMode ? '#db2777' : '#FDA4AF'}
          fillOpacity={darkMode ? 0.25 : 0.65}
        />
      </motion.svg>

      {/* Center Stage: Tablet Dashboard + Mobile Wireframe */}
      <div className="relative z-10 flex-1 flex items-center justify-center gap-3 sm:gap-5 pt-4">
        {/* Glassmorphic Tablet UI */}
        <motion.div
          animate={isActive ? { y: [0, -6, 0] } : { y: 0 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`relative w-[62%] max-w-[340px] h-[165px] sm:h-[215px] rounded-2xl p-3 border shadow-xl backdrop-blur-md flex flex-col justify-between ${
            darkMode
              ? 'bg-[#0f2355]/85 border-sky-300/30'
              : 'bg-white/88 border-purple-200/80'
          }`}
        >
          {/* Floating Aa | Tt Badge */}
          <motion.div
            animate={isActive ? { y: [0, -4, 0], rotate: [-1, 1, -1] } : {}}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute -top-4 right-4 px-3 py-1 rounded-xl border shadow-md flex items-center gap-2 text-xs sm:text-sm font-extrabold ${
              darkMode
                ? 'bg-[#142c66] border-sky-300/35 text-white'
                : 'bg-white border-purple-200 text-indigo-950'
            }`}
          >
            <span>Aa</span>
            <span className={darkMode ? 'text-sky-300 font-serif' : 'text-purple-600 font-serif'}>Tt</span>
          </motion.div>

          {/* Window Controls */}
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>

          {/* Animated SVG Chart */}
          <div className={`w-full h-[56%] rounded-xl p-2 ${darkMode ? 'bg-[#142c66]/80' : 'bg-slate-50/90'}`}>
            <svg className="w-full h-full" viewBox="0 0 220 80" fill="none">
              <motion.path
                d="M10,65 C45,35 75,55 110,25 C145,0 175,45 210,15"
                stroke="#8b5cf6"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={isActive ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
              />
              <motion.path
                d="M10,68 C45,52 75,66 110,45 C145,25 175,58 210,36"
                stroke="#38bdf8"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={isActive ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
                transition={{ duration: 2.4, delay: 0.2, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          {/* Bottom Swatches Pill */}
          <div className="flex items-center justify-between gap-2">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${darkMode ? 'bg-[#142c66] border-sky-400/25' : 'bg-slate-50 border-purple-100'}`}>
              {['#A7F3D0', '#DDD6FE', '#BAE6FD', '#FED7AA', '#FECDD3'].map((c, idx) => (
                <motion.span
                  key={c}
                  animate={isActive ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                  transition={{ duration: 2, delay: idx * 0.2, repeat: Infinity }}
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="flex gap-1">
              <span className="w-8 h-2 rounded-full bg-purple-400/70" />
              <span className="w-5 h-2 rounded-full bg-sky-400/70" />
            </div>
          </div>
        </motion.div>

        {/* Mobile Wireframe Card */}
        <motion.div
          animate={isActive ? { y: [4, -6, 4] } : { y: 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className={`w-[24%] max-w-[120px] h-[155px] sm:h-[200px] rounded-2xl p-2 border shadow-xl backdrop-blur-md flex flex-col justify-between ${
            darkMode
              ? 'bg-[#0f2355]/85 border-sky-300/30'
              : 'bg-white/90 border-purple-200/80'
          }`}
        >
          <div className="w-8 h-1 rounded-full bg-slate-300/60 mx-auto" />
          <div className={`w-full h-[44%] rounded-xl border flex items-center justify-center ${darkMode ? 'bg-[#142c66] border-purple-400/40' : 'bg-purple-50/70 border-purple-200'}`}>
            <svg className="w-full h-full opacity-45" viewBox="0 0 80 60">
              <line x1="4" y1="4" x2="76" y2="56" stroke="#8b5cf6" strokeWidth="1.5" />
              <line x1="76" y1="4" x2="4" y2="56" stroke="#8b5cf6" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-2.5 rounded-full bg-purple-500/75" />
            <div className="w-4/5 h-1.5 rounded-full bg-slate-400/40" />
          </div>
          <div className="flex justify-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-rose-400" />
            <span className="w-4 h-4 rounded-full bg-sky-400" />
            <span className="w-4 h-4 rounded-full bg-emerald-400" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Title */}
      <div className="relative z-10 text-center pb-1">
        <h3
          className={`text-2xl sm:text-4xl font-black tracking-[0.14em] bg-gradient-to-r ${
            darkMode
              ? 'from-[#c4b5fd] via-[#7dd3fc] to-[#f9a8d4]'
              : 'from-[#4c1d95] via-[#2563eb] to-[#db2777]'
          } bg-clip-text text-transparent`}
        >
          DESIGNER
        </h3>
        <p className={`text-[10px] sm:text-xs font-bold tracking-[0.24em] uppercase mt-0.5 ${darkMode ? 'text-[#93c5fd]' : 'text-[#6d28d9]'}`}>
          UI/UX &nbsp;|&nbsp; ARCHITECT
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 2: DEVELOPER (Blueprint Grid + Animated Circuit Data Pulses)
   ============================================================================ */
export function DeveloperSlide({ darkMode, isActive }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-6 ${
        darkMode
          ? 'bg-gradient-to-br from-[#091b42] to-[#122c68]'
          : 'bg-gradient-to-br from-[#BAE6FD] via-[#E0E7FF] to-[#A7F3D0]'
      }`}
    >
      {/* Background: Technical Blueprint Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: darkMode
            ? 'linear-gradient(to right, rgba(56,189,248,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.1) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />

      {/* Animated Circuit Data Pulses */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 450">
        {[
          { d: 'M120,165 L260,165 L325,215', color: '#38bdf8', delay: 0 },
          { d: 'M120,255 L240,255 L315,235', color: '#f59e0b', delay: 0.5 },
          { d: 'M680,165 L540,165 L475,215', color: '#34d399', delay: 0.3 },
          { d: 'M680,255 L560,255 L485,235', color: '#f472b6', delay: 0.8 }
        ].map((line, i) => (
          <g key={i}>
            <path d={line.d} fill="none" stroke={line.color} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
            <motion.path
              d={line.d}
              fill="none"
              stroke={line.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="24 180"
              animate={isActive ? { strokeDashoffset: [204, 0] } : { strokeDashoffset: 0 }}
              transition={{ duration: 2.2, delay: line.delay, repeat: Infinity, ease: 'linear' }}
            />
          </g>
        ))}
      </svg>

      {/* Top API / CI-CD Badges */}
      <div className="relative z-10 flex justify-center gap-6 sm:gap-16 pt-3">
        <motion.span
          animate={isActive ? { y: [0, -5, 0] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className={`px-3 py-1 rounded-xl border text-[10px] sm:text-xs font-extrabold shadow-md ${
            darkMode ? 'bg-[#0d245c] border-emerald-400/60 text-emerald-300' : 'bg-white border-emerald-400 text-emerald-700'
          }`}
        >
          REST API
        </motion.span>
        <motion.span
          animate={isActive ? { y: [-3, 3, -3] } : {}}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className={`px-3 py-1 rounded-xl border text-[10px] sm:text-xs font-extrabold shadow-md ${
            darkMode ? 'bg-[#0d245c] border-pink-400/60 text-pink-300' : 'bg-white border-pink-400 text-pink-600'
          }`}
        >
          CI / CD
        </motion.span>
      </div>

      {/* Center Ecosystem: Mobile + Central Monitor + DB Cylinder */}
      <div className="relative z-10 flex-1 flex items-center justify-center gap-4 sm:gap-8">
        {/* Mobile Node */}
        <motion.div
          animate={isActive ? { y: [0, -5, 0] } : {}}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`w-14 sm:w-20 h-24 sm:h-32 rounded-2xl border-2 p-2 flex flex-col items-center justify-center shadow-lg ${
            darkMode ? 'bg-[#0d245c]/90 border-sky-400' : 'bg-white border-blue-500'
          }`}
        >
          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center font-mono text-xs font-black ${darkMode ? 'border-sky-400 text-sky-300' : 'border-blue-500 text-blue-600'}`}>
            &lt;/&gt;
          </div>
        </motion.div>

        {/* Central Web Monitor */}
        <motion.div
          animate={isActive ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className={`w-[44%] max-w-[230px] h-28 sm:h-36 rounded-2xl border-2 p-3 shadow-2xl flex flex-col justify-between ${
            darkMode ? 'bg-[#0d245c]/95 border-sky-400' : 'bg-white border-blue-500'
          }`}
        >
          <div className={`w-full h-full rounded-xl p-2.5 space-y-2 ${darkMode ? 'bg-[#071538]' : 'bg-blue-50'}`}>
            {[
              { w: '55%', color: '#38bdf8', d: 0 },
              { w: '88%', color: '#34d399', d: 0.2 },
              { w: '72%', color: '#fbbf24', d: 0.4 },
              { w: '62%', color: '#a78bfa', d: 0.6 }
            ].map((bar, idx) => (
              <motion.div
                key={idx}
                animate={isActive ? { opacity: [0.6, 1, 0.6], scaleX: [0.92, 1, 0.92] } : {}}
                transition={{ duration: 2.2, delay: bar.d, repeat: Infinity }}
                style={{ width: bar.w, backgroundColor: bar.color, transformOrigin: 'left' }}
                className="h-2 sm:h-2.5 rounded-full"
              />
            ))}
          </div>
        </motion.div>

        {/* Database Cylinder */}
        <motion.div
          animate={isActive ? { y: [-4, 4, -4] } : {}}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          <div className="w-14 sm:w-20 h-20 sm:h-24 rounded-2xl bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#d97706] border-2 border-amber-200/70 shadow-lg flex flex-col justify-evenly p-1.5">
            <div className="w-full h-1.5 rounded-full bg-amber-100/70" />
            <div className="w-full h-1.5 rounded-full bg-amber-100/70" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Title */}
      <div className="relative z-10 text-center pb-1">
        <h3 className={`text-2xl sm:text-4xl font-black tracking-[0.14em] ${darkMode ? 'text-[#fbbf24]' : 'text-[#1d4ed8]'}`}>
          DEVELOPER
        </h3>
        <p className={`text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mt-0.5 ${darkMode ? 'text-[#e0f2fe]' : 'text-[#0f766e]'}`}>
          FULLSTACK &nbsp;|&nbsp; INTEGRATION SPECIALIST
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 3: CORE PRINCIPLE (Rotating Prism Rays + Levitating Cube + Typewriter)
   ============================================================================ */
export function CorePrincipleSlide({ darkMode, isActive, typewriterText, cursorVisible }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-6 ${
        darkMode
          ? 'bg-gradient-to-br from-[#0a1c47] via-[#172e6e] to-[#0c2357]'
          : 'bg-gradient-to-br from-[#BAE6FD] via-[#DDD6FE] to-[#FECDD3]'
      }`}
    >
      {/* Background: Subtle Pulsing Prism Sunburst Rays */}
      <motion.svg
        animate={isActive ? { rotate: [0, 6, 0], scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 800 450"
      >
        <g opacity={darkMode ? 0.25 : 0.72}>
          <polygon points="400,155 -80,-60 170,-60" fill={darkMode ? '#38bdf8' : '#7DD3FC'} />
          <polygon points="400,155 260,-60 470,-60" fill={darkMode ? '#818cf8' : '#C4B5FD'} />
          <polygon points="400,155 580,-60 880,-60" fill={darkMode ? '#34d399' : '#6EE7B7'} />
          <polygon points="400,155 880,60 880,260" fill={darkMode ? '#fb7185' : '#FDA4AF'} />
          <polygon points="400,155 -80,80 -80,260" fill={darkMode ? '#34d399' : '#FDBA74'} />
        </g>
      </motion.svg>

      {/* Upper-Center Levitating Holographic Cube + Orbiting Code Badges */}
      <div className="relative z-10 flex-1 flex items-center justify-center gap-4 sm:gap-8 pt-2">
        <motion.div
          animate={isActive ? { y: [-6, 6, -6], x: [-3, 3, -3] } : {}}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`px-3 py-1.5 rounded-xl border font-mono font-black text-xs sm:text-sm shadow-md ${
            darkMode ? 'bg-[#142c66]/90 border-sky-400 text-cyan-300' : 'bg-white/95 border-sky-400 text-sky-700'
          }`}
        >
          &lt;/&gt;
        </motion.div>

        <motion.div
          animate={isActive ? { y: [0, -10, 0] } : {}}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center"
        >
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 140 140">
            <polygon
              points="70,10 128,42 70,74 12,42"
              fill={darkMode ? 'rgba(56,189,248,0.65)' : 'rgba(165,243,252,0.85)'}
              stroke={darkMode ? '#67e8f9' : '#6366f1'}
              strokeWidth="2.5"
            />
            <polygon
              points="12,42 70,74 70,132 12,100"
              fill={darkMode ? 'rgba(29,78,216,0.75)' : 'rgba(147,197,253,0.82)'}
              stroke={darkMode ? '#67e8f9' : '#6366f1'}
              strokeWidth="2.5"
            />
            <polygon
              points="128,42 70,74 70,132 128,100"
              fill={darkMode ? 'rgba(13,148,136,0.75)' : 'rgba(186,230,253,0.85)'}
              stroke={darkMode ? '#67e8f9' : '#6366f1'}
              strokeWidth="2.5"
            />
          </svg>
          <span
            className={`absolute px-2.5 py-0.5 rounded-lg border font-mono font-black text-xs shadow-sm ${
              darkMode ? 'bg-[#0f2557] border-emerald-400 text-emerald-300' : 'bg-white border-emerald-400 text-emerald-700'
            }`}
          >
            =&gt;
          </span>
        </motion.div>

        <motion.div
          animate={isActive ? { y: [6, -6, 6], x: [3, -3, 3] } : {}}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`px-3 py-1.5 rounded-xl border font-mono font-black text-xs sm:text-sm shadow-md ${
            darkMode ? 'bg-[#142c66]/90 border-purple-400 text-purple-300' : 'bg-white/95 border-purple-400 text-purple-700'
          }`}
        >
          &#123; &#125;
        </motion.div>
      </div>

      {/* Live Typewriter Text Area */}
      <div className="relative z-10 text-center pb-2 px-2">
        <motion.span
          animate={isActive ? { opacity: [0.7, 1, 0.7] } : {}}
          transition={{ duration: 2.5, repeat: Infinity }}
          className={`text-[10px] sm:text-xs font-extrabold tracking-[0.26em] uppercase block mb-1.5 ${
            darkMode ? 'text-[#7dd3fc]' : 'text-[#4c1d95]'
          }`}
        >
          CORE PRINCIPLE
        </motion.span>
        <p
          className={`text-sm sm:text-xl md:text-2xl font-black tracking-tight leading-snug max-w-[92%] mx-auto min-h-[3rem] sm:min-h-[3.8rem] flex items-center justify-center ${
            darkMode ? 'text-white' : 'text-[#1e1b4b]'
          }`}
        >
          <span>
            &ldquo;{isActive ? typewriterText : "There's no use case that can't be solved through code"}&rdquo;
            <span
              className={`inline-block w-[3px] h-4 sm:h-6 ml-1.5 align-middle transition-opacity duration-75 ${
                darkMode ? 'bg-[#67e8f9]' : 'bg-[#7c3aed]'
              } ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
            />
          </span>
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 4: CODER (Hexagon Honeycomb + Live Code Typing -> Output Animation)
   ============================================================================ */
export function CoderSlide({ darkMode, isActive }) {
  const codeLines = [
    { text: "import { CleanCode } from './core';", color: darkMode ? 'text-purple-300' : 'text-purple-700' },
    { text: 'export function solveUseCase() {', color: darkMode ? 'text-pink-300' : 'text-pink-600' },
    { text: "  const app = buildScalable();", color: darkMode ? 'text-sky-300' : 'text-sky-700' },
    { text: '  return app.deploy();', color: darkMode ? 'text-emerald-300' : 'text-emerald-700' },
    { text: '}', color: darkMode ? 'text-pink-300' : 'text-pink-600' }
  ];

  const fullCode = codeLines.map((l) => l.text).join('\n');
  const [typedLength, setTypedLength] = useState(fullCode.length);
  const [outputStep, setOutputStep] = useState(3);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 450);
    return () => clearInterval(cursorTimer);
  }, []);

  useEffect(() => {
    if (!isActive) {
      setTypedLength(fullCode.length);
      setOutputStep(3);
      return;
    }

    setTypedLength(0);
    setOutputStep(0);

    let count = 0;
    let t1;
    let t2;
    let t3;

    const typeTimer = setInterval(() => {
      count += 1;
      setTypedLength(count);
      if (count >= fullCode.length) {
        clearInterval(typeTimer);
        t1 = setTimeout(() => setOutputStep(1), 180);
        t2 = setTimeout(() => setOutputStep(2), 620);
        t3 = setTimeout(() => setOutputStep(3), 1080);
      }
    }, 18);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isActive, fullCode.length]);

  // Split typed characters back into per-line slices
  let remaining = typedLength;
  const renderedLines = codeLines.map((line, idx) => {
    const slice = line.text.slice(0, Math.max(0, remaining));
    const isLineActive = remaining >= 0 && remaining <= line.text.length;
    remaining -= line.text.length + 1; // +1 for newline
    return { ...line, slice, isLineActive, idx };
  });

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-6 ${
        darkMode
          ? 'bg-gradient-to-br from-[#091f44] to-[#0f3057]'
          : 'bg-gradient-to-br from-[#A7F3D0] via-[#CCFBF1] to-[#BAE6FD]'
      }`}
    >
      {/* Background: Geometric Hexagon Honeycomb Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66ZM28 164L0 148L0 114L28 98L56 114L56 148L28 164Z' fill='none' stroke='${
            darkMode ? '%2334d399' : '%2310b981'
          }' stroke-opacity='0.28' stroke-width='1.5'/%3E%3C/svg%3E")`
        }}
      />

      {/* Center IDE Window + Floating </> Badge */}
      <div className="relative z-10 flex-1 flex items-center justify-center gap-3 sm:gap-5 pt-4">
        <div
          className={`w-[78%] max-w-[390px] rounded-2xl border-2 overflow-hidden shadow-2xl ${
            darkMode ? 'bg-[#0c1f4a]/95 border-emerald-400/70' : 'bg-white/95 border-emerald-400'
          }`}
        >
          {/* IDE Top Bar */}
          <div className={`px-3 py-1.5 flex items-center justify-between ${darkMode ? 'bg-[#142d6b]' : 'bg-emerald-50'}`}>
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className={`font-mono text-[10px] font-bold ${darkMode ? 'text-sky-300' : 'text-emerald-800'}`}>
              Architecture.tsx
            </span>
          </div>

          {/* Live Typed Code Lines */}
          <div className="px-3 py-2.5 sm:px-4 sm:py-3 font-mono text-[10px] sm:text-xs font-bold space-y-1 min-h-[104px] sm:min-h-[118px]">
            {renderedLines.map((line) => (
              <div key={line.idx} className={`${line.color} flex items-center gap-2 min-h-[16px]`}>
                <span className="text-[9px] opacity-40 select-none w-3 text-right">{line.idx + 1}</span>
                <span className="truncate">
                  {line.slice}
                  {isActive && line.isLineActive && typedLength < fullCode.length && (
                    <span
                      className={`inline-block w-[2px] h-3.5 ml-0.5 align-middle ${
                        darkMode ? 'bg-emerald-300' : 'bg-emerald-600'
                      } ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
                    />
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Animated Terminal Output Panel */}
          <div
            className={`mx-2.5 mb-2.5 px-3 py-2 rounded-xl font-mono text-[9px] sm:text-[10px] space-y-0.5 border min-h-[54px] transition-all duration-300 ${
              darkMode
                ? 'bg-[#071538] border-emerald-400/25 text-slate-200'
                : 'bg-slate-900 border-emerald-500/30 text-slate-100'
            }`}
          >
            <div className="flex items-center justify-between text-[8px] uppercase tracking-wider text-slate-400 pb-0.5">
              <span>Output Console</span>
              <span>{outputStep >= 3 ? 'DONE' : typedLength >= fullCode.length ? 'RUNNING...' : 'EDITING'}</span>
            </div>

            {outputStep >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sky-300 truncate"
              >
                &gt; Running Architecture.tsx...
              </motion.div>
            )}
            {outputStep >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-amber-300 truncate"
              >
                ✓ Output: &quot;Built with passion &amp; precision!&quot;
              </motion.div>
            )}
            {outputStep >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-emerald-400 font-bold truncate"
              >
                ✓ 42/42 Unit &amp; Integration Tests Passed
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Floating </> Badge */}
        <motion.div
          animate={isActive ? { y: [-6, 6, -6], rotate: [-2, 2, -2] } : {}}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className={`hidden sm:flex flex-col items-center justify-center w-24 h-24 rounded-2xl border-2 shadow-xl ${
            darkMode ? 'bg-[#0c1f4a]/95 border-sky-400 text-sky-300' : 'bg-white/95 border-sky-400 text-sky-600'
          }`}
        >
          <span className="font-mono font-black text-2xl">&lt;/&gt;</span>
          <span className="text-[9px] font-extrabold text-emerald-500 mt-1">TYPESCRIPT</span>
        </motion.div>
      </div>

      {/* Bottom Title */}
      <div className="relative z-10 text-center pb-1">
        <h3 className={`text-2xl sm:text-4xl font-black tracking-[0.14em] ${darkMode ? 'text-[#34d399]' : 'text-[#047857]'}`}>
          CODER
        </h3>
        <p className={`text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mt-0.5 ${darkMode ? 'text-[#e2e8f0]' : 'text-[#0f172a]'}`}>
          CLEAN ARCHITECT &nbsp;|&nbsp; ALGORITHM ENTHUSIAST
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 5: TEAM PLAYER (Rotating Orbital Rings + Kanban Hub & Floating Avatars)
   ============================================================================ */
export function TeamPlayerSlide({ darkMode, isActive }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-4 sm:p-6 ${
        darkMode
          ? 'bg-gradient-to-br from-[#0c1f4e] to-[#172e6e]'
          : 'bg-gradient-to-br from-[#FED7AA] via-[#FECDD3] to-[#BAE6FD]'
      }`}
    >
      {/* Background: Slowly Rotating Concentric Orbital Rings */}
      <motion.svg
        animate={isActive ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 800 450"
      >
        <circle
          cx="400"
          cy="195"
          r="115"
          fill="none"
          stroke={darkMode ? 'rgba(125,211,252,0.22)' : 'rgba(59,130,246,0.2)'}
          strokeWidth="2"
        />
        <circle
          cx="400"
          cy="195"
          r="175"
          fill="none"
          stroke={darkMode ? 'rgba(125,211,252,0.2)' : 'rgba(59,130,246,0.18)'}
          strokeWidth="2"
          strokeDasharray="12 10"
        />
        <circle
          cx="400"
          cy="195"
          r="240"
          fill="none"
          stroke={darkMode ? 'rgba(125,211,252,0.14)' : 'rgba(59,130,246,0.14)'}
          strokeWidth="2"
        />
      </motion.svg>

      {/* Center Agile Sprint Hub + 4 Animated Team Avatars */}
      <div className="relative z-10 flex-1 flex items-center justify-center gap-3 sm:gap-6 pt-3">
        {/* Left Avatar Pair */}
        <div className="flex flex-col gap-3">
          {[
            { bg: '#2563eb', ring: '#38bdf8', label: 'FE', d: 0 },
            { bg: '#7c3aed', ring: '#a78bfa', label: 'UX', d: 0.4 }
          ].map((av, idx) => (
            <motion.div
              key={idx}
              animate={isActive ? { y: [0, -5, 0] } : {}}
              transition={{ duration: 3, delay: av.d, repeat: Infinity, ease: 'easeInOut' }}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center font-extrabold text-xs text-white shadow-lg"
              style={{ backgroundColor: av.bg, borderColor: av.ring }}
            >
              {av.label}
            </motion.div>
          ))}
        </div>

        {/* Center Kanban Sprint Board */}
        <motion.div
          animate={isActive ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className={`w-[56%] max-w-[260px] rounded-2xl border-2 p-3 shadow-2xl ${
            darkMode ? 'bg-[#0e245a]/95 border-blue-400' : 'bg-white/95 border-indigo-400'
          }`}
        >
          <p className={`text-[10px] sm:text-xs font-black text-center tracking-wider mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            AGILE SPRINT BOARD
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { title: 'TO DO', c1: '#BAE6FD', c2: '#DDD6FE', tc: 'text-slate-500', d: 0 },
              { title: 'DOING', c1: '#FED7AA', c2: '#FECDD3', tc: 'text-blue-500', d: 0.3 },
              { title: 'DONE', c1: '#A7F3D0', c2: '#A7F3D0', tc: 'text-emerald-500', d: 0.6 }
            ].map((col) => (
              <div key={col.title} className={`rounded-xl p-1.5 space-y-1.5 ${darkMode ? 'bg-[#142c66]' : 'bg-slate-100'}`}>
                <span className={`block text-[8px] font-extrabold text-center ${col.tc}`}>{col.title}</span>
                <motion.div
                  animate={isActive ? { opacity: [0.75, 1, 0.75] } : {}}
                  transition={{ duration: 2.2, delay: col.d, repeat: Infinity }}
                  className="h-5 sm:h-6 rounded-md"
                  style={{ backgroundColor: col.c1 }}
                />
                <motion.div
                  animate={isActive ? { opacity: [1, 0.75, 1] } : {}}
                  transition={{ duration: 2.2, delay: col.d, repeat: Infinity }}
                  className="h-5 sm:h-6 rounded-md"
                  style={{ backgroundColor: col.c2 }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Avatar Pair */}
        <div className="flex flex-col gap-3">
          {[
            { bg: '#059669', ring: '#34d399', label: 'BE', d: 0.2 },
            { bg: '#db2777', ring: '#fb7185', label: 'QA', d: 0.6 }
          ].map((av, idx) => (
            <motion.div
              key={idx}
              animate={isActive ? { y: [-4, 4, -4] } : {}}
              transition={{ duration: 3.2, delay: av.d, repeat: Infinity, ease: 'easeInOut' }}
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center font-extrabold text-xs text-white shadow-lg"
              style={{ backgroundColor: av.bg, borderColor: av.ring }}
            >
              {av.label}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Title */}
      <div className="relative z-10 text-center pb-1">
        <h3
          className={`text-2xl sm:text-4xl font-black tracking-[0.14em] bg-gradient-to-r ${
            darkMode ? 'from-[#7dd3fc] to-[#6ee7b7]' : 'from-[#2563eb] to-[#0d9488]'
          } bg-clip-text text-transparent`}
        >
          TEAM PLAYER
        </h3>
        <p className={`text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mt-0.5 ${darkMode ? 'text-[#e0f2fe]' : 'text-[#0f766e]'}`}>
          AGILE COLLABORATOR &nbsp;|&nbsp; MENTOR &amp; BUILDER
        </p>
      </div>
    </div>
  );
}
