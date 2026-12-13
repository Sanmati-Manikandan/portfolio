import projPortfolioImg from '../assets/projects/proj-portfolio.jpg';
import projPortfolioDarkImg from '../assets/projects/proj-portfolio-dark.jpg';
import projWeatherImg from '../assets/projects/proj-weather.jpg';
import projWeatherDarkImg from '../assets/projects/proj-weather-dark.jpg';
import projAtsRevampImg from '../assets/projects/proj-ats-revamp.jpg';
import projAtsRevampDarkImg from '../assets/projects/proj-ats-revamp-dark.jpg';
import projCareerPortalImg from '../assets/projects/proj-career-portal.jpg';
import projCareerPortalDarkImg from '../assets/projects/proj-career-portal-dark.jpg';
import projMobileAtsImg from '../assets/projects/proj-mobile-ats.jpg';
import projMobileAtsDarkImg from '../assets/projects/proj-mobile-ats-dark.jpg';
import projReferralPortalImg from '../assets/projects/proj-referral-portal.jpg';
import projReferralPortalDarkImg from '../assets/projects/proj-referral-portal-dark.jpg';
import projAssessmentPortalImg from '../assets/projects/proj-assessment-portal.jpg';
import projAssessmentPortalDarkImg from '../assets/projects/proj-assessment-portal-dark.jpg';
import projVendorPortalImg from '../assets/projects/proj-vendor-portal.jpg';
import projVendorPortalDarkImg from '../assets/projects/proj-vendor-portal-dark.jpg';
import projTechBlogImg from '../assets/projects/proj-tech-blog.jpg';
import projTechBlogDarkImg from '../assets/projects/proj-tech-blog-dark.jpg';
import projViragoImg from '../assets/projects/proj-virago.jpg';
import projViragoDarkImg from '../assets/projects/proj-virago-dark.jpg';
import projActiveSchoolieImg from '../assets/projects/proj-active-schoolie.jpg';
import projActiveSchoolieDarkImg from '../assets/projects/proj-active-schoolie-dark.jpg';

export const featuredProjects = [
  {
    id: 'portfolio-app',
    title: 'Portfolio Application',
    iconType: 'react',
    techStack: ['React.js', 'Antigravity', 'Tailwind CSS', 'Framer Motion'],
    tagColor: 'lavender',
    previewImage: projPortfolioImg,
    previewImageDark: projPortfolioDarkImg,
    previewGradient: 'from-purple-100 via-indigo-50 to-blue-100 dark:from-purple-950/40 dark:via-indigo-950/30 dark:to-slate-900',
    description: 'A personal developer portfolio showcasing technical projects, skills matrix, and professional experience through a modern, interactive interface.',
    caseStudy: 'Designed to reflect a modern engineering brand, this project focuses on performance, fluid component transitions, and responsive layout styling. Using React.js and component-driven architecture, the site highlights professional milestones while maintaining rapid load times and clean, accessible code.',
    link: 'https://portfolio-iota-orcin-uk6u7q5ehu.vercel.app/',
    demoUrl: 'https://portfolio-iota-orcin-uk6u7q5ehu.vercel.app/',
    linkLabel: 'Live Site',
    isDemoAvailable: false,
    isPublicSelf: true,
    systemType: 'Personal Portfolio Spec'
  },
  {
    id: 'weather-app',
    title: 'Full-Stack Weather & Environmental Mapping Application',
    iconType: 'angular',
    techStack: ['Angular', 'Node.js', 'Firebase', 'REST APIs', 'HTML5', 'CSS3'],
    tagColor: 'sky',
    previewImage: projWeatherImg,
    previewImageDark: projWeatherDarkImg,
    previewGradient: 'from-sky-100 via-blue-50 to-indigo-100 dark:from-sky-950/40 dark:via-blue-950/30 dark:to-slate-900',
    description: 'A responsive full-stack weather app that maps real-time environmental data to dynamic visual backgrounds.',
    caseStudy: 'Built to provide a context-aware weather experience, the application fetches and maps live meteorological data from third-party REST APIs. Leveraging Angular for dynamic frontend architecture and Firebase for high-availability hosting, the project integrates responsive design patterns and offline caching capabilities for seamless cross-device performance.',
    demoUrl: 'https://weather-app-7e04b.web.app',
    linkLabel: 'Live Demo',
    isDemoAvailable: true,
    systemType: 'Full-Stack Web App'
  },
  {
    id: 'ats-platform',
    title: 'Production ATS Platform (Live UI Revamp)',
    iconType: 'angular',
    techStack: ['Angular 8', 'SCSS', 'Material Design', 'TypeScript'],
    tagColor: 'mint',
    previewImage: projAtsRevampImg,
    previewImageDark: projAtsRevampDarkImg,
    previewGradient: 'from-emerald-100 via-teal-50 to-cyan-100 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-slate-900',
    description: 'A modernized, enterprise-grade Applicant Tracking System designed to streamline hiring workflows and recruiter management.',
    caseStudy: 'Tasked with overhauling a live production platform, the focus was on resolving real-time production issues, optimizing component modularity, and implementing scalable themes using Angular and Material Design. The UI revamp drastically improved recruiter navigation speed and reduced layout rendering bugs across high-traffic workflows.',
    link: null,
    linkLabel: 'Internal Enterprise System',
    isDemoAvailable: false,
    systemType: 'Internal / Production Enterprise System'
  },
  {
    id: 'enterprise-career-portal',
    title: 'Enterprise Career Portal',
    iconType: 'angular',
    techStack: ['Angular', 'SCSS', 'Material Components', 'TypeScript'],
    tagColor: 'peach',
    previewImage: projCareerPortalImg,
    previewImageDark: projCareerPortalDarkImg,
    previewGradient: 'from-amber-100 via-orange-50 to-yellow-100 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-slate-900',
    description: 'A candidate-sourcing career portal linked to the ATS where applicants explore job openings and submit resumes directly into the hiring pipeline.',
    caseStudy: 'Developed as part of a unified ATS-connected recruitment ecosystem (careers.icrisat.org), this portal serves as a primary candidate-sourcing channel. Applicants browse active job requisitions and submit resumes that are automatically fetched into the core ATS, utilizing theme-based design systems and accessible, responsive layouts.',
    demoUrl: 'https://careers.icrisat.org',
    linkLabel: 'Live Portal',
    isDemoAvailable: true,
    systemType: 'Enterprise Talent Ecosystem'
  },
  {
    id: 'mobile-ats',
    title: 'Cross-Platform Mobile ATS',
    iconType: 'flutter',
    techStack: ['Flutter', 'Dart', 'REST APIs'],
    tagColor: 'sky',
    previewImage: projMobileAtsImg,
    previewImageDark: projMobileAtsDarkImg,
    previewGradient: 'from-blue-100 via-sky-50 to-indigo-100 dark:from-blue-950/40 dark:via-sky-950/30 dark:to-slate-900',
    description: 'A companion mobile application extending ATS functionalities for recruiters and hiring managers on the go.',
    caseStudy: 'Bridging the gap between desktop workflows and mobile accessibility, this app was engineered from concept ideation to deployment. Built using Flutter and Dart, it provides smooth cross-platform navigation, real-time status updates, and a responsive UI optimized for mobile recruitment management.',
    link: null,
    linkLabel: 'Internal Enterprise System',
    isDemoAvailable: false,
    systemType: 'Enterprise Mobile App'
  },
  {
    id: 'employee-referral-portal',
    title: 'Internal Employee Referral Portal',
    iconType: 'angular',
    techStack: ['Angular', 'SCSS', 'Material Design'],
    tagColor: 'rose',
    previewImage: projReferralPortalImg,
    previewImageDark: projReferralPortalDarkImg,
    previewGradient: 'from-rose-100 via-pink-50 to-purple-100 dark:from-rose-950/40 dark:via-pink-950/30 dark:to-slate-900',
    description: 'An internal candidate-sourcing portal linked to the ATS enabling employees to submit referred resumes for open roles and track referral progress.',
    caseStudy: 'Built as an internal sourcing channel directly connected to the core ATS, the portal allows employees to submit candidate resumes for active job openings, which are fetched straight into the ATS recruitment workflow. Features streamlined submission, transparent status tracking, and modular Angular Material design.',
    link: null,
    linkLabel: 'Internal Enterprise System',
    isDemoAvailable: false,
    systemType: 'Internal Enterprise Tool'
  },
  {
    id: 'candidate-assessment-portal',
    title: 'Candidate Assessment Portal',
    iconType: 'angular',
    techStack: ['Angular', 'TypeScript', 'SCSS', 'REST APIs'],
    tagColor: 'lavender',
    previewImage: projAssessmentPortalImg,
    previewImageDark: projAssessmentPortalDarkImg,
    previewGradient: 'from-violet-100 via-purple-50 to-indigo-100 dark:from-violet-950/40 dark:via-purple-950/30 dark:to-slate-900',
    description: 'An online assessment portal linked to the ATS that administers technical and behavioral evaluations during the hiring process.',
    caseStudy: 'Integrated directly with the core ATS hiring workflow, this portal delivers timed online assessments to shortlisted candidates. Focused on stability, secure data handling, and clean UX, it provides a responsive question-navigation layout and feeds evaluation results back into the ATS.',
    link: null,
    linkLabel: 'Internal Enterprise System',
    isDemoAvailable: false,
    systemType: 'Secure Testing Environment'
  },
  {
    id: 'vendor-management-portal',
    title: 'Enterprise Vendor Management Portal',
    iconType: 'angular',
    techStack: ['Angular', 'Material Components', 'SCSS'],
    tagColor: 'mint',
    previewImage: projVendorPortalImg,
    previewImageDark: projVendorPortalDarkImg,
    previewGradient: 'from-teal-100 via-emerald-50 to-cyan-100 dark:from-teal-950/40 dark:via-emerald-950/30 dark:to-slate-900',
    description: 'A vendor-sourcing portal linked to the ATS where external vendors can be tracked, submit candidate resumes they sourced, and monitor candidate progress.',
    caseStudy: 'Connected directly to the core ATS recruitment pipeline, this portal streamlines external vendor collaboration. It enables recruiters to track vendor performance while allowing vendors to submit sourced candidate resumes for open requisitions—automatically fetched by the ATS—and watch their candidates’ real-time hiring progress.',
    link: null,
    linkLabel: 'Internal Enterprise System',
    isDemoAvailable: false,
    systemType: 'Enterprise Collaboration Suite'
  },
  {
    id: 'personal-tech-blog',
    title: 'Personal Tech & Narrative Blog',
    iconType: 'angular',
    techStack: ['Angular / Node.js', 'Firebase', 'HTML5', 'CSS3'],
    tagColor: 'peach',
    previewImage: projTechBlogImg,
    previewImageDark: projTechBlogDarkImg,
    previewGradient: 'from-orange-100 via-amber-50 to-rose-100 dark:from-orange-950/40 dark:via-amber-950/30 dark:to-slate-900',
    description: 'A technical and narrative blog created for an interview assignment, built around specific inputs and requirements shared by the employer.',
    caseStudy: 'Created as an interview showcase based on direct inputs from the prospective employer, this web blog demonstrates rapid requirement translation, clean typographical hierarchy, responsive content layouts, and reliable cloud-backed deployment via Firebase.',
    demoUrl: 'https://myblog-c9277.web.app',
    linkLabel: 'Live Blog',
    isDemoAvailable: true,
    systemType: 'Content Publishing Platform'
  }
];

export const academicProjects = [
  {
    id: 'virago-app',
    title: 'Virago (Women Safety Application)',
    iconType: 'android',
    techStack: ['Android', 'Java', 'XML'],
    tagColor: 'rose',
    previewImage: projViragoImg,
    previewImageDark: projViragoDarkImg,
    previewGradient: 'from-rose-100 via-red-50 to-pink-100 dark:from-rose-950/40 dark:via-red-950/30 dark:to-slate-900',
    description: 'A security-focused Android application designed to provide immediate assistance to users in distress by alerting designated guardians.',
    caseStudy: 'Developed as an academic project during Master of Computer Applications (MCA) studies, Virago focuses on rapid emergency response. It integrates device location services and quick-trigger alert mechanisms to dispatch distress messages and coordinates to pre-registered emergency contacts during panic situations.',
    academicContext: 'MCA Academic Project',
    isDemoAvailable: false
  },
  {
    id: 'active-schoolie',
    title: 'Active Schoolie (School Health Management System)',
    iconType: 'dotnet',
    techStack: ['ASP.NET', 'C#', 'SQL Server'],
    tagColor: 'sky',
    previewImage: projActiveSchoolieImg,
    previewImageDark: projActiveSchoolieDarkImg,
    previewGradient: 'from-sky-100 via-cyan-50 to-blue-100 dark:from-sky-950/40 dark:via-cyan-950/30 dark:to-slate-900',
    description: 'A comprehensive healthcare management system tracking student health records to foster a healthier school environment and improve academic outcomes.',
    caseStudy: 'Built as a Bachelor of Computer Applications capstone project, Active Schoolie centralizes student medical history, attendance health correlations, and wellness checkups. By analyzing health trends, the system assists administrators in maintaining a safer, more supportive environment tailored to student well-being.',
    academicContext: 'BCA Capstone Project',
    isDemoAvailable: false
  }
];
