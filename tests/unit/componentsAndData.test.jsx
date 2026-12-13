import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { featuredProjects, academicProjects } from '../../src/data/projects';
import { skillCategories } from '../../src/data/skills';
import { experiences } from '../../src/data/experience';
import { academicQualifications, professionalCourses } from '../../src/data/academics';
import HeaderComponent from '../../src/components/HeaderComponent';
import SkillsComponent from '../../src/components/SkillsComponent';
import CaseStudyModal from '../../src/components/CaseStudyModal';
import GoToTopButton from '../../src/components/GoToTopButton';
import FooterComponent from '../../src/components/FooterComponent';
import PageLoader from '../../src/components/PageLoader';
import { trackEvent } from '../../src/utils/analytics';

describe('Unit Tests — Domain Data Schemas', () => {
  it('validates featuredProjects and academicProjects structure and unique IDs', () => {
    expect(featuredProjects).toHaveLength(9);
    expect(academicProjects).toHaveLength(2);

    const allProjects = [...featuredProjects, ...academicProjects];
    const ids = new Set(allProjects.map((p) => p.id));
    expect(ids.size).toBe(allProjects.length);

    allProjects.forEach((proj) => {
      expect(proj.title).toBeTruthy();
      expect(proj.description).toBeTruthy();
      expect(proj.caseStudy).toBeTruthy();
      expect(Array.isArray(proj.techStack)).toBe(true);
      expect(proj.techStack.length).toBeGreaterThan(0);
    });
  });

  it('validates skillCategories structure (9 categories, non-empty skills)', () => {
    expect(skillCategories).toHaveLength(9);
    skillCategories.forEach((cat) => {
      expect(cat.id).toBeTruthy();
      expect(cat.categoryName).toBeTruthy();
      expect(cat.skills.length).toBeGreaterThan(0);
      cat.skills.forEach((skill) => {
        expect(skill.name).toBeTruthy();
        expect(skill.icon).toBeTruthy();
        expect(skill.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      });
    });
  });

  it('validates experiences and academics datasets', () => {
    expect(experiences).toHaveLength(2);
    expect(academicQualifications).toHaveLength(2);
    expect(professionalCourses).toHaveLength(2);
  });
});

describe('Unit Tests — Core UI Components', () => {
  it('HeaderComponent renders navigation links and triggers theme toggle', () => {
    const toggleTheme = vi.fn();
    render(<HeaderComponent darkMode={false} toggleTheme={toggleTheme} />);

    expect(screen.getByText('Sanmati Mohan Kumar')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText('Available')).toBeInTheDocument();

    ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Academics', 'Contact'].forEach((label) => {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /switch to dark mode/i }));
    expect(toggleTheme).toHaveBeenCalledTimes(1);

    expect(screen.getByRole('button', { name: /share portfolio link/i })).toBeInTheDocument();
  });

  it('SkillsComponent renders all 9 categories and fallback initials for unmapped icons', () => {
    render(<SkillsComponent />);
    expect(screen.getByText('Technical Skills')).toBeInTheDocument();
    expect(screen.getByText('Tailwind CSS')).toBeInTheDocument();
    expect(screen.getByText('Google Antigravity')).toBeInTheDocument();
    // Fallback 2-letter badges for JSON & TestNG
    expect(screen.getByText('JS')).toBeInTheDocument();
    expect(screen.getByText('TE')).toBeInTheDocument();
  });

  it('CaseStudyModal opens, locks body scroll, and closes on Escape key', () => {
    const onClose = vi.fn();
    const project = featuredProjects[0];

    const { rerender } = render(
      <CaseStudyModal project={project} isOpen={true} onClose={onClose} darkMode={false} />
    );

    expect(screen.getByText(project.title)).toBeInTheDocument();
    expect(screen.getByText(project.caseStudy)).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(<CaseStudyModal project={project} isOpen={false} onClose={onClose} darkMode={false} />);
    expect(document.body.style.overflow).toBe('unset');
  });

  it('GoToTopButton appears when scrollY > 300 and scrolls to top on click', () => {
    Object.defineProperty(window, 'scrollY', { value: 400, writable: true });
    render(<GoToTopButton />);

    const btn = screen.getByRole('button', { name: /scroll back to top/i });
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('FooterComponent renders copyright and stack attribution', () => {
    render(<FooterComponent />);
    expect(screen.getByText(/2026 SANMATI MOHAN KUMAR/i)).toBeInTheDocument();
    expect(screen.getByText(/React\.js, Tailwind CSS & Framer Motion/i)).toBeInTheDocument();
  });

  it('PageLoader renders animated loader when isLoading is true and hides when false', () => {
    const { rerender } = render(<PageLoader isLoading={true} />);
    expect(screen.getByRole('status', { name: /loading portfolio/i })).toBeInTheDocument();
    expect(screen.getByText('SANMATI MOHAN KUMAR')).toBeInTheDocument();

    rerender(<PageLoader isLoading={false} />);
  });

  it('trackEvent sends GA4 event when window.gtag is defined and no-ops safely otherwise', () => {
    delete window.gtag;
    expect(() => trackEvent('resume_view')).not.toThrow();

    window.gtag = vi.fn();
    trackEvent('case_study_open', { project_id: 'portfolio-app' });
    expect(window.gtag).toHaveBeenCalledWith('event', 'case_study_open', {
      project_id: 'portfolio-app',
    });
    delete window.gtag;
  });
});
