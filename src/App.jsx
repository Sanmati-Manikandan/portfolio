import React, { useState, useEffect, lazy, Suspense } from 'react';
import HeaderComponent from './components/HeaderComponent';
import HeroComponent from './components/HeroComponent';
import PageLoader from './components/PageLoader';
import { initAnalytics } from './utils/analytics';

const AboutComponent = lazy(() => import('./components/AboutComponent'));
const ProjectsComponent = lazy(() => import('./components/ProjectsComponent'));
const SkillsComponent = lazy(() => import('./components/SkillsComponent'));
const ExperienceComponent = lazy(() => import('./components/ExperienceComponent'));
const AcademicsComponent = lazy(() => import('./components/AcademicsComponent'));
const ContactComponent = lazy(() => import('./components/ContactComponent'));
const FooterComponent = lazy(() => import('./components/FooterComponent'));
const GoToTopButton = lazy(() => import('./components/GoToTopButton'));

function SectionLoader() {
  return (
    <div role="status" aria-label="Loading section" className="py-12 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-[3px] border-purple-300/40 dark:border-sky-400/20 border-t-[#7C3AED] dark:border-t-[#DDD6FE] animate-spin" />
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initAnalytics();
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#e7e6fc] dark:bg-[#0a1636] text-[#1e212d] dark:text-[#f1f5f9] transition-colors duration-300 relative overflow-x-clip selection:bg-[#DDD6FE] selection:text-[#4c1d95] dark:selection:bg-[#4c1d95] dark:selection:text-[#DDD6FE]">
      <PageLoader isLoading={isLoading} />
      
      {/* Global Colorful Pastel / Dark-Blue Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_12%_18%,_rgba(186,230,253,0.65)_0%,_transparent_42%),radial-gradient(circle_at_88%_24%,_rgba(254,205,211,0.55)_0%,_transparent_42%),radial-gradient(circle_at_18%_58%,_rgba(167,243,208,0.55)_0%,_transparent_45%),radial-gradient(circle_at_85%_68%,_rgba(254,215,170,0.55)_0%,_transparent_45%),radial-gradient(circle_at_50%_92%,_rgba(221,214,254,0.75)_0%,_transparent_50%)] dark:bg-[radial-gradient(circle_at_12%_18%,_rgba(56,189,248,0.16)_0%,_transparent_45%),radial-gradient(circle_at_88%_24%,_rgba(168,85,247,0.16)_0%,_transparent_45%),radial-gradient(circle_at_18%_58%,_rgba(16,185,129,0.14)_0%,_transparent_45%),radial-gradient(circle_at_85%_68%,_rgba(251,146,60,0.14)_0%,_transparent_45%),radial-gradient(circle_at_50%_92%,_rgba(59,130,246,0.18)_0%,_transparent_50%)]"
      />

      {/* 1. HeaderComponent (Fixed hanging header) */}
      <HeaderComponent darkMode={darkMode} toggleTheme={toggleTheme} />
      <div className="h-[72px]" aria-hidden="true" />

      {/* Main Layout Container */}
      <main className="w-full relative z-10">
        {/* 2. HeroComponent */}
        <HeroComponent darkMode={darkMode} isReady={!isLoading} />

        <Suspense fallback={<SectionLoader />}>
          {/* 3. AboutComponent */}
          <AboutComponent />

          {/* 4. ProjectsComponent */}
          <ProjectsComponent darkMode={darkMode} />

          {/* 5. SkillsComponent */}
          <SkillsComponent />

          {/* 6. ExperienceComponent */}
          <ExperienceComponent />

          {/* 7. AcademicsComponent */}
          <AcademicsComponent />

          {/* 8. ContactComponent */}
          <ContactComponent />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {/* 9. FooterComponent */}
        <FooterComponent />

        {/* Floating Go-To-Top Button */}
        <GoToTopButton />
      </Suspense>

    </div>
  );
}

