import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ShieldAlert, Sparkles, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { SiReact, SiAngular, SiFlutter, SiAndroid, SiDotnet } from 'react-icons/si';

export default function CaseStudyModal({ project, isOpen, onClose, darkMode = false }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const renderIcon = (type) => {
    switch (type) {
      case 'react':
        return <SiReact className="w-6 h-6 text-[#61DAFB]" />;
      case 'angular':
        return <SiAngular className="w-6 h-6 text-[#DD0031]" />;
      case 'flutter':
        return <SiFlutter className="w-6 h-6 text-[#02569B]" />;
      case 'android':
        return <SiAndroid className="w-6 h-6 text-[#3DDC84]" />;
      case 'dotnet':
        return <SiDotnet className="w-6 h-6 text-[#512BD4]" />;
      default:
        return <Cpu className="w-6 h-6 text-[#7C3AED]" />;
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-gradient-to-br from-white/95 via-[#f5f3ff]/95 to-[#ecfeff]/95 dark:bg-none dark:bg-slate-900/95 backdrop-blur-2xl rounded-4xl border-2 border-[#DDD6FE] dark:border-slate-700/80 shadow-soft-lg z-10 overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            {/* Vibrant Top Accent Bar */}
            <div className="h-2.5 w-full shrink-0 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] via-[#BAE6FD] to-[#FED7AA]" />

            {/* Sticky Header Info */}
            <div className="relative px-6 pt-5 pb-4 sm:px-8 sm:pt-6 border-b border-purple-100/80 dark:border-slate-800 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-5 p-2 rounded-2xl bg-[#FECDD3]/60 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 hover:bg-[#FECDD3] dark:hover:bg-rose-500/40 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400"
                aria-label="Close case study modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start space-x-4 pr-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#DDD6FE]/70 to-[#BAE6FD]/70 dark:bg-none dark:bg-slate-100/90 flex items-center justify-center shrink-0 shadow-xs border border-purple-200/70 dark:border-white/30">
                  {renderIcon(project.iconType)}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-800 dark:text-sky-200 bg-gradient-to-r from-[#DDD6FE]/70 to-[#BAE6FD]/70 dark:from-purple-500/30 dark:to-sky-500/30 px-3 py-0.5 rounded-full inline-block mb-1.5 border border-purple-200/60 dark:border-sky-400/30">
                    {project.systemType || project.academicContext || 'Case Study Brief'}
                  </span>
                  <h3 id="case-study-title" className="text-xl sm:text-2xl font-black bg-gradient-to-r from-[#4c1d95] via-[#2563EB] to-[#0D9488] dark:from-[#DDD6FE] dark:via-[#BAE6FD] dark:to-[#A7F3D0] bg-clip-text text-transparent leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* Matching Project Preview Banner */}
              {project.previewImage && (
                <div className="w-full h-44 sm:h-48 rounded-3xl overflow-hidden border border-purple-200/70 dark:border-sky-400/25 shadow-soft">
                  <img
                    src={darkMode && project.previewImageDark ? project.previewImageDark : project.previewImage}
                    alt={`${project.title} visual`}
                    width="640"
                    height="360"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              {/* Technology Chips */}
              <div>
                <h4 className="text-xs font-bold text-slate-600 dark:text-sky-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A7F3D0]" />
                  <span>Technology Stack</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => {
                    const chipPalette = [
                      'bg-[#DDD6FE]/65 dark:bg-purple-500/25 text-purple-900 dark:text-purple-200 border-purple-300/60 dark:border-purple-400/30',
                      'bg-[#BAE6FD]/65 dark:bg-sky-500/25 text-sky-900 dark:text-sky-200 border-sky-300/60 dark:border-sky-400/30',
                      'bg-[#A7F3D0]/65 dark:bg-emerald-500/25 text-emerald-900 dark:text-emerald-200 border-emerald-300/60 dark:border-emerald-400/30',
                      'bg-[#FED7AA]/65 dark:bg-amber-500/25 text-amber-900 dark:text-amber-200 border-amber-300/60 dark:border-amber-400/30',
                      'bg-[#FECDD3]/65 dark:bg-rose-500/25 text-rose-900 dark:text-rose-200 border-rose-300/60 dark:border-rose-400/30'
                    ];
                    return (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${chipPalette[idx % chipPalette.length]}`}
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Project Overview */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-sky-200 uppercase tracking-wider">
                  Project Overview
                </h4>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed bg-gradient-to-r from-[#BAE6FD]/35 via-[#DDD6FE]/30 to-[#A7F3D0]/30 dark:from-[#162d6b]/80 dark:to-[#102659]/80 p-4 rounded-2xl border border-purple-200/60 dark:border-sky-400/25">
                  {project.description}
                </p>
              </div>

              {/* Detailed Implementation Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-sky-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-[#A7F3D0]" />
                  <span>Detailed Implementation &amp; Architecture</span>
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal bg-white/70 dark:bg-[#0a1636]/60 p-4 rounded-2xl border border-purple-100 dark:border-sky-400/20">
                  {project.caseStudy}
                </p>
              </div>
            </div>

            {/* Sticky Footer Action Links */}
            <div className="px-6 py-4 sm:px-8 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-white/60 dark:bg-slate-900/60">
              {project.isDemoAvailable && project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-soft hover:shadow-soft-lg hover:scale-[1.02] transition-all"
                >
                  <span>Launch Live Public Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : project.id === 'portfolio-app' ? (
                <a
                  href={project.demoUrl || '#home'}
                  target={project.demoUrl ? '_blank' : undefined}
                  rel={project.demoUrl ? 'noopener noreferrer' : undefined}
                  onClick={!project.demoUrl ? onClose : undefined}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-soft hover:shadow-soft-lg hover:scale-[1.02] transition-all"
                >
                  <span>Currently Viewing Active Portfolio</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold">
                  <ShieldAlert className="w-4 h-4 text-amber-500" />
                  <span>Internal Production System (Proprietary / Protected)</span>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

