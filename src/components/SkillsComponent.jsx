import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Terminal,
  Zap,
  Cpu,
  Bug,
  CheckCircle2,
  Bot
} from 'lucide-react';
import { 
  SiAngular, 
  SiReact, 
  SiFlutter,
  SiTailwindcss,
  SiFramer,
  SiVite,
  SiHtml5, 
  SiCss, 
  SiSass, 
  SiTypescript, 
  SiJavascript, 
  SiJquery, 
  SiMaterialdesign,
  SiPostgresql,
  SiSelenium,
  SiCucumber,
  SiPostman,
  SiFastapi,
  SiGraphql,
  SiSwagger,
  SiJenkins,
  SiDart,
  SiOpenjdk,
  SiPython,
  SiApachespark,
  SiDatabricks,
  SiVercel,
  SiFirebase,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiJira,
  SiGooglegemini
} from 'react-icons/si';
import { FaAws, FaInvision } from 'react-icons/fa6';
import { RiOpenaiFill } from 'react-icons/ri';
import { skillCategories } from '../data/skills';
import SectionEmptySpaceOrigami from './OrigamiBackground';

// Map icon identifiers to real icons with graceful fallback
const iconMap = {
  SiAngular,
  SiReact,
  SiFlutter,
  SiTailwindcss,
  SiFramer,
  SiVite,
  SiHtml5,
  SiCss,
  SiSass,
  SiTypescript,
  SiJavascript,
  SiJquery,
  SiMaterialdesign,
  SiPostgresql,
  SiSelenium,
  SiCucumber,
  SiPostman,
  SiFastapi,
  SiGraphql,
  SiSwagger,
  SiJenkins,
  SiDart,
  SiOpenjdk,
  SiPython,
  SiApachespark,
  SiDatabricks,
  SiVercel,
  SiFirebase,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiJira,
  SiGooglegemini,
  FaAws,
  FaInvision,
  RiOpenaiFill,
  Zap,
  Terminal,
  Bug,
  Layers,
  Cpu,
  Sparkles,
  CheckCircle2,
  Bot
};

export default function SkillsComponent() {
  const getCategoryHeaderStyle = (accent) => {
    switch (accent) {
      case 'mint':
        return 'from-[#A7F3D0]/75 via-[#A7F3D0]/35 to-[#BAE6FD]/25 dark:from-emerald-500/20 dark:via-slate-800/80 dark:to-slate-900/80 text-emerald-900 dark:text-emerald-200 border-emerald-300/60 dark:border-emerald-500/25';
      case 'sky':
        return 'from-[#BAE6FD]/75 via-[#BAE6FD]/35 to-[#DDD6FE]/25 dark:from-sky-500/20 dark:via-slate-800/80 dark:to-slate-900/80 text-sky-900 dark:text-sky-200 border-sky-300/60 dark:border-sky-500/25';
      case 'peach':
        return 'from-[#FED7AA]/75 via-[#FED7AA]/35 to-[#FECDD3]/25 dark:from-amber-500/20 dark:via-slate-800/80 dark:to-slate-900/80 text-amber-900 dark:text-amber-200 border-amber-300/60 dark:border-amber-500/25';
      case 'rose':
        return 'from-[#FECDD3]/75 via-[#FECDD3]/35 to-[#DDD6FE]/25 dark:from-rose-500/20 dark:via-slate-800/80 dark:to-slate-900/80 text-rose-900 dark:text-rose-200 border-rose-300/60 dark:border-rose-500/25';
      default:
        return 'from-[#DDD6FE]/75 via-[#DDD6FE]/35 to-[#BAE6FD]/25 dark:from-purple-500/20 dark:via-slate-800/80 dark:to-slate-900/80 text-purple-900 dark:text-purple-200 border-purple-300/60 dark:border-purple-500/25';
    }
  };

  const getCategoryCardBorder = (accent) => {
    switch (accent) {
      case 'mint':
        return 'border-[#A7F3D0] dark:border-emerald-500/30';
      case 'sky':
        return 'border-[#BAE6FD] dark:border-sky-500/30';
      case 'peach':
        return 'border-[#FED7AA] dark:border-amber-500/30';
      case 'rose':
        return 'border-[#FECDD3] dark:border-rose-500/30';
      default:
        return 'border-[#DDD6FE] dark:border-purple-500/30';
    }
  };

  const getSkillItemStyle = (accent) => {
    switch (accent) {
      case 'mint':
        return 'bg-[#A7F3D0]/45 dark:bg-slate-800/75 border-emerald-300/70 dark:border-slate-700/80 hover:bg-[#A7F3D0]/70 dark:hover:bg-slate-800';
      case 'sky':
        return 'bg-[#BAE6FD]/45 dark:bg-slate-800/75 border-sky-300/70 dark:border-slate-700/80 hover:bg-[#BAE6FD]/70 dark:hover:bg-slate-800';
      case 'peach':
        return 'bg-[#FED7AA]/45 dark:bg-slate-800/75 border-amber-300/70 dark:border-slate-700/80 hover:bg-[#FED7AA]/70 dark:hover:bg-slate-800';
      case 'rose':
        return 'bg-[#FECDD3]/45 dark:bg-slate-800/75 border-rose-300/70 dark:border-slate-700/80 hover:bg-[#FECDD3]/70 dark:hover:bg-slate-800';
      default:
        return 'bg-[#DDD6FE]/45 dark:bg-slate-800/75 border-purple-300/70 dark:border-slate-700/80 hover:bg-[#DDD6FE]/70 dark:hover:bg-slate-800';
    }
  };

  const renderSkillIcon = (iconName, color, skillName) => {
    const IconComponent = iconMap[iconName];
    if (IconComponent) {
      return <IconComponent className="w-5 h-5 shrink-0" style={{ color }} />;
    }
    // Graceful fallback for logos without dedicated icons
    return (
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0 shadow-xs"
        style={{ backgroundColor: color || '#7C3AED' }}
      >
        {skillName.slice(0, 2).toUpperCase()}
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={2} />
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
              Technical Matrix
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Technical Skills
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">
            A comprehensive overview of competencies across frontend engineering, automated testing, cloud pipelines, and AI-accelerated workflows.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Categories Grid: 9 distinct category cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className={`relative overflow-hidden bg-white/85 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border ${getCategoryCardBorder(category.accent)} shadow-soft hover:shadow-soft-lg transition-shadow duration-300 p-6 flex flex-col justify-between card-shine`}
            >
              <div className="relative z-10">
                {/* Category Header */}
                <div className={`p-3.5 rounded-2xl bg-gradient-to-r ${getCategoryHeaderStyle(category.accent)} border mb-5`}>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {category.categoryName}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                    {category.description}
                  </p>
                </div>

                {/* Sub-cards: Individual Technology Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                      className={`flex items-center space-x-2.5 p-2.5 rounded-2xl border shadow-2xs hover:shadow-xs transition-colors duration-200 cursor-default ${getSkillItemStyle(category.accent)}`}
                    >
                      {renderSkillIcon(skill.icon, skill.color, skill.name)}
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Count Pill */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                <span>Total Technologies</span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300">
                  {category.skills.length}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
