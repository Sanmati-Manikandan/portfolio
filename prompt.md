PROMPT.md
Personal Portfolio Website – Sanmati Mohan Kumar
1. Project Overview

Act as a senior React.js frontend developer, UI/UX engineer, and creative web designer.

Build a fully responsive, modern, visually engaging, single-page personal portfolio website for SANMATI MOHAN KUMAR, using React.js and Tailwind CSS (preferred) or styled-components.

The portfolio should communicate professional expertise, technical capabilities, projects, work experience, academic qualifications, and contact information through a polished, interactive user experience.

The website must be production-ready, component-driven, responsive, accessible, and optimized for performance.

2. Technology Requirements
React.js
Tailwind CSS
JavaScript / JSX
Lucide React or React Icons
Framer Motion for animations
React Hooks for state management
CSS transitions and keyframe animations
React Icons for technology and social media logos

Use reusable components and maintain a clean, scalable folder structure.

Suggested structure:

text
src/
├── assets/
│   ├── logo.png
│   ├── profile.png
│   ├── sastra.png
│   ├── pmist.png
│   ├── bluegenix.png
│   └── testleaf.png
├── components/
│   ├── HeaderComponent.jsx
│   ├── HeroComponent.jsx
│   ├── AboutComponent.jsx
│   ├── ProjectsComponent.jsx
│   ├── SkillsComponent.jsx
│   ├── ExperienceComponent.jsx
│   ├── AcademicsComponent.jsx
│   ├── ContactComponent.jsx
│   ├── FooterComponent.jsx
│   └── GoToTopButton.jsx
├── data/
│   ├── projects.js
│   ├── skills.js
│   ├── experience.js
│   └── academics.js
├── App.jsx
├── index.css
└── main.jsx

3. Global Design System
Background and Colors

Use #e7e6fc as the primary website background.

Pastel accent palette:

Mint: #A7F3D0
Lavender: #DDD6FE
Sky Blue: #BAE6FD
Peach: #FED7AA
Rose: #FECDD3

Use deep charcoal, slate, navy, and muted purple for typography.

Important: Never use pure black (#000000).

UI Styling
Use fully rounded edges throughout the application.
Prefer rounded-2xl, rounded-3xl, and rounded-full.
Avoid sharp corners.
Use subtle shadows and soft elevations.
Apply backdrop blur to appropriate floating elements.
Maintain generous whitespace.
Use consistent spacing and typography.
Use pastel backgrounds for technology chips and highlights.
Ensure sufficient text contrast.
Animations

Implement smooth, performant animations using Framer Motion and CSS.

Include:

Fade-in section animations.
Scroll-triggered reveal animations.
Smooth hover transitions.
Card elevation on hover.
Subtle floating visual elements.
Typing animation.
Smooth scrolling.
Animated navigation indicators.
Smooth appearance and disappearance of the Go-To-Top button.

Avoid excessive animations that negatively affect performance.

4. Application Architecture

Create HomeComponent as the primary layout container.

Render sections in precisely this order:

HeaderComponent
HeroComponent
AboutComponent
ProjectsComponent
SkillsComponent
ExperienceComponent
AcademicsComponent
ContactComponent
FooterComponent

The application must behave as a single-page portfolio with smooth navigation between sections.

5. HeaderComponent
Requirements

Create a sticky header that remains visible at the top while scrolling.

Include:

Logo loaded from assets/logo.png.
Availability indicator displaying Available with a soft green background.
Navigation links:
Home
About
Projects
Skills
Experience
Academics
Contact
Light/Dark theme switcher positioned at the far right.
Interactions
Navigation links must smoothly scroll to their corresponding sections.
Highlight the active section when scrolling.
Theme switcher must toggle between light and dark modes.
Maintain the pastel visual identity in light mode.
Create a cohesive dark theme using dark navy/slate surfaces and pastel accents.
Ensure mobile navigation works through a responsive hamburger menu or collapsible navigation.
6. HeroComponent
Layout

Create an attractive, full-width hero section.

Use abstract polygon vector designs and soft pastel decorative accents on both sides.

The hero content should occupy the available viewport width and remain visually balanced.

Main Text

Display the following three lines:

Line 1: SANMATI MOHAN KUMAR

Line 2: DEVELOPER | DESIGNER | CODER

Line 3: BUILDING WITH PASSION

Use a modern, bold typography hierarchy.

Hero Slider

Implement an automatically looping slider.

Requirements:

Slide duration: 5 seconds.
Automatically transition between slides.
Start directly from the third slide on initial page load.
Implement a typewriter effect on the third slide.

Third-slide typewriter text:

"There's no use case that can't be solved through code"

Other slides must feature distinct visual representations of:

Developer
Designer
Coder
Techie

Use appropriate illustrations, graphics, icons, or decorative visual elements.

Make the slider responsive and visually consistent.

Key Metrics

Place three metric cards directly below the hero text block.

Card 1

Metric: 2+
Description: Years frontend development experience

Card 2

Metric: 3+
Description: Deployed enterprise web & mobile apps

Card 3

Metric: 8+
Description: Projects worked

Use pastel-colored cards with rounded corners, subtle shadows, and hover animations.

7. AboutComponent
Section Heading

About Me

Layout

Create a responsive two-column layout.

Left column:

Profile image from assets/profile.png.
Rounded image container.
Soft shadow and subtle decorative background.

Right column: Display the following professional biography:

"I am a Full-Stack and Mobile Software Engineer with a Master’s in Computer Applications and a strong foundation in building scalable, user-centric web and cross-platform applications. My core technical expertise spans Angular, Node.js, Firebase, TypeScript, JavaScript, and Flutter, complemented by hands-on experience in cloud data engineering and automated API testing. Passionate about clean code and intuitive architecture, I enjoy transforming complex requirements into seamless digital experiences—from robust progressive web apps to live mobile solutions on the Google Play Store. Always eager to solve challenging engineering problems and build products that make an impact."

My Philosophies

Add a subsection titled:

My Philosophies

Display three structured philosophy cards.

01. Purpose-Driven Craftsmanship

Software should solve real problems. I am committed to clean architecture, robust performance, and intuitive user experiences that bridge the gap between complexity and simplicity.

02. Disciplined Execution

Great products are built through consistent, methodical daily progress. By combining structured workflows with rigorous testing, I ensure reliability at every layer of the stack.

03. Continuous Evolution

Technology moves fast, and so do I. I approach engineering with a lifelong learning mindset—continually expanding my expertise across web, mobile, and cloud ecosystems.

Use three responsive cards with numbered indicators, pastel highlights, and subtle hover effects.

8. ProjectsComponent
Featured Projects
Layout

Display nine project cards in a responsive grid.

Desktop: 3 cards per row.
Tablet: 2 cards per row.
Mobile: 1 card per row.
Project Card Anatomy

Each project card must contain:

Frontend framework or technology logo at the top-left.
Project title beside the logo.
Technology stack rendered as pastel-colored chips.
Project preview image fitting the card width.
Short project description.
Subtle separator line.
Action links:
View Case Study
Demo, only when a valid public demo is available.
Case Study Interaction

Clicking "View Case Study" should open a modal or expanded case study view.

The case study must display:

Project title.
Project overview.
Technology stack.
Detailed implementation description.
Relevant external links, where applicable.

The modal should have rounded edges, backdrop blur, smooth transitions, and a responsive layout.

For internal enterprise projects, do not expose confidential information or fabricate public URLs.

Featured Project Dataset
Project 1: Portfolio Application

Tech Stack: React.js, Antigravity

Description: A personal developer portfolio showcasing technical projects, skills matrix, and professional experience through a modern, interactive interface.

Case Study: Designed to reflect a modern engineering brand, this project focuses on performance, fluid component transitions, and responsive layout styling. Using React.js and component-driven architecture, the site highlights professional milestones while maintaining rapid load times and clean, accessible code.

Link: Portfolio URL

Project 2: Full-Stack Weather & Environmental Mapping Application

Tech Stack: Angular, Node.js, Firebase, REST APIs, HTML5, CSS3

Description: A responsive full-stack weather app that maps real-time environmental data to dynamic visual backgrounds.

Case Study: Built to provide a context-aware weather experience, the application fetches and maps live meteorological data from third-party REST APIs. Leveraging Angular for dynamic frontend architecture and Firebase for high-availability hosting, the project integrates responsive design patterns and offline caching capabilities for seamless cross-device performance.

Demo: https://weather-app-7e04b.web.app

Project 3: Production ATS Platform (Live UI Revamp)

Tech Stack: Angular 8, SCSS, Material Design, TypeScript

Description: A modernized, enterprise-grade Applicant Tracking System designed to streamline hiring workflows and recruiter management.

Case Study: Tasked with overhauling a live production platform, the focus was on resolving real-time production issues, optimizing component modularity, and implementing scalable themes using Angular and Material Design. The UI revamp drastically improved recruiter navigation speed and reduced layout rendering bugs across high-traffic workflows.

Link: Internal / Production Enterprise System

Project 4: Enterprise Career Portal

Tech Stack: Angular, SCSS, Material Components, TypeScript

Description: A centralized hiring portal built to handle job postings, candidate applications, and institutional talent acquisition.

Case Study: Developed as part of a consistent enterprise ecosystem (careers.icrisat.org), this platform emphasizes accessible job discovery and smooth application pathways. It utilizes theme-based design systems and reusable layouts to ensure cross-application visual and functional harmony.

Demo: https://careers.icrisat.org

Project 5: Cross-Platform Mobile ATS

Tech Stack: Flutter, Dart, REST APIs

Description: A companion mobile application extending ATS functionalities for recruiters and hiring managers on the go.

Case Study: Bridging the gap between desktop workflows and mobile accessibility, this app was engineered from concept ideation to deployment. Built using Flutter and Dart, it provides smooth cross-platform navigation, real-time status updates, and a responsive UI optimized for mobile recruitment management. Published live on the Google Play Store.

Link: Google Play Store

Project 6: Internal Employee Referral Portal

Tech Stack: Angular, SCSS, Material Design

Description: An internal recruitment tool enabling employees to effortlessly submit, track, and manage candidate referrals.

Case Study: Designed for optimal internal engagement, the portal features a streamlined submission workflow and transparent tracking dashboards. Built using modular Angular layouts and uniform design systems, it integrates seamlessly with the core enterprise recruitment ecosystem.

Link: Internal Enterprise System

Project 7: Candidate Assessment Portal

Tech Stack: Angular, TypeScript, SCSS, REST APIs

Description: A secure, structured testing environment designed to administer technical and behavioral evaluations for applicants.

Case Study: Focused on stability, secure data handling, and clean UX, this portal delivers timed assessments with a responsive question-navigation layout. It ensures a friction-free candidate experience while integrating backend validation mechanisms.

Link: Internal Enterprise System

Project 8: Enterprise Vendor Management Portal

Tech Stack: Angular, Material Components, SCSS

Description: A dedicated portal simplifying collaboration, contract tracking, and engagement workflows with external vendors.

Case Study: Developed to centralize vendor operations, this system provides role-based access control, clear document management views, and a cohesive design language matching the broader enterprise application suite.

Link: Internal Enterprise System

Project 9: Personal Tech & Narrative Blog

Tech Stack: Angular / Node.js, Firebase, HTML5, CSS3

Description: A content publishing platform for sharing technical articles, development insights, and narrative pieces.

Case Study: Designed for speed and readability, this web blog features a clean typographical hierarchy, responsive content layouts, and reliable cloud-backed deployment via Firebase.

Demo: https://myblog-c9277.web.app

Academic Projects

Add a separate subsection titled:

Academic Projects

Display two project cards.

Project 1: Virago (Women Safety Application)

Tech Stack: Android, Java, XML

Description: A security-focused Android application designed to provide immediate assistance to users in distress by alerting designated guardians.

Case Study: Developed as an experimental mini-project during undergraduate studies, Virago focuses on rapid emergency response. It integrates device location services and quick-trigger alert mechanisms to dispatch distress messages and coordinates to pre-registered emergency contacts during panic situations.

Project 2: Active Schoolie (School Health Management System)

Tech Stack: ASP.NET, C#, SQL Server

Description: A comprehensive healthcare management system tracking student health records to foster a healthier school environment and improve academic outcomes.

Case Study: Built as a Bachelor of Computer Applications capstone project, Active Schoolie centralizes student medical history, attendance health correlations, and wellness checkups. By analyzing health trends, the system assists administrators in maintaining a safer, more supportive environment tailored to student well-being.

9. SkillsComponent
Section Heading

Technical Skills

Create separate cards for each technical category.

Each category card must prominently display its category name.

Inside each category, display individual technology sub-cards containing:

Technology logo or icon.
Technology name.

Use responsive grids, pastel accents, and interactive hover animations.

Skill Categories and Technologies
1. Frontend
Angular
React.js
Flutter
HTML
CSS
SCSS
TypeScript
JavaScript
jQuery
Material Design
2. Data & Formats
JSON
SQL
3. Backend & Testing
Selenium
TestNG
Cucumber
Postman
Rest Assured
JMeter
WireMock
GraphQL
Swagger
Jenkins
4. Languages
Dart
Java
Python
5. Cloud, Big Data & Robotics / Physics
AWS S3
AWS Redshift
AWS Kinesis
AWS Glue
AWS DynamoDB
Apache Spark
Databricks
Antigravity
6. Tools & Platforms
GitHub
InVision
Agile Methodology
7. AI Collaborators
Gemini
ChatGPT
8. Methodologies
AI-Assisted Rapid Prototyping
Prompt Engineering for Code Generation
AI-Driven Debugging & Code Optimization
Context Window Management
9. Workflow Acceleration
Automated Boilerplate Generation
LLM-Assisted Refactoring
Rapid Logic Verification
Design Requirements
Use recognizable technology logos wherever available.
Use consistent icon sizing.
Provide graceful fallbacks for unavailable logos.
Keep technology names readable.
Use rounded sub-cards.
Apply subtle hover elevation.
Ensure categories remain visually distinct.
10. ExperienceComponent
Section Heading

Professional Experience

Layout

Create a vertical timeline with alternating left/right experience cards on desktop.

On smaller screens, convert the timeline into a single-column vertical layout.

Include a connecting timeline line and visually distinct markers.

Experience Card Design

Each card must contain:

Company logo on the top-left.
Role name.
Company name.
Location.
Employment duration.
Full job description.
Experience Data
Position 1

Role: Senior Software Engineer

Company: CrescoWorks

Location: Coimbatore, Tamil Nadu, India (On-site)

Duration: July 2020 – May 2022 (1 yr 11 mos)

Description:

Developed and deployed production-ready Angular (v13 & v8) web applications utilizing SCSS and Material Design, led a major UI revamp for a live ATS platform, and designed/launched a cross-platform mobile ATS application on the Google Play Store using Flutter and Dart. Owned end-to-end software quality with Jasmine/Karma unit testing and agile collaboration.

Position 2

Role: UI Developer Intern

Company: CrescoWorks

Location: Coimbatore, Tamil Nadu, India (On-site)

Duration: December 2019 – June 2020 (7 mos)

Description:

Conducted manual testing and visual QA checks across browsers to ensure cross-platform compatibility, and collaborated with the engineering team to translate design wireframes into responsive web interfaces.

Visual Requirements
Use a modern timeline with rounded cards.
Add subtle connecting lines.
Use company logos when available.
Animate cards into view while scrolling.
Keep the timeline visually balanced.
11. AcademicsComponent

This component must contain two subsections:

Academic Qualifications
Courses Undertaken
Academic Qualifications
Layout

Display two cards side by side on desktop.

On mobile, stack the cards vertically.

Academic Card Anatomy
College logo on the left.
Course/degree name.
College name.
Duration.
CGPA.
Degree classification or honors.
Degree 1

Course: Master of Computer Applications (MCA)

College: SASTRA Deemed to be University, India

Logo: assets/sastra.png

Duration: August 2018 – May 2020

CGPA: 7.78 CGPA

Honors: First Class with Distinction

Degree 2

Course: Bachelor of Computer Applications (BCA)

College: Periyar Maniammai Institute of Science and Technology, India

Logo: assets/pmist.png

Duration: July 2015 – May 2018

CGPA: 7.93 CGPA

Honors: Gold Medalist

Courses Undertaken
Layout

Display two cards side by side on desktop and stack them on smaller screens.

Course Card Anatomy
Institute logo on the left.
Course name.
Institute name.
Location.
Duration.
Core competencies.
Course description.
Course 1

Course: Cloud Data Engineering (includes AWS & Databricks)

Institute: Bluegenix Technologies

Logo: assets/bluegenix.png

Location: Chennai, India

Duration: Dec 2025 – Mar 2026

Competencies:

AWS Services:

S3
Redshift
Kinesis
Glue
DynamoDB

Big Data & Pipelines:

Apache Spark
Databricks
Python
SQL
Linux

Description:

Developed expertise in designing and implementing scalable data solutions and building efficient ETL pipelines.

Course 2

Course: Automation Testing & Full Stack API Testing

Institute: Testleaf Software Solutions Pvt. Ltd.

Logo: assets/testleaf.png

Location: Chennai, India

Duration: Apr 2023 – Sep 2023

Competencies:

Test Automation & BDD:

Selenium WebDriver
TestNG
Cucumber

API Testing & Mocking:

Postman
Rest Assured
Swagger
GraphQL
WireMock

Performance & CI/CD:

JMeter
Jenkins

Description:

Gained hands-on practical experience across test automation frameworks, API validation, and continuous integration workflows.

12. ContactComponent
Section Heading

Wanna Connect?

Layout

Create a two-column contact section.

Left side: Interactive social/contact cards.

Right side: Email contact form.

On mobile, stack both columns vertically.

Left Column: Contact Cards

Create three interactive cards.

Card 1: Email
Display an email icon/logo.
Platform name: Email.
Email address: sanmatimohankumar@gmail.com

On click, open the user's default email client.

Use:

mailto:sanmatimohankumar@gmail.com

The email address must be pre-filled in the To field.

Card 2: LinkedIn
Display LinkedIn logo.
Platform name: LinkedIn.

URL:

https://www.linkedin.com/in/sanmati-mohan-kumar/

Open in a new browser tab.

Card 3: GitHub
Display GitHub logo.
Platform name: GitHub.

URL:

https://github.com/Sanmati-Manikandan

Open in a new browser tab.

Use secure external-link attributes where appropriate.

Right Column: Contact Form

Create a modern email contact form with the following mandatory fields:

Name
Email
Message
Validation
All fields must be required.
Validate email format.
Prevent submission if any field is invalid.
Dynamically enable the Submit button only when every field is valid.
Display inline validation messages.
Provide clear submission feedback.
Form Submission

Implement a functional form submission mechanism.

Use a configurable email service or backend endpoint, such as EmailJS or a custom API.

Do not simulate successful email delivery without an actual integration.

Show appropriate loading, success, and error states.

Style the form using rounded inputs, soft shadows, pastel focus states, and a prominent submit button.

13. FooterComponent

Create a minimal, elegant footer.

Display this exact copyright text:

©2026 SANMATI MOHAN KUMAR. All Rights Reserved.

Center the text and maintain consistent visual styling with the rest of the website.

14. Go-To-Top Button

Implement a floating Go-To-Top button.

Requirements:

Fixed positioning at the bottom-right corner.
Initially hidden.
Appears only after the user scrolls down the page.
Uses smooth fade/slide transitions.
On click, smoothly scrolls to the top.
Use a rounded icon button.
Apply a soft shadow and pastel background.
Ensure it does not obstruct important mobile content.
15. Responsive Design Requirements

The entire website must be fully responsive.

Desktop
Full-width hero.
Three-column project grid.
Two-column About section.
Alternating Experience timeline.
Two-column Academic Qualifications and Courses cards.
Two-column Contact section.
Tablet
Two-column project grid.
Flexible About section.
Adapted timeline.
Responsive skills grids.
Compact navigation.
Mobile
Single-column project grid.
Stacked About section.
Single-column Experience timeline.
Stacked academic and course cards.
Single-column contact section.
Responsive navigation menu.
Appropriately sized typography.
Touch-friendly buttons and cards.
No horizontal overflow.

Use Tailwind responsive breakpoints consistently.

16. Functional Requirements

All interactive elements must work.

Implement:

Smooth section navigation.
Sticky header.
Active navigation state.
Light/dark theme switching.
Automatic hero slider.
Typewriter animation.
Project case study modal.
Conditional project demo links.
Scroll-triggered animations.
Contact form validation.
Functional contact form integration.
Social media navigation.
Go-To-Top button.
Responsive mobile navigation.

Use reusable hooks and components where appropriate.

17. Performance and Accessibility

Ensure the application follows frontend development best practices.

Performance
Use lazy loading for below-the-fold images.
Optimize image sizes.
Avoid unnecessary re-renders.
Use efficient React component structures.
Clean up event listeners and timers.
Avoid unnecessary dependencies.
Use lightweight animations.
Prevent layout shifts.
Respect reduced-motion preferences.
Accessibility
Use semantic HTML elements.
Provide meaningful alt attributes.
Use accessible navigation labels.
Ensure keyboard accessibility.
Provide visible focus indicators.
Maintain appropriate color contrast.
Use proper form labels.
Support keyboard interaction in modals.
Ensure buttons have accessible names.
18. Final Implementation Expectations

Build the complete portfolio website, not just a static design mockup.

Important expectations:

Implement every section in the exact specified order.
Include all nine featured projects.
Include both academic projects.
Include all listed skills and categories.
Include both professional experience entries.
Include both academic qualifications.
Include both professional courses.
Preserve the supplied descriptions and project information.
Use the provided assets from the assets folder.
Do not invent missing project URLs, logos, company details, or credentials.
Make all buttons, links, navigation items, and interactive elements functional.
Ensure the website looks polished across desktop, tablet, and mobile.
Maintain the pastel lavender design identity.
Ensure dark mode works consistently across every component.
Use clean, modular, maintainable React code.
Final Design Direction

The final website should feel like a premium personal developer portfolio with a blend of:

Modern SaaS dashboard aesthetics.
Creative developer portfolio styling.
Soft pastel glassmorphism.
Minimalist typography.
Interactive project showcases.
Elegant motion design.
Professional engineering presentation.

The overall experience should be visually memorable without compromising readability, usability, accessibility, or performance.

Deliverables:

Complete React.js application.
Tailwind CSS configuration.
Reusable component architecture.
Structured project and portfolio datasets.
Responsive styling.
Functional interactions.
Contact form integration instructions.
Setup and execution instructions in README.md.

Build the website as a cohesive, production-ready application rather than a collection of disconnected components.