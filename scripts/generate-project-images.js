import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('src/assets/projects');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const W = 800;
const H = 420;

const projects = [
  {
    file: 'proj-portfolio',
    light: { bg1: '#e0e7ff', bg2: '#fdf2f8' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <polygon points="0,0 240,0 130,160 0,210" fill="${isDark ? '#334155' : '#BAE6FD'}" fill-opacity="${isDark ? 0.5 : 0.7}"/>
      <polygon points="800,420 560,420 670,250 800,200" fill="${isDark ? '#334155' : '#FED7AA'}" fill-opacity="${isDark ? 0.45 : 0.7}"/>
      <rect x="120" y="55" width="560" height="310" rx="26" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.94" stroke="${isDark ? '#475569' : '#DDD6FE'}" stroke-width="3"/>
      <rect x="180" y="92" width="440" height="145" rx="18" fill="url(#cardGrad)"/>
      <text x="400" y="172" font-family="sans-serif" font-weight="900" font-size="24" fill="white" text-anchor="middle">SANMATI PORTFOLIO</text>
      <rect x="230" y="262" width="100" height="68" rx="14" fill="${isDark ? '#3b3363' : '#DDD6FE'}"/>
      <rect x="350" y="262" width="100" height="68" rx="14" fill="${isDark ? '#1e463b' : '#A7F3D0'}"/>
      <rect x="470" y="262" width="100" height="68" rx="14" fill="${isDark ? '#1e3a5f' : '#BAE6FD'}"/>
    `,
    defs: `<linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4f46e5" stop-opacity="0.85"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.85"/></linearGradient>`
  },
  {
    file: 'proj-weather',
    light: { bg1: '#bae6fd', bg2: '#e0f2fe' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <circle cx="620" cy="110" r="75" fill="${isDark ? '#d97706' : '#fde047'}" fill-opacity="${isDark ? 0.65 : 0.85}"/>
      <path d="M510,165 C510,130 555,115 585,135 C605,105 660,115 670,148 C705,148 715,195 680,205 L525,205 C495,205 490,170 510,165 Z" fill="${isDark ? '#94a3b8' : 'white'}" fill-opacity="0.85"/>
      <rect x="90" y="65" width="380" height="290" rx="28" fill="${isDark ? 'rgba(30,41,59,0.92)' : 'rgba(255,255,255,0.86)'}" stroke="${isDark ? '#475569' : '#7dd3fc'}" stroke-width="2.5"/>
      <text x="135" y="160" font-family="sans-serif" font-weight="900" font-size="76" fill="${isDark ? '#93c5fd' : '#0369a1'}">28°C</text>
      <text x="135" y="200" font-family="sans-serif" font-weight="700" font-size="22" fill="${isDark ? '#cbd5e1' : '#0284c7'}">Sunny &amp; Breezy</text>
      <rect x="135" y="235" width="85" height="82" rx="16" fill="${isDark ? '#334155' : '#e0f2fe'}"/>
      <rect x="235" y="235" width="85" height="82" rx="16" fill="${isDark ? '#1e3a5f' : '#bae6fd'}"/>
      <rect x="335" y="235" width="85" height="82" rx="16" fill="${isDark ? '#1e463b' : '#a7f3d0'}"/>
    `
  },
  {
    file: 'proj-ats-revamp',
    light: { bg1: '#ecfdf5', bg2: '#eff6ff' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="85" y="48" width="630" height="324" rx="26" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#A7F3D0'}" stroke-width="3"/>
      <rect x="85" y="48" width="630" height="54" rx="26" fill="${isDark ? '#334155' : '#10b981'}" fill-opacity="${isDark ? 0.6 : 0.15}"/>
      <text x="125" y="82" font-family="sans-serif" font-weight="800" font-size="20" fill="${isDark ? '#cbd5e1' : '#065f46'}">ATS RECRUITER PIPELINE</text>
      <rect x="115" y="122" width="180" height="220" rx="16" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
      <rect x="310" y="122" width="180" height="220" rx="16" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
      <rect x="505" y="122" width="180" height="220" rx="16" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
      <rect x="130" y="142" width="150" height="52" rx="12" fill="${isDark ? '#3b3363' : '#DDD6FE'}"/>
      <rect x="130" y="208" width="150" height="52" rx="12" fill="${isDark ? '#1e3a5f' : '#BAE6FD'}"/>
      <rect x="325" y="142" width="150" height="52" rx="12" fill="${isDark ? '#5c4028' : '#FED7AA'}"/>
      <rect x="325" y="208" width="150" height="52" rx="12" fill="${isDark ? '#5b2839' : '#FECDD3'}"/>
      <rect x="520" y="142" width="150" height="52" rx="12" fill="${isDark ? '#1e463b' : '#A7F3D0'}"/>
      <rect x="520" y="208" width="150" height="52" rx="12" fill="${isDark ? '#1e463b' : '#A7F3D0'}"/>
    `
  },
  {
    file: 'proj-career-portal',
    light: { bg1: '#fff7ed', bg2: '#fef3c7' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="90" y="45" width="620" height="330" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#FED7AA'}" stroke-width="3"/>
      <rect x="130" y="78" width="540" height="54" rx="27" fill="${isDark ? '#0f172a' : '#fff7ed'}" stroke="${isDark ? '#475569' : '#fdba74'}" stroke-width="2"/>
      <text x="165" y="112" font-family="sans-serif" font-weight="700" font-size="18" fill="${isDark ? '#cbd5e1' : '#9a3412'}">Search open roles, engineering &amp; research...</text>
      <rect x="550" y="87" width="108" height="36" rx="18" fill="${isDark ? '#c2410c' : '#ea580c'}"/>
      <text x="604" y="111" font-family="sans-serif" font-weight="800" font-size="14" fill="white" text-anchor="middle">FIND JOBS</text>
      <rect x="130" y="156" width="258" height="90" rx="18" fill="${isDark ? '#0f172a' : '#f8fafc'}" stroke="${isDark ? '#334155' : '#e2e8f0'}" stroke-width="1.5"/>
      <rect x="150" y="176" width="140" height="14" rx="7" fill="${isDark ? '#d97706' : '#fb923c'}"/>
      <rect x="150" y="204" width="190" height="10" rx="5" fill="${isDark ? '#475569' : '#cbd5e1'}"/>
      <rect x="412" y="156" width="258" height="90" rx="18" fill="${isDark ? '#0f172a' : '#f8fafc'}" stroke="${isDark ? '#334155' : '#e2e8f0'}" stroke-width="1.5"/>
      <rect x="432" y="176" width="140" height="14" rx="7" fill="${isDark ? '#0284c7' : '#38bdf8'}"/>
      <rect x="432" y="204" width="190" height="10" rx="5" fill="${isDark ? '#475569' : '#cbd5e1'}"/>
      <rect x="130" y="264" width="540" height="80" rx="18" fill="${isDark ? '#1e3a3a' : '#ecfdf5'}" stroke="${isDark ? '#334155' : '#a7f3d0'}" stroke-width="1.5"/>
      <text x="160" y="310" font-family="sans-serif" font-weight="800" font-size="18" fill="${isDark ? '#99f6e4' : '#065f46'}">CAREERS.ICRISAT.ORG • TALENT PORTAL</text>
    `
  },
  {
    file: 'proj-mobile-ats',
    light: { bg1: '#e0f2fe', bg2: '#ede9fe' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <circle cx="220" cy="210" r="140" fill="${isDark ? '#334155' : '#BAE6FD'}" fill-opacity="${isDark ? 0.35 : 0.7}"/>
      <circle cx="590" cy="210" r="130" fill="${isDark ? '#334155' : '#DDD6FE'}" fill-opacity="${isDark ? 0.35 : 0.7}"/>
      <rect x="295" y="30" width="210" height="360" rx="34" fill="#0f172a" stroke="${isDark ? '#475569' : '#38bdf8'}" stroke-width="4"/>
      <rect x="310" y="48" width="180" height="324" rx="24" fill="${isDark ? '#1e293b' : '#f8fafc'}"/>
      <rect x="326" y="72" width="148" height="58" rx="14" fill="${isDark ? '#1e3a5f' : '#0284c7'}"/>
      <text x="400" y="106" font-family="sans-serif" font-weight="800" font-size="15" fill="white" text-anchor="middle">MOBILE ATS</text>
      <rect x="326" y="148" width="148" height="48" rx="12" fill="${isDark ? '#334155' : '#e0f2fe'}"/>
      <rect x="326" y="208" width="148" height="48" rx="12" fill="${isDark ? '#1e463b' : '#d1fae5'}"/>
      <rect x="326" y="268" width="148" height="48" rx="12" fill="${isDark ? '#3b3363' : '#ede9fe'}"/>
      <rect x="335" y="330" width="130" height="28" rx="14" fill="${isDark ? '#0f766e' : '#10b981'}"/>
      <text x="400" y="349" font-family="sans-serif" font-weight="800" font-size="11" fill="white" text-anchor="middle">ENTERPRISE APP</text>
    `
  },
  {
    file: 'proj-referral-portal',
    light: { bg1: '#fdf2f8', bg2: '#f5f3ff' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="95" y="55" width="610" height="310" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#FECDD3'}" stroke-width="3"/>
      <circle cx="235" cy="180" r="54" fill="${isDark ? '#5b2839' : '#FECDD3'}"/>
      <circle cx="400" cy="180" r="54" fill="${isDark ? '#3b3363' : '#DDD6FE'}"/>
      <circle cx="565" cy="180" r="54" fill="${isDark ? '#1e463b' : '#A7F3D0'}"/>
      <line x1="289" y1="180" x2="346" y2="180" stroke="${isDark ? '#94a3b8' : '#f43f5e'}" stroke-width="4" stroke-dasharray="8 6"/>
      <line x1="454" y1="180" x2="511" y2="180" stroke="${isDark ? '#94a3b8' : '#10b981'}" stroke-width="4" stroke-dasharray="8 6"/>
      <text x="235" y="187" font-family="sans-serif" font-weight="900" font-size="18" fill="${isDark ? '#fda4af' : '#9f1239'}" text-anchor="middle">REFER</text>
      <text x="400" y="187" font-family="sans-serif" font-weight="900" font-size="18" fill="${isDark ? '#c4b5fd' : '#4c1d95'}" text-anchor="middle">REVIEW</text>
      <text x="565" y="187" font-family="sans-serif" font-weight="900" font-size="18" fill="${isDark ? '#6ee7b7' : '#065f46'}" text-anchor="middle">HIRED</text>
      <rect x="175" y="275" width="450" height="46" rx="23" fill="${isDark ? '#334155' : '#ffe4e6'}"/>
      <text x="400" y="304" font-family="sans-serif" font-weight="800" font-size="16" fill="${isDark ? '#e2e8f0' : '#be123c'}" text-anchor="middle">EMPLOYEE REFERRAL TRACKING PORTAL</text>
    `
  },
  {
    file: 'proj-assessment-portal',
    light: { bg1: '#ede9fe', bg2: '#e0e7ff' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="95" y="50" width="610" height="320" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#C4B5FD'}" stroke-width="3"/>
      <rect x="135" y="82" width="150" height="36" rx="18" fill="${isDark ? '#3b3363' : '#ede9fe'}"/>
      <text x="210" y="106" font-family="monospace" font-weight="800" font-size="15" fill="${isDark ? '#ddd6fe' : '#5b21b6'}" text-anchor="middle">⏱ 44:12 LEFT</text>
      <rect x="520" y="82" width="145" height="36" rx="18" fill="${isDark ? '#1e463b' : '#d1fae5'}"/>
      <text x="592" y="106" font-family="sans-serif" font-weight="800" font-size="14" fill="${isDark ? '#a7f3d0' : '#065f46'}" text-anchor="middle">Q 12 / 25</text>
      <rect x="135" y="140" width="530" height="58" rx="16" fill="${isDark ? '#0f172a' : '#f8fafc'}" stroke="${isDark ? '#334155' : '#e2e8f0'}" stroke-width="1.5"/>
      <rect x="135" y="216" width="254" height="48" rx="14" fill="${isDark ? '#3b3363' : '#DDD6FE'}" stroke="${isDark ? '#7c3aed' : '#8b5cf6'}" stroke-width="2"/>
      <rect x="411" y="216" width="254" height="48" rx="14" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
      <rect x="135" y="280" width="254" height="48" rx="14" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
      <rect x="411" y="280" width="254" height="48" rx="14" fill="${isDark ? '#0f172a' : '#f1f5f9'}"/>
    `
  },
  {
    file: 'proj-vendor-portal',
    light: { bg1: '#ccfbf1', bg2: '#e0f2fe' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="90" y="50" width="620" height="320" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#99F6E4'}" stroke-width="3"/>
      <text x="135" y="102" font-family="sans-serif" font-weight="800" font-size="22" fill="${isDark ? '#cbd5e1' : '#0f766e'}">VENDOR SOURCING &amp; PROGRESS</text>
      <rect x="135" y="130" width="165" height="205" rx="18" fill="${isDark ? '#0f172a' : '#f0fdfa'}" stroke="${isDark ? '#334155' : '#5eead4'}" stroke-width="2"/>
      <rect x="318" y="130" width="165" height="205" rx="18" fill="${isDark ? '#0f172a' : '#eff6ff'}" stroke="${isDark ? '#334155' : '#93c5fd'}" stroke-width="2"/>
      <rect x="501" y="130" width="165" height="205" rx="18" fill="${isDark ? '#0f172a' : '#f5f3ff'}" stroke="${isDark ? '#334155' : '#c4b5fd'}" stroke-width="2"/>
      <circle cx="217" cy="188" r="28" fill="${isDark ? '#0d9488' : '#14b8a6'}"/>
      <circle cx="400" cy="188" r="28" fill="${isDark ? '#2563eb' : '#3b82f6'}"/>
      <circle cx="583" cy="188" r="28" fill="${isDark ? '#7c3aed' : '#8b5cf6'}"/>
      <rect x="160" y="238" width="115" height="14" rx="7" fill="${isDark ? '#475569' : '#0f766e'}" fill-opacity="0.6"/>
      <rect x="343" y="238" width="115" height="14" rx="7" fill="${isDark ? '#475569' : '#1d4ed8'}" fill-opacity="0.6"/>
      <rect x="526" y="238" width="115" height="14" rx="7" fill="${isDark ? '#475569' : '#6d28d9'}" fill-opacity="0.6"/>
      <rect x="160" y="270" width="85" height="26" rx="13" fill="${isDark ? '#1e463b' : '#A7F3D0'}"/>
      <rect x="343" y="270" width="85" height="26" rx="13" fill="${isDark ? '#1e3a5f' : '#BAE6FD'}"/>
      <rect x="526" y="270" width="85" height="26" rx="13" fill="${isDark ? '#3b3363' : '#DDD6FE'}"/>
    `
  },
  {
    file: 'proj-tech-blog',
    light: { bg1: '#ffedd5', bg2: '#ffe4e6' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="110" y="45" width="580" height="330" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#FED7AA'}" stroke-width="3"/>
      <rect x="150" y="82" width="500" height="115" rx="18" fill="${isDark ? '#0f172a' : '#fff7ed'}"/>
      <text x="178" y="128" font-family="Georgia, serif" font-weight="700" font-size="28" fill="${isDark ? '#fed7aa' : '#9a3412'}">Tech &amp; Narrative Journal</text>
      <text x="178" y="162" font-family="sans-serif" font-weight="600" font-size="16" fill="${isDark ? '#cbd5e1' : '#c2410c'}">Engineering Essays • Clean Architecture • Stories</text>
      <rect x="150" y="218" width="238" height="122" rx="16" fill="${isDark ? '#0f172a' : '#fdf2f8'}" stroke="${isDark ? '#334155' : '#fbcfe8'}" stroke-width="1.5"/>
      <rect x="412" y="218" width="238" height="122" rx="16" fill="${isDark ? '#0f172a' : '#f0f9ff'}" stroke="${isDark ? '#334155' : '#bae6fd'}" stroke-width="1.5"/>
      <rect x="174" y="242" width="140" height="14" rx="7" fill="${isDark ? '#be185d' : '#db2777'}"/>
      <rect x="174" y="270" width="185" height="10" rx="5" fill="${isDark ? '#475569' : '#94a3b8'}"/>
      <rect x="436" y="242" width="140" height="14" rx="7" fill="${isDark ? '#0369a1' : '#0284c7'}"/>
      <rect x="436" y="270" width="185" height="10" rx="5" fill="${isDark ? '#475569' : '#94a3b8'}"/>
    `
  },
  {
    file: 'proj-virago',
    light: { bg1: '#ffe4e6', bg2: '#fdf2f8' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <circle cx="400" cy="210" r="175" fill="none" stroke="${isDark ? '#475569' : '#fda4af'}" stroke-width="3" stroke-dasharray="10 8"/>
      <circle cx="400" cy="210" r="125" fill="none" stroke="${isDark ? '#9f1239' : '#fb7185'}" stroke-width="3"/>
      <rect x="305" y="34" width="190" height="352" rx="32" fill="#0f172a" stroke="${isDark ? '#475569' : '#fb7185'}" stroke-width="4"/>
      <rect x="320" y="52" width="160" height="316" rx="22" fill="${isDark ? '#1e293b' : '#fff1f2'}"/>
      <circle cx="400" cy="180" r="54" fill="${isDark ? '#be123c' : '#e11d48'}"/>
      <text x="400" y="190" font-family="sans-serif" font-weight="900" font-size="28" fill="white" text-anchor="middle">SOS</text>
      <text x="400" y="268" font-family="sans-serif" font-weight="800" font-size="16" fill="${isDark ? '#fda4af' : '#9f1239'}" text-anchor="middle">VIRAGO SAFETY</text>
      <rect x="342" y="292" width="116" height="32" rx="16" fill="${isDark ? '#5b2839' : '#fecdd3'}"/>
      <text x="400" y="313" font-family="sans-serif" font-weight="700" font-size="12" fill="${isDark ? '#fecdd3' : '#881337'}" text-anchor="middle">GPS GUARDIAN</text>
    `
  },
  {
    file: 'proj-active-schoolie',
    light: { bg1: '#e0f2fe', bg2: '#ecfdf5' },
    dark: { bg1: '#0f172a', bg2: '#1e293b' },
    render: (isDark) => `
      <rect x="95" y="50" width="610" height="320" rx="28" fill="${isDark ? '#1e293b' : 'white'}" fill-opacity="0.95" stroke="${isDark ? '#475569' : '#BAE6FD'}" stroke-width="3"/>
      <rect x="135" y="84" width="64" height="64" rx="18" fill="${isDark ? '#1e463b' : '#d1fae5'}"/>
      <rect x="159" y="96" width="16" height="40" rx="4" fill="#10b981"/>
      <rect x="147" y="108" width="40" height="16" rx="4" fill="#10b981"/>
      <text x="220" y="116" font-family="sans-serif" font-weight="900" font-size="22" fill="${isDark ? '#cbd5e1' : '#0369a1'}">ACTIVE SCHOOLIE</text>
      <text x="220" y="140" font-family="sans-serif" font-weight="600" font-size="14" fill="${isDark ? '#6ee7b7' : '#059669'}">Student Health &amp; Wellness Records</text>
      <rect x="135" y="172" width="250" height="160" rx="18" fill="${isDark ? '#0f172a' : '#f0f9ff'}" stroke="${isDark ? '#334155' : '#bae6fd'}" stroke-width="2"/>
      <path d="M160,275 L205,275 L225,225 L250,305 L275,245 L295,275 L355,275" fill="none" stroke="${isDark ? '#38bdf8' : '#0ea5e9'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="410" y="172" width="255" height="72" rx="16" fill="${isDark ? '#1e463b' : '#ecfdf5'}"/>
      <rect x="410" y="260" width="255" height="72" rx="16" fill="${isDark ? '#3b3363' : '#ede9fe'}"/>
    `
  }
];

async function run() {
  for (const p of projects) {
    for (const mode of ['light', 'dark']) {
      const isDark = mode === 'dark';
      const palette = isDark ? p.dark : p.light;
      const fileName = isDark ? `${p.file}-dark.jpg` : `${p.file}.jpg`;
      const svg = `
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${palette.bg1}"/>
              <stop offset="100%" stop-color="${palette.bg2}"/>
            </linearGradient>
            ${p.defs || ''}
          </defs>
          <rect width="${W}" height="${H}" fill="url(#bg)"/>
          ${p.render(isDark)}
        </svg>
      `;
      await sharp(Buffer.from(svg))
        .jpeg({ quality: 92 })
        .toFile(path.join(outDir, fileName));
      console.log(`Generated ${fileName}`);
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
