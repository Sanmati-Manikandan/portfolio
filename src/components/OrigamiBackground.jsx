import React from 'react';
import { motion } from 'framer-motion';

/**
 * Decorative origami & doodle motifs placed in the empty outer margins and
 * section whitespace of sections BELOW the HeroComponent.
 */
export default function SectionEmptySpaceOrigami({ variant = 0 }) {
  const configs = [
    // Variant 0 (About)
    [
      { pos: 'top-6 -left-4 sm:left-4 lg:left-10', size: 'lg', type: 'wing', c1: '#DDD6FE', c2: '#C4B5FD', rot: -16 },
      { pos: 'top-8 -right-4 sm:right-4 lg:right-12', size: 'lg', type: 'squiggle', color: '#FED7AA', rot: 8 },
      { pos: 'hidden md:block top-14 left-[20%]', size: 'sm', type: 'dots', color: '#A7F3D0', rot: -10 },
      { pos: 'top-[42%] -left-6 sm:left-2 lg:left-8', size: 'md', type: 'star', c1: '#FDE68A', c2: '#FCD34D', rot: 14 },
      { pos: 'top-[46%] -right-6 sm:right-3 lg:right-8', size: 'lg', type: 'diamond', c1: '#A7F3D0', c2: '#6EE7B7', rot: 20 },
      { pos: 'hidden lg:block bottom-[24%] left-[16%]', size: 'sm', type: 'loop', color: '#FECDD3', rot: -12 },
      { pos: 'bottom-6 -left-3 sm:left-6 lg:left-14', size: 'lg', type: 'plane', c1: '#BAE6FD', c2: '#7DD3FC', rot: 14 },
      { pos: 'bottom-8 -right-4 sm:right-8 lg:right-16', size: 'md', type: 'wing', c1: '#FECDD3', c2: '#FDA4AF', rot: 24 },
    ],
    // Variant 1 (Projects - taller section with more vertical empty space)
    [
      { pos: 'top-6 -left-4 sm:left-5 lg:left-12', size: 'lg', type: 'squiggle', color: '#FECDD3', rot: -6 },
      { pos: 'top-6 -right-4 sm:right-5 lg:right-12', size: 'lg', type: 'plane', c1: '#DDD6FE', c2: '#C4B5FD', rot: -14 },
      { pos: 'top-[25%] -left-6 sm:left-2 lg:left-6', size: 'lg', type: 'wing', c1: '#BAE6FD', c2: '#7DD3FC', rot: 18 },
      { pos: 'top-[28%] -right-6 sm:right-2 lg:right-6', size: 'md', type: 'star', c1: '#FED7AA', c2: '#FDBA74', rot: -18 },
      { pos: 'top-[52%] -left-5 sm:left-3 lg:left-8', size: 'md', type: 'loop', color: '#A7F3D0', rot: 12 },
      { pos: 'top-[50%] -right-6 sm:right-3 lg:right-8', size: 'lg', type: 'wing', c1: '#A7F3D0', c2: '#6EE7B7', rot: -20 },
      { pos: 'bottom-[22%] -left-6 sm:left-3 lg:left-10', size: 'lg', type: 'diamond', c1: '#FED7AA', c2: '#FDBA74', rot: -22 },
      { pos: 'bottom-[20%] -right-5 sm:right-4 lg:right-10', size: 'md', type: 'dots', color: '#DDD6FE', rot: 15 },
      { pos: 'bottom-6 -left-3 sm:left-8 lg:left-16', size: 'md', type: 'star', c1: '#BAE6FD', c2: '#7DD3FC', rot: 10 },
      { pos: 'bottom-6 -right-4 sm:right-6 lg:right-14', size: 'lg', type: 'diamond', c1: '#FECDD3', c2: '#FDA4AF', rot: 16 },
    ],
    // Variant 2 (Skills)
    [
      { pos: 'top-6 -left-4 sm:left-4 lg:left-12', size: 'lg', type: 'diamond', c1: '#A7F3D0', c2: '#6EE7B7', rot: 15 },
      { pos: 'top-8 -right-4 sm:right-4 lg:right-12', size: 'lg', type: 'squiggle', color: '#BAE6FD', rot: 10 },
      { pos: 'hidden md:block top-16 right-[19%]', size: 'sm', type: 'dots', color: '#FED7AA', rot: 8 },
      { pos: 'top-[40%] -left-6 sm:left-2 lg:left-8', size: 'md', type: 'loop', color: '#DDD6FE', rot: -14 },
      { pos: 'top-[45%] -right-6 sm:right-2 lg:right-8', size: 'lg', type: 'plane', c1: '#FECDD3', c2: '#FDA4AF', rot: -20 },
      { pos: 'bottom-8 -left-4 sm:left-6 lg:left-14', size: 'lg', type: 'wing', c1: '#DDD6FE', c2: '#C4B5FD', rot: 22 },
      { pos: 'bottom-6 -right-4 sm:right-6 lg:right-14', size: 'lg', type: 'star', c1: '#FDE68A', c2: '#FCD34D', rot: -12 },
      { pos: 'hidden lg:block bottom-12 left-[22%]', size: 'sm', type: 'squiggle', color: '#A7F3D0', rot: -8 },
    ],
    // Variant 3 (Experience - timeline leaves wide alternating left/right empty spaces)
    [
      { pos: 'top-6 -left-4 sm:left-5 lg:left-12', size: 'lg', type: 'plane', c1: '#FED7AA', c2: '#FDBA74', rot: 12 },
      { pos: 'top-8 -right-4 sm:right-5 lg:right-12', size: 'lg', type: 'wing', c1: '#A7F3D0', c2: '#6EE7B7', rot: -16 },
      { pos: 'top-[30%] left-4 sm:left-10 lg:left-[10%]', size: 'md', type: 'loop', color: '#BAE6FD', rot: 16 },
      { pos: 'top-[28%] right-4 sm:right-10 lg:right-[10%]', size: 'lg', type: 'diamond', c1: '#DDD6FE', c2: '#C4B5FD', rot: -18 },
      { pos: 'top-[58%] left-3 sm:left-8 lg:left-[8%]', size: 'lg', type: 'star', c1: '#FDE68A', c2: '#FCD34D', rot: 22 },
      { pos: 'top-[56%] right-3 sm:right-8 lg:right-[8%]', size: 'md', type: 'squiggle', color: '#FECDD3', rot: -10 },
      { pos: 'bottom-6 -left-4 sm:left-6 lg:left-14', size: 'lg', type: 'diamond', c1: '#FECDD3', c2: '#FDA4AF', rot: 24 },
      { pos: 'bottom-8 -right-4 sm:right-6 lg:right-14', size: 'lg', type: 'plane', c1: '#BAE6FD', c2: '#7DD3FC', rot: -20 },
    ],
    // Variant 4 (Academics)
    [
      { pos: 'top-6 -left-4 sm:left-4 lg:left-12', size: 'lg', type: 'wing', c1: '#BAE6FD', c2: '#7DD3FC', rot: -20 },
      { pos: 'top-6 -right-4 sm:right-4 lg:right-12', size: 'lg', type: 'plane', c1: '#FECDD3', c2: '#FDA4AF', rot: 20 },
      { pos: 'top-[32%] -left-6 sm:left-3 lg:left-8', size: 'md', type: 'dots', color: '#DDD6FE', rot: -12 },
      { pos: 'top-[35%] -right-6 sm:right-3 lg:right-8', size: 'lg', type: 'diamond', c1: '#FED7AA', c2: '#FDBA74', rot: 16 },
      { pos: 'bottom-[26%] -left-5 sm:left-4 lg:left-10', size: 'lg', type: 'star', c1: '#A7F3D0', c2: '#6EE7B7', rot: -15 },
      { pos: 'bottom-[24%] -right-5 sm:right-4 lg:right-10', size: 'md', type: 'loop', color: '#BAE6FD', rot: 18 },
      { pos: 'bottom-6 -left-3 sm:left-6 lg:left-14', size: 'lg', type: 'squiggle', color: '#A7F3D0', rot: -8 },
      { pos: 'bottom-6 -right-4 sm:right-6 lg:right-14', size: 'lg', type: 'wing', c1: '#DDD6FE', c2: '#C4B5FD', rot: 14 },
    ],
    // Variant 5 (Contact)
    [
      { pos: 'top-6 -left-4 sm:left-4 lg:left-12', size: 'lg', type: 'plane', c1: '#A7F3D0', c2: '#6EE7B7', rot: -14 },
      { pos: 'top-8 -right-4 sm:right-4 lg:right-12', size: 'lg', type: 'squiggle', color: '#FED7AA', rot: 12 },
      { pos: 'hidden md:block top-14 left-[22%]', size: 'sm', type: 'star', c1: '#FECDD3', c2: '#FDA4AF', rot: 18 },
      { pos: 'top-[46%] -left-6 sm:left-2 lg:left-8', size: 'md', type: 'loop', color: '#BAE6FD', rot: -16 },
      { pos: 'top-[48%] -right-6 sm:right-2 lg:right-8', size: 'lg', type: 'wing', c1: '#DDD6FE', c2: '#C4B5FD', rot: 18 },
      { pos: 'bottom-6 -left-4 sm:left-6 lg:left-14', size: 'lg', type: 'diamond', c1: '#BAE6FD', c2: '#7DD3FC', rot: -24 },
      { pos: 'bottom-6 -right-4 sm:right-6 lg:right-14', size: 'md', type: 'dots', color: '#A7F3D0', rot: 10 },
    ],
  ];

  const items = configs[variant % configs.length];

  const sizeClass = {
    sm: 'w-20 h-20 sm:w-28 sm:h-28',
    md: 'w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44',
    lg: 'w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56',
  };

  const wideSizeClass = {
    sm: 'w-28 h-14 sm:w-36 sm:h-16',
    md: 'w-32 h-16 sm:w-44 sm:h-20',
    lg: 'w-40 h-20 sm:w-52 sm:h-24',
  };

  const renderShape = (shape) => {
    const dim = sizeClass[shape.size || 'lg'];
    const wideDim = wideSizeClass[shape.size || 'lg'];
    const rotStyle = shape.rot ? { transform: `rotate(${shape.rot}deg)` } : undefined;

    if (shape.type === 'squiggle') {
      return (
        <svg className={`${wideDim} opacity-75 dark:opacity-30`} viewBox="0 0 120 48" fill="none" style={rotStyle}>
          <path d="M6 28 Q20 6, 36 28 T66 28 T96 28" stroke={shape.color} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M16 38 Q30 22, 44 38 T74 38" stroke={shape.color} strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="108" cy="14" r="5" fill="#DDD6FE" />
          <circle cx="10" cy="12" r="3.5" fill={shape.color} />
        </svg>
      );
    }

    if (shape.type === 'loop') {
      return (
        <svg className={`${dim} opacity-75 dark:opacity-28`} viewBox="0 0 100 100" fill="none" style={rotStyle}>
          <path
            d="M14 68 C24 22, 62 18, 56 48 C50 74, 24 58, 44 38 C64 18, 86 38, 84 68"
            stroke={shape.color}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="84" cy="22" r="5" fill={shape.color} fillOpacity="0.85" />
          <circle cx="20" cy="82" r="3.5" fill="#FDE68A" />
        </svg>
      );
    }

    if (shape.type === 'dots') {
      return (
        <svg className={`${dim} opacity-75 dark:opacity-28`} viewBox="0 0 100 100" fill="none" style={rotStyle}>
          <circle cx="24" cy="28" r="8" fill={shape.color} />
          <circle cx="54" cy="20" r="5" fill="#FDE68A" />
          <circle cx="76" cy="42" r="9" fill={shape.color} fillOpacity="0.7" />
          <circle cx="38" cy="60" r="11" fill={shape.color} fillOpacity="0.55" />
          <circle cx="68" cy="76" r="6" fill="#DDD6FE" />
          <path d="M18 78 L30 78 M24 72 L24 84" stroke={shape.color} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    }

    if (shape.type === 'star') {
      return (
        <svg className={`${dim} opacity-75 dark:opacity-25 drop-shadow-xs`} viewBox="-44 -44 88 88" style={rotStyle}>
          <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinejoin="round">
            <polygon points="0,-38 11,-11 0,0" fill={shape.c1} />
            <polygon points="0,-38 -11,-11 0,0" fill={shape.c2} />
            <polygon points="38,0 11,-11 0,0" fill={shape.c2} />
            <polygon points="38,0 11,11 0,0" fill={shape.c1} />
            <polygon points="0,38 11,11 0,0" fill={shape.c2} />
            <polygon points="0,38 -11,11 0,0" fill={shape.c1} />
            <polygon points="-38,0 -11,11 0,0" fill={shape.c1} />
            <polygon points="-38,0 -11,-11 0,0" fill={shape.c2} />
          </g>
        </svg>
      );
    }

    if (shape.type === 'wing') {
      return (
        <svg className={`${dim} opacity-75 dark:opacity-25 drop-shadow-xs`} viewBox="-48 -40 96 84" style={rotStyle}>
          <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinejoin="round">
            <polygon points="-38,16 0,-28 8,22" fill={shape.c1} />
            <polygon points="0,-28 42,8 8,22" fill={shape.c2} />
            <polygon points="-38,16 8,22 -6,34" fill={shape.c2} fillOpacity="0.85" />
          </g>
        </svg>
      );
    }

    if (shape.type === 'plane') {
      return (
        <svg className={`${dim} opacity-75 dark:opacity-25 drop-shadow-xs`} viewBox="-46 -36 92 76" style={rotStyle}>
          <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinejoin="round">
            <polygon points="-36,4 38,-22 -4,14" fill={shape.c1} />
            <polygon points="38,-22 14,28 -4,14" fill={shape.c2} />
            <polygon points="-4,14 4,30 -16,18" fill={shape.c2} fillOpacity="0.85" />
          </g>
        </svg>
      );
    }

    return (
      <svg className={`${dim} opacity-75 dark:opacity-25 drop-shadow-xs`} viewBox="-36 -40 72 80" style={rotStyle}>
        <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinejoin="round">
          <polygon points="0,-32 28,0 0,6" fill={shape.c1} />
          <polygon points="0,-32 -28,0 0,6" fill={shape.c2} />
          <polygon points="0,32 28,0 0,6" fill={shape.c2} fillOpacity="0.88" />
          <polygon points="0,32 -28,0 0,6" fill={shape.c1} fillOpacity="0.92" />
        </g>
      </svg>
    );
  };

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {items.map((item, idx) => {
        const yRange = idx % 2 === 0 ? [-10, 12, -10] : [10, -12, 10];
        const xRange = idx % 3 === 0 ? [-5, 6, -5] : [4, -5, 4];
        const rotRange = idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3];
        const duration = 5.5 + (idx % 4) * 1.4;
        const delay = (idx % 5) * 0.35;

        return (
          <motion.div
            key={idx}
            className={`absolute ${item.pos}`}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: (idx % 4) * 0.08, ease: 'easeOut' }}
          >
            <motion.div
              animate={{
                y: yRange,
                x: xRange,
                rotate: rotRange,
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay,
              }}
            >
              {renderShape(item)}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
