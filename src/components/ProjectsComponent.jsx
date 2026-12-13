import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Sparkles, Lock, ArrowUpRight, GraduationCap } from 'lucide-react';
import { SiReact, SiAngular, SiFlutter, SiAndroid, SiDotnet } from 'react-icons/si';
import { featuredProjects, academicProjects } from '../data/projects';
import CaseStudyModal from './CaseStudyModal';
import SectionEmptySpaceOrigami from './OrigamiBackground';
import { trackEvent } from '../utils/analytics';

export default function ProjectsComponent({ darkMode = false }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Angular', 'React', 'Flutter'];
  const filteredProjects =
    activeFilter === 'All'
      ? featuredProjects
      : featuredProjects.filter((p) => {
          const stack = p.techStack.join(' ').toLowerCase();
          return stack.includes(activeFilter.toLowerCase()) || p.iconType === activeFilter.toLowerCase();
        });

  const openCaseStudy = (proj) => {
    trackEvent('case_study_open', { project_id: proj.id, project_title: proj.title });
    setSelectedProject(proj);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const renderTechIcon = (type) => {
    switch (type) {
      case 'react':
        return <SiReact className="w-5 h-5 text-[#0284C7]" />;
      case 'angular':
        return <SiAngular className="w-5 h-5 text-[#DD0031]" />;
      case 'flutter':
        return <SiFlutter className="w-5 h-5 text-[#02569B]" />;
      case 'android':
        return <SiAndroid className="w-5 h-5 text-[#16A34A]" />;
      case 'dotnet':
        return <SiDotnet className="w-5 h-5 text-[#512BD4]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#7C3AED]" />;
    }
  };

  const getChipStyle = (tagColor) => {
    switch (tagColor) {
      case 'mint':
        return 'bg-[#A7F3D0]/50 dark:bg-slate-800/80 text-emerald-900 dark:text-emerald-200/85 border-emerald-200/60 dark:border-slate-700/80';
      case 'sky':
        return 'bg-[#BAE6FD]/50 dark:bg-slate-800/80 text-sky-900 dark:text-sky-200/85 border-sky-200/60 dark:border-slate-700/80';
      case 'peach':
        return 'bg-[#FED7AA]/50 dark:bg-slate-800/80 text-amber-900 dark:text-amber-200/85 border-amber-200/60 dark:border-slate-700/80';
      case 'rose':
        return 'bg-[#FECDD3]/50 dark:bg-slate-800/80 text-rose-900 dark:text-rose-200/85 border-rose-200/60 dark:border-slate-700/80';
      default:
        return 'bg-[#DDD6FE]/50 dark:bg-slate-800/80 text-purple-900 dark:text-purple-200/85 border-purple-200/60 dark:border-slate-700/80';
    }
  };

  const getLogoHighlight = (tagColor) => {
    switch (tagColor) {
      case 'mint':
        return 'bg-[#A7F3D0]/75 border-emerald-300/80';
      case 'sky':
        return 'bg-[#BAE6FD]/75 border-sky-300/80';
      case 'peach':
        return 'bg-[#FED7AA]/75 border-amber-300/80';
      case 'rose':
        return 'bg-[#FECDD3]/75 border-rose-300/80';
      default:
        return 'bg-[#DDD6FE]/75 border-purple-300/80';
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={1} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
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
              Selected Works
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">
            A curated collection of enterprise-grade recruitment systems, public web apps, cross-platform mobile solutions, and full-stack tools.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="tablist" aria-label="Filter featured projects">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white border-transparent shadow-soft'
                    : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-purple-200/80 dark:border-slate-700 hover:bg-[#DDD6FE]/40 dark:hover:bg-slate-800'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Responsive Grid (Desktop: 3, Tablet: 2, Mobile: 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -7 }}
              className="relative bg-gradient-to-br from-white/95 via-[#f8f7ff]/90 to-[#f0f9ff]/90 dark:bg-none dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-[#DDD6FE]/80 dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex flex-col justify-between overflow-hidden group card-shine"
            >
              <div className="relative z-10">
                {/* Card Top: Logo & Title */}
                <div className="p-5 pb-3 flex items-start space-x-3.5">
                  <div className={`w-10 h-10 rounded-2xl ${getLogoHighlight(project.tagColor)} dark:bg-slate-100/90 flex items-center justify-center shrink-0 shadow-xs border dark:border-white/30 group-hover:scale-105 transition-transform`}>
                    {renderTechIcon(project.iconType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Technology Chips */}
                <div className="px-5 pb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getChipStyle(project.tagColor)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Preview Image fitting card width */}
                <div className="w-full h-44 relative overflow-hidden border-y border-purple-100/80 dark:border-sky-400/20 bg-slate-100 dark:bg-[#0a1636]">
                  <img
                    src={darkMode && project.previewImageDark ? project.previewImageDark : project.previewImage}
                    alt={`${project.title} preview`}
                    width="640"
                    height="360"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Project Description */}
                <div className="p-5">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Actionable Footer Section with Differentiated Background */}
              <div className="relative z-10">
                <div className="p-4 px-5 flex items-center justify-between gap-2 bg-[#DDD6FE]/35 dark:bg-slate-800/85 border-t border-[#DDD6FE]/70 dark:border-slate-700/80">
                  {/* View Case Study Button */}
                  <button
                    onClick={() => openCaseStudy(project)}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#4c1d95] dark:text-[#DDD6FE] hover:text-purple-700 dark:hover:text-purple-300 transition-colors focus:outline-none"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View Case Study</span>
                  </button>

                  {/* Demo link: ONLY when valid public demo is available */}
                  {project.isDemoAvailable && project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700/80 dark:hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all"
                    >
                      <span>Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : project.isPublicSelf ? (
                    <a
                      href={project.demoUrl || '#home'}
                      target={project.demoUrl ? '_blank' : undefined}
                      rel={project.demoUrl ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] dark:from-indigo-600/85 dark:to-purple-600/85 text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center space-x-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      <Lock className="w-3 h-3" />
                      <span>Enterprise</span>
                    </span>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Academic Projects Subsection */}
        <div className="mt-16 pt-12 border-t border-purple-200/60 dark:border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-white/70 dark:bg-slate-900/70 border border-purple-200 dark:border-slate-800 px-3.5 py-1 rounded-full shadow-xs mb-2">
              <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Foundational Research &amp; Degrees
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Academic Projects
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {academicProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                whileHover={{ y: -7 }}
                className="relative bg-gradient-to-br from-white/95 via-[#fff7ed]/80 to-[#f0f9ff]/90 dark:bg-none dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-[#BAE6FD]/80 dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex flex-col justify-between overflow-hidden group card-shine"
              >
                <div className="relative z-10">
                  <div className="p-5 pb-3 flex items-start space-x-3.5">
                    <div className={`w-10 h-10 rounded-2xl ${getLogoHighlight(project.tagColor)} dark:bg-slate-100/90 flex items-center justify-center shrink-0 shadow-xs border dark:border-white/30`}>
                      {renderTechIcon(project.iconType)}
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600 dark:text-purple-400 block mb-1">
                        {project.academicContext}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {project.title}
                      </h4>
                    </div>
                  </div>

                  <div className="px-5 pb-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getChipStyle(project.tagColor)}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="w-full h-40 relative overflow-hidden border-y border-purple-100/80 dark:border-sky-400/20 bg-slate-100 dark:bg-[#0a1636]">
                    <img
                      src={darkMode && project.previewImageDark ? project.previewImageDark : project.previewImage}
                      alt={`${project.title} preview`}
                      width="640"
                      height="360"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="p-4 px-5 flex items-center justify-between bg-[#BAE6FD]/35 dark:bg-slate-800/85 border-t border-[#BAE6FD]/70 dark:border-slate-700/80">
                    <button
                      onClick={() => openCaseStudy(project)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#4c1d95] dark:text-[#DDD6FE] hover:text-purple-700 dark:hover:text-purple-300 transition-colors focus:outline-none"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Case Study</span>
                    </button>
                    <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      Academic Capstone
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
        darkMode={darkMode}
      />
    </section>
  );
}

