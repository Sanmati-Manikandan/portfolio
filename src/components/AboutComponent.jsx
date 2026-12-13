import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, ShieldCheck, TrendingUp, CheckCircle, Award } from 'lucide-react';
import profileImg from '../assets/profile.webp';
import SectionEmptySpaceOrigami from './OrigamiBackground';

const philosophies = [
  {
    number: '01',
    title: 'Purpose-Driven Craftsmanship',
    accent: 'lavender',
    icon: Compass,
    iconColor: '#7C3AED',
    bgTint: 'bg-[#DDD6FE]/30 dark:bg-purple-950/30',
    borderTint: 'border-[#DDD6FE] dark:border-purple-800/40',
    description: 'Software should solve real problems. I am committed to clean architecture, robust performance, and intuitive user experiences that bridge the gap between complexity and simplicity.'
  },
  {
    number: '02',
    title: 'Disciplined Execution',
    accent: 'mint',
    icon: ShieldCheck,
    iconColor: '#059669',
    bgTint: 'bg-[#A7F3D0]/30 dark:bg-emerald-950/30',
    borderTint: 'border-[#A7F3D0] dark:border-emerald-800/40',
    description: 'Great products are built through consistent, methodical daily progress. By combining structured workflows with rigorous testing, I ensure reliability at every layer of the stack.'
  },
  {
    number: '03',
    title: 'Continuous Evolution',
    accent: 'peach',
    icon: TrendingUp,
    iconColor: '#D97706',
    bgTint: 'bg-[#FED7AA]/30 dark:bg-amber-950/30',
    borderTint: 'border-[#FED7AA] dark:border-amber-800/40',
    description: 'Technology moves fast, and so do I. I approach engineering with a lifelong learning mindset—continually expanding my expertise across web, mobile, and cloud ecosystems.'
  }
];

export default function AboutComponent() {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={0} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/70 dark:bg-slate-900/70 border border-purple-200 dark:border-slate-800 px-4 py-1.5 rounded-full shadow-xs mb-3">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Personal Narrative
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Two-Column About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">

          {/* Left Column: Still profile image with animated light pulse passing through the border */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">

              {/* Soft static pastel backdrop glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] dark:from-sky-500/20 dark:via-indigo-500/20 dark:to-cyan-500/20 rounded-4xl blur-md opacity-45 -z-10" />

              {/* Border container with traveling light pulse */}
              <div className="relative p-[3px] rounded-4xl overflow-hidden bg-purple-200/70 dark:bg-slate-800 shadow-sm dark:shadow-[0_8px_22px_-6px_rgba(56,189,248,0.22)]">
                {/* Rotating conic light pulse passing along the border */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                  style={{
                    background:
                      'conic-gradient(from 0deg, transparent 0deg 322deg, rgba(168, 85, 247, 0.45) 334deg, #38BDF8 348deg, #34D399 356deg, transparent 360deg)',
                  }}
                  className="absolute inset-[-60%] pointer-events-none"
                />

                {/* Still inner profile card */}
                <div className="relative p-3 bg-gradient-to-br from-white/95 via-[#eff6ff]/95 to-[#fdf2f8]/95 dark:bg-none dark:bg-slate-900 rounded-[calc(2rem-3px)]">
                  <img
                    src={profileImg}
                    alt="Sanmati Mohan Kumar Profile"
                    width="384"
                    height="494"
                    className="w-72 sm:w-80 md:w-96 h-auto rounded-3xl object-cover shadow-xs dark:shadow-[0_4px_14px_-4px_rgba(56,189,248,0.2)]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-900 p-3.5 rounded-3xl shadow-soft border border-purple-100 dark:border-slate-800 flex items-center space-x-3 z-10">
                <div className="w-10 h-10 rounded-2xl bg-[#A7F3D0]/60 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-800 dark:text-emerald-300 font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                    MCA &bull; Distinction
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    SASTRA University
                  </span>
                </div>
              </div>

              {/* Role Badge */}
              <div className="absolute -top-3 -left-3 bg-white dark:bg-slate-900 px-3.5 py-2 rounded-2xl shadow-soft border border-purple-100 dark:border-slate-800 flex items-center space-x-2 z-10">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Full-Stack &amp; Mobile
                </span>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Professional Biography */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-white/90 via-[#f5f3ff]/85 to-[#ecfeff]/85 dark:bg-none dark:bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 rounded-4xl border border-[#DDD6FE] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 space-y-4 card-shine">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED] dark:text-[#DDD6FE] block">
                Engineering Biography
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                Bridging elegant interfaces with scalable distributed systems
              </h3>

              {/* Exact Biography Text with Bold Tech Stack */}
              <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                &ldquo;I am a Full-Stack and Mobile Software Engineer with a Master’s in Computer Applications and a strong foundation in building scalable, user-centric web and cross-platform applications. My core technical expertise spans <strong className="font-extrabold text-slate-900 dark:text-white">Angular</strong>, <strong className="font-extrabold text-slate-900 dark:text-white">Node.js</strong>, <strong className="font-extrabold text-slate-900 dark:text-white">Firebase</strong>, <strong className="font-extrabold text-slate-900 dark:text-white">TypeScript</strong>, <strong className="font-extrabold text-slate-900 dark:text-white">JavaScript</strong>, <strong className="font-extrabold text-slate-900 dark:text-white">Flutter</strong>, and  <strong className="font-extrabold text-slate-900 dark:text-white">React.js</strong>, complemented by hands-on experience in cloud data engineering and automated API testing. Passionate about clean code and intuitive architecture, I enjoy transforming complex requirements into seamless digital experiences—from robust progressive web apps to live mobile solutions on the Google Play Store. Always eager to solve challenging engineering problems and build products that make an impact.&rdquo;
              </p>

              {/* Quick Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Production Flutter on Google Play Store</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>High-traffic Angular ATS Platforms</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Cloud Data Engineering (AWS &amp; Spark)</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Automated API &amp; BDD Test Suites</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* My Philosophies Subsection */}
        <div className="mt-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Core Principles
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              My Philosophies
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophies.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className={`p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-slate-900/80 border ${item.borderTint} shadow-soft hover:shadow-soft-lg transition-shadow duration-300 backdrop-blur-md relative overflow-hidden group card-shine`}
                >
                  {/* Subtle top pastel banner */}
                  <div className={`h-1.5 w-full absolute top-0 left-0 ${item.bgTint}`} />

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-400 dark:text-slate-500 font-mono">
                      {item.number}
                    </span>
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.12 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                      className={`w-10 h-10 rounded-2xl ${item.bgTint} flex items-center justify-center`}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                    </motion.div>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#7C3AED] dark:group-hover:text-[#DDD6FE] transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

