import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Menu, X, Sparkles, Share2, Check } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { trackEvent } from '../utils/analytics';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'academics', label: 'Academics' },
  { id: 'contact', label: 'Contact' },
];

export default function HeaderComponent({ darkMode, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const handleShare = async () => {
    const shareUrl = window.location.href;
    trackEvent('share_portfolio', { url: shareUrl });
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Sanmati Mohan Kumar | Portfolio',
          text: 'Check out Sanmati Mohan Kumar’s Developer Portfolio',
          url: shareUrl,
        });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setSharedCopied(true);
        setTimeout(() => setSharedCopied(false), 2000);
      }
    } catch {
      // User cancelled share sheet or clipboard unavailable
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionElements = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 140;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full h-[72px] flex items-center justify-center">
      <div
        className={`w-full h-[72px] flex items-center transition-colors duration-300 relative px-4 sm:px-6 lg:px-8 border-b bg-[#e7e6fc] dark:bg-[#0a1636] ${
          isScrolled
            ? 'shadow-soft-lg dark:shadow-soft-dark border-purple-200/80 dark:border-slate-800'
            : 'border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          
          {/* Logo & Availability Status */}
          <div className="flex items-center space-x-3.5">
            <button
              onClick={() => scrollTo('home')}
              className="group flex items-center space-x-3 text-left focus:outline-none focus:ring-2 focus:ring-purple-400 rounded-2xl p-1"
              aria-label="Scroll to top"
            >
              <img
                src={logoImg}
                alt="Sanmati Mohan Kumar Logo"
                width="40"
                height="40"
                className="w-10 h-10 rounded-2xl shadow-sm object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="hidden sm:block">
                <span className="font-extrabold text-sm md:text-base tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  Sanmati Mohan Kumar
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block tracking-wider uppercase">
                  Frontend Developer
                </span>
              </div>
            </button>

            {/* Availability Pill */}
            <div className="hidden md:flex items-center space-x-1.5 bg-[#A7F3D0]/60 dark:bg-[#A7F3D0]/15 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold shadow-xs border border-emerald-300/50 dark:border-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-white dark:bg-slate-900/90 p-1.5 rounded-full border border-purple-200/90 dark:border-slate-800 shadow-soft ring-1 ring-purple-100/80 dark:ring-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 focus:outline-none ${
                    isActive
                      ? 'text-[#4c1d95] dark:text-[#DDD6FE] font-bold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-[#4c1d95] dark:hover:text-white hover:bg-[#DDD6FE]/35 dark:hover:bg-slate-800/60'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#DDD6FE] to-[#BAE6FD] dark:bg-none dark:bg-purple-900/60 shadow-xs -z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Share, Theme Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-2.5">
            {/* Share Website Link Button */}
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share portfolio link"
              title="Share portfolio link"
              className="inline-flex items-center space-x-1.5 px-3 py-2.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 border border-white/70 dark:border-slate-800 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xs focus:outline-none focus:ring-2 focus:ring-purple-400 text-xs font-bold"
            >
              {sharedCopied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="hidden sm:inline text-emerald-700 dark:text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-[#4c1d95] dark:text-[#DDD6FE]" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            {/* Theme Switcher Button */}
            <button
              onClick={() => {
                trackEvent('theme_toggle', { to: darkMode ? 'light' : 'dark' });
                toggleTheme();
              }}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-amber-300 border border-white/70 dark:border-slate-800 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              {darkMode ? (
                <Sun className="w-4.5 h-4.5 transition-transform duration-300 rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-4.5 h-4.5 transition-transform duration-300 hover:-rotate-12 text-[#4c1d95]" />
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 border border-white/70 dark:border-slate-800 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden absolute left-4 right-4 sm:left-6 sm:right-6 top-full mt-3 pt-3 pb-4 px-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-white/60 dark:border-slate-800 shadow-soft-lg space-y-1.5 z-50"
            >
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Navigation</span>
              <div className="flex items-center space-x-1.5 bg-[#A7F3D0]/60 dark:bg-[#A7F3D0]/20 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span>Available for roles</span>
              </div>
            </div>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-2xl transition-all duration-150 flex items-center justify-between ${
                    isActive
                      ? 'bg-[#DDD6FE]/60 dark:bg-purple-900/50 text-[#4c1d95] dark:text-[#DDD6FE] font-bold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <Sparkles className="w-4 h-4 text-[#7C3AED]" />}
                </button>
              );
            })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#7C3AED] via-[#38bdf8] to-[#10B981] pointer-events-none"
        />
      </div>
    </header>
  );
}

