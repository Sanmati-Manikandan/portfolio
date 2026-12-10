# Personal Portfolio Website – Sanmati Mohan Kumar

> A high-performance, responsive single-page personal portfolio website engineered with **React.js**, **Tailwind CSS**, and **Framer Motion**, celebrating a distinctive pastel glassmorphism aesthetic and component-driven architecture.

---

## 🎨 Global Design System

- **Background (Light Mode)**: `#e7e6fc` (soft lavender)
- **Background (Dark Mode)**: `#0e1118` (deep obsidian / slate)
- **Pastel Accent Palette**:
  - **Mint**: `#A7F3D0`
  - **Lavender**: `#DDD6FE`
  - **Sky Blue**: `#BAE6FD`
  - **Peach**: `#FED7AA`
  - **Rose**: `#FECDD3`
- **Typography & Edges**: Fully rounded corners (`rounded-2xl`, `rounded-3xl`, `rounded-4xl`, `rounded-full`), zero pure black (`#000000`), backdrop-blur glass panels, and subtle ambient shadows.

---

## 🚀 Sections Architecture

1. **HeaderComponent**:
   - Sticky navigation bar with responsive backdrop blur.
   - Live availability badge (`Available` with pulsating glow).
   - Smooth scrolling navigation links with dynamic scroll-spy active state highlighting.
   - Accessible Dark/Light theme switcher.
   - Mobile hamburger navigation drawer.

2. **HeroComponent**:
   - Abstract polygon vector design and pastel decorative accents on both sides.
   - Main Text:
     - `SANMATI MOHAN KUMAR`
     - `DEVELOPER | DESIGNER | CODER`
     - `BUILDING WITH PASSION`
   - **5-second Auto-Looping Slider**:
     - Starts directly on the **third slide** on initial load.
     - **Typewriter Effect** on the third slide: *"There's no use case that can't be solved through code"*.
     - Distinct visual cards for Developer, Designer, Coder, and Techie.
   - **Key Metric Cards**:
     - `2+` Years frontend development experience
     - `3+` Deployed enterprise web & mobile apps
     - `8+` Projects worked

3. **AboutComponent**:
   - Responsive two-column layout with profile portrait container and decorative backdrop glow.
   - Full professional engineering biography.
   - **My Philosophies** subsection (3 cards):
     - `01. Purpose-Driven Craftsmanship`
     - `02. Disciplined Execution`
     - `03. Continuous Evolution`

4. **ProjectsComponent**:
   - Responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile) displaying all 9 featured projects:
     1. Portfolio Application (React.js, Antigravity)
     2. Full-Stack Weather & Environmental Mapping Application (Angular, Node.js, Firebase)
     3. Production ATS Platform – Live UI Revamp (Angular 8, SCSS, Material Design)
     4. Enterprise Career Portal (Angular, careers.icrisat.org)
     5. Cross-Platform Mobile ATS (Flutter, Dart, Google Play Store)
     6. Internal Employee Referral Portal (Angular, SCSS, Material Design)
     7. Candidate Assessment Portal (Angular, TypeScript, SCSS)
     8. Enterprise Vendor Management Portal (Angular, Material Components)
     9. Personal Tech & Narrative Blog (Angular, Node.js, Firebase)
   - **Case Study Modal**: Comprehensive modal with project overview, tech chips, and implementation notes with keyboard accessibility (Escape to close).
   - **Academic Projects Subsection**:
     1. Virago (Women Safety Application - Android, Java, XML)
     2. Active Schoolie (School Health Management System - ASP.NET, C#, SQL Server)

5. **SkillsComponent**:
   - 9 categorized skill cards with 40+ technologies and recognizable logos:
     - Frontend, Data & Formats, Backend & Testing, Languages, Cloud & Big Data, Tools & Platforms, AI Collaborators, Methodologies, Workflow Acceleration.

6. **ExperienceComponent**:
   - Chronological vertical timeline with alternating left/right layout on desktop and single-column on mobile.
   - Senior Software Engineer (CrescoWorks, 2020 – 2022).
   - UI Developer Intern (CrescoWorks, 2019 – 2020).

7. **AcademicsComponent**:
   - **Academic Qualifications**:
     - MCA: SASTRA Deemed University (7.78 CGPA, First Class with Distinction)
     - BCA: Periyar Maniammai Institute of Science and Technology (7.93 CGPA, Gold Medalist)
   - **Courses Undertaken**:
     - Cloud Data Engineering (Bluegenix Technologies)
     - Automation Testing & Full Stack API Testing (Testleaf Software Solutions)

8. **ContactComponent**:
   - Left Column: 3 interactive cards (Email `sanmatimohankumar@gmail.com`, LinkedIn, GitHub).
   - Right Column: Modern email contact form with full validation, dynamic button enablement, and submission feedback.

9. **FooterComponent**:
   - Minimalist copyright: `©2026 SANMATI MOHAN KUMAR. All Rights Reserved.`

10. **GoToTopButton**:
    - Floating button at bottom-right appearing smoothly when scrolled down.

---

## 🛠️ Setup and Execution Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (v9.0.0 or higher)

### Installation
```bash
# Clone or navigate to the directory
cd "d:\React Projects\Portfolio"

# Install project dependencies
npm install
```

### Running Development Server
```bash
npm run dev
```
The application will launch locally at `http://localhost:3000` (or `http://localhost:5173`).

### Building for Production
```bash
npm run build
```
This generates the optimized bundle in the `dist/` directory.

### Previewing the Production Build
```bash
npm run preview
```

---

## 📧 Contact Form Integration Instructions

The contact form is configured to provide immediate submission validation and automatically construct a drafted message via `mailto:sanmatimohankumar@gmail.com`.

To integrate directly with a cloud delivery provider like **EmailJS**:
1. Sign up at [EmailJS](https://www.emailjs.com/).
2. Create an Email Service (e.g. Gmail) and an Email Template.
3. Install `@emailjs/browser`:
   ```bash
   npm install @emailjs/browser
   ```
4. In `src/components/ContactComponent.jsx`, uncomment or invoke `emailjs.send()`:
   ```javascript
   import emailjs from '@emailjs/browser';

   await emailjs.send(
     'YOUR_SERVICE_ID',
     'YOUR_TEMPLATE_ID',
     {
       from_name: formData.name,
       from_email: formData.email,
       message: formData.message,
       to_email: 'sanmatimohankumar@gmail.com'
     },
     'YOUR_PUBLIC_KEY'
   );
   ```

