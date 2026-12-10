import React from 'react';
import { motion } from 'framer-motion';

export default function FooterComponent() {
  return (
    <footer className="w-full py-8 border-t border-purple-200/70 dark:border-sky-400/20 bg-gradient-to-r from-[#DDD6FE]/45 via-[#BAE6FD]/45 to-[#A7F3D0]/45 dark:from-[#0a1636]/90 dark:via-[#0f2354]/90 dark:to-[#0a1636]/90 backdrop-blur-md animate-gradient-x">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2"
      >
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 tracking-wide">
          &copy;2026 SANMATI MOHAN KUMAR. All Rights Reserved.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-500 flex items-center justify-center space-x-1">
          <span>Engineered with React.js, Tailwind CSS &amp; Framer Motion</span>
        </p>
      </motion.div>
    </footer>
  );
}

