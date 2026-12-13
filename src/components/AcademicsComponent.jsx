import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';
import { academicQualifications, professionalCourses } from '../data/academics';
import SectionEmptySpaceOrigami from './OrigamiBackground';

import sastraLogo from '../assets/sastra.png';
import pmistLogo from '../assets/pmist.png';
import bluegenixLogo from '../assets/bluegenix.png';
import testleafLogo from '../assets/testleaf.png';

const academicLogos = {
  'mca-sastra': sastraLogo,
  'bca-pmist': pmistLogo
};

const courseLogos = {
  'cloud-data-eng': bluegenixLogo,
  'automation-testing': testleafLogo
};

export default function AcademicsComponent() {
  return (
    <section id="academics" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={4} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Main Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/70 dark:bg-slate-900/70 border border-purple-200 dark:border-slate-800 px-4 py-1.5 rounded-full shadow-xs mb-3">
            <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Education &amp; Specializations
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Academic &amp; Certifications
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Subsection 1: Academic Qualifications */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#DDD6FE]/60 dark:bg-purple-950/60 flex items-center justify-center text-purple-800 dark:text-[#DDD6FE] font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Academic Qualifications
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Formal university degrees and academic honors
              </p>
            </div>
          </div>

          {/* Two cards side by side on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {academicQualifications.map((degree, dIdx) => {
              const logoSrc = academicLogos[degree.id];
              const isMca = dIdx === 0;
              return (
                <motion.div
                  key={degree.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: dIdx * 0.12 }}
                  whileHover={{ y: -6 }}
                  className={`relative overflow-hidden p-6 sm:p-8 rounded-4xl bg-white/95 dark:bg-slate-900/80 backdrop-blur-md border ${
                    isMca ? 'border-[#DDD6FE]' : 'border-[#FED7AA]'
                  } dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex flex-col justify-between group card-shine`}
                >
                  <div className="relative z-10">
                    {/* Top Row: College Logo on Left, Details on Right */}
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 rounded-3xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-xs border border-purple-100 dark:border-sky-400/30 group-hover:scale-105 transition-transform overflow-hidden">
                        <img
                          src={logoSrc}
                          alt={`${degree.college} Logo`}
                          width="64"
                          height="64"
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                          {degree.course}
                        </h4>
                        <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#DDD6FE] mt-0.5">
                          {degree.college}
                        </p>
                        <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{degree.duration}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                      {degree.summary}
                    </p>
                  </div>

                  {/* Bottom Stats: CGPA & Honors (using varied soft pastel accents) */}
                  <div className="relative z-10 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-2xl text-xs font-bold border ${
                        isMca
                          ? 'bg-[#BAE6FD]/50 dark:bg-sky-500/20 text-sky-950 dark:text-sky-200 border-sky-300/60 dark:border-sky-400/30'
                          : 'bg-[#FED7AA]/50 dark:bg-amber-500/20 text-amber-950 dark:text-amber-200 border-amber-300/60 dark:border-amber-400/30'
                      }`}
                    >
                      <span>CGPA:</span>
                      <span className="text-sm font-extrabold">{degree.cgpa}</span>
                    </div>

                    <div
                      className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-2xl text-xs font-bold border ${
                        isMca
                          ? 'bg-[#A7F3D0]/50 dark:bg-emerald-500/20 text-emerald-950 dark:text-emerald-200 border-emerald-300/60 dark:border-emerald-400/30'
                          : 'bg-[#FECDD3]/50 dark:bg-rose-500/20 text-rose-950 dark:text-rose-200 border-rose-300/60 dark:border-rose-400/30'
                      }`}
                    >
                      <Award className={`w-4 h-4 ${isMca ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}`} />
                      <span>{degree.honors}</span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Subsection 2: Courses Undertaken */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#FED7AA]/70 dark:bg-amber-500/20 flex items-center justify-center text-amber-900 dark:text-[#FED7AA] font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Courses Undertaken
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Specialized industry engineering programs and full-stack testing accreditations
              </p>
            </div>
          </div>

          {/* Two cards side by side on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {professionalCourses.map((course, cIdx) => {
              const logoSrc = courseLogos[course.id];
              const isCloud = cIdx === 0;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: cIdx * 0.12 }}
                  whileHover={{ y: -6 }}
                  className={`relative overflow-hidden p-6 sm:p-8 rounded-4xl bg-white/95 ${
                    isCloud
                      ? 'border-[#BAE6FD]'
                      : 'border-[#A7F3D0]'
                  } dark:bg-slate-900/80 backdrop-blur-md border dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex flex-col justify-between group card-shine`}
                >

                  <div className="relative z-10">
                    {/* Top Row: Institute Logo on Left, Details on Right */}
                    <div className="flex items-start space-x-4 mb-5">
                      <div className="w-16 h-16 rounded-3xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-soft border border-purple-200/70 dark:border-slate-700 group-hover:scale-105 transition-transform overflow-hidden">
                        <img
                          src={logoSrc}
                          alt={`${course.institute} Logo`}
                          width="64"
                          height="64"
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                          {course.course}
                        </h4>
                        <p className={`text-sm font-bold mt-0.5 ${isCloud ? 'text-[#0284C7] dark:text-[#BAE6FD]' : 'text-[#059669] dark:text-[#A7F3D0]'}`}>
                          {course.institute}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs mt-2.5">
                          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full font-semibold bg-[#FECDD3]/55 dark:bg-rose-500/20 text-rose-900 dark:text-rose-200 border border-rose-300/60 dark:border-rose-400/30">
                            <MapPin className="w-3 h-3" />
                            <span>{course.location}</span>
                          </span>
                          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full font-semibold bg-[#FED7AA]/55 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-300/60 dark:border-amber-400/30">
                            <Calendar className="w-3 h-3" />
                            <span>{course.duration}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Course Description */}
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium mb-5 bg-slate-50/90 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-2xs">
                      {course.description}
                    </p>

                    {/* Core Competencies Groups (cycling through all 5 soft pastel accents) */}
                    <div className="space-y-3 mb-1">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-600 dark:text-purple-200 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#FED7AA]" />
                        <span>Core Competencies</span>
                      </span>
                      {course.competencyGroups.map((group, gIdx) => {
                        const groupThemes = [
                          {
                            box: 'bg-[#BAE6FD]/35 dark:bg-slate-800/70 border-sky-200/80 dark:border-slate-700',
                            chip: 'bg-white/95 dark:bg-slate-900/90 text-sky-900 dark:text-sky-200 border-sky-300/60 dark:border-slate-700'
                          },
                          {
                            box: 'bg-[#A7F3D0]/35 dark:bg-slate-800/70 border-emerald-200/80 dark:border-slate-700',
                            chip: 'bg-white/95 dark:bg-slate-900/90 text-emerald-900 dark:text-emerald-200 border-emerald-300/60 dark:border-slate-700'
                          },
                          {
                            box: 'bg-[#DDD6FE]/35 dark:bg-slate-800/70 border-purple-200/80 dark:border-slate-700',
                            chip: 'bg-white/95 dark:bg-slate-900/90 text-purple-900 dark:text-purple-200 border-purple-300/60 dark:border-slate-700'
                          },
                          {
                            box: 'bg-[#FED7AA]/35 dark:bg-slate-800/70 border-amber-200/80 dark:border-slate-700',
                            chip: 'bg-white/95 dark:bg-slate-900/90 text-amber-900 dark:text-amber-200 border-amber-300/60 dark:border-slate-700'
                          },
                          {
                            box: 'bg-[#FECDD3]/35 dark:bg-slate-800/70 border-rose-200/80 dark:border-slate-700',
                            chip: 'bg-white/95 dark:bg-slate-900/90 text-rose-900 dark:text-rose-200 border-rose-300/60 dark:border-slate-700'
                          }
                        ];
                        const theme = groupThemes[(gIdx + cIdx * 2) % groupThemes.length];
                        return (
                          <div key={gIdx} className={`p-3.5 rounded-2xl border ${theme.box}`}>
                            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 block mb-2">
                              {group.title}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border shadow-2xs hover:scale-105 transition-transform ${theme.chip}`}
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

