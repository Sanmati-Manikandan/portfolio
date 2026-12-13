import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Building2, Sparkles, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/experience';
import crescoworksLogo from '../assets/crescoworks.png';
import SectionEmptySpaceOrigami from './OrigamiBackground';

export default function ExperienceComponent() {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={3} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/70 dark:bg-slate-900/70 border border-purple-200 dark:border-slate-800 px-4 py-1.5 rounded-full shadow-xs mb-3">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Career Trajectory
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">
            A chronological timeline of impactful contributions, production releases, and UI/mobile engineering milestones.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Central Connecting Timeline Line (All 5 soft pastel colors) */}
          <div className="absolute top-0 bottom-0 left-6 lg:left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#DDD6FE] via-[#BAE6FD] via-[#A7F3D0] via-[#FED7AA] to-[#FECDD3] dark:from-purple-500/40 dark:via-sky-500/40 dark:to-rose-500/40 rounded-full" />

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="relative flex flex-col lg:flex-row items-center"
                >
                  {/* Timeline Center Marker Node */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.08 }}
                    className="absolute left-6 lg:left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-[#DDD6FE] dark:border-purple-600 flex items-center justify-center shadow-soft z-20"
                  >
                    {index === 0 && (
                      <span className="absolute inset-0 rounded-full bg-purple-400/35 animate-ping pointer-events-none" />
                    )}
                    <Briefcase className="w-5 h-5 text-[#7C3AED] dark:text-[#DDD6FE] relative z-10" />
                  </motion.div>

                  {/* Left Column (Desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={`w-full lg:w-1/2 pl-16 lg:pl-0 ${
                      isEven ? 'lg:pr-12 lg:text-right' : 'lg:order-2 lg:pl-12 lg:text-left'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className={`relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/95 via-[#fdf2f8]/80 to-[#fff7ed]/80 dark:bg-none dark:bg-slate-900/80 backdrop-blur-md border border-[#FECDD3] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 group card-shine ${
                        isEven ? 'text-left' : 'text-left'
                      }`}
                    >
                      <div className="relative z-10">
                      {/* Top Header: Company Logo, Role, Company */}
                      <div className="flex items-start space-x-4 mb-4">
                        {/* Company Logo Badge */}
                        <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-xs border border-purple-200/60 dark:border-sky-400/30 group-hover:scale-105 transition-transform overflow-hidden">
                          <img
                            src={crescoworksLogo}
                            alt={`${exp.company} Logo`}
                            width="48"
                            height="48"
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                            {exp.role}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm font-semibold text-[#7C3AED] dark:text-[#DDD6FE] mt-0.5">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{exp.company}</span>
                          </div>
                        </div>
                      </div>

                      {/* Location & Duration Badges */}
                      <div className="flex flex-wrap gap-2.5 mb-4">
                        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#DDD6FE]/60 dark:bg-purple-500/20 text-purple-950 dark:text-purple-200 border border-purple-300/70 dark:border-purple-400/30 shadow-2xs">
                          <Calendar className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#DDD6FE]" />
                          <span>{exp.duration}</span>
                        </span>
                        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FED7AA]/65 dark:bg-amber-500/20 text-amber-950 dark:text-amber-200 border border-amber-300/70 dark:border-amber-400/30 shadow-2xs">
                          <MapPin className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FED7AA]" />
                          <span>{exp.location}</span>
                        </span>
                      </div>

                      {/* Full Job Description */}
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-4">
                        {exp.description}
                      </p>

                      {/* Key Highlights Bullet points (cycling all soft pastel accents) */}
                      <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                        {exp.highlights.map((h, hIdx) => {
                          const iconColors = [
                            'text-purple-500 dark:text-purple-300',
                            'text-sky-500 dark:text-sky-300',
                            'text-emerald-500 dark:text-emerald-300',
                            'text-rose-500 dark:text-rose-300'
                          ];
                          return (
                            <div key={hIdx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${iconColors[hIdx % iconColors.length]}`} />
                              <span>{h}</span>
                            </div>
                          );
                        })}
                      </div>

                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Empty side for alternating balance on desktop */}
                  <div
                    className={`hidden lg:block w-1/2 ${
                      isEven ? 'order-2 pl-12' : 'order-1 pr-12 text-right'
                    }`}
                  >
                    <div className="inline-flex items-center space-x-2 bg-white/60 dark:bg-slate-900/60 px-4 py-2 rounded-2xl border border-white/60 dark:border-slate-800 shadow-xs">
                      <span className="text-sm font-extrabold text-slate-500 dark:text-slate-400 font-mono">
                        {exp.period}
                      </span>
                      <span className="text-xs font-semibold text-[#7C3AED] dark:text-[#DDD6FE]">
                        {exp.company}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

