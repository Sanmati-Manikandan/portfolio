import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetsDir = path.resolve('src/assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// 1. Logo (Modern Monogram 'SMK' - Sanmati Mohan Kumar)
const logoSvg = `
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED" />
      <stop offset="50%" stop-color="#6366F1" />
      <stop offset="100%" stop-color="#3B82F6" />
    </linearGradient>
    <linearGradient id="innerGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DDD6FE" />
      <stop offset="100%" stop-color="#A7F3D0" />
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#4C1D95" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="20" y="20" width="216" height="216" rx="64" fill="url(#logoBg)" filter="url(#shadow)"/>
  <rect x="24" y="24" width="208" height="208" rx="60" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
  
  <!-- Subtle background tech grid lines -->
  <path d="M40 128 H216 M128 40 V216" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  <circle cx="128" cy="128" r="70" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-dasharray="6 6"/>

  <!-- Stylized Monogram S-M-K -->
  <g transform="translate(128, 128)" text-anchor="middle" dominant-baseline="central">
    <text font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="64" fill="#FFFFFF" letter-spacing="-1">
      <tspan fill="url(#innerGlow)">S</tspan><tspan fill="#FFFFFF">M</tspan><tspan fill="#BAE6FD">K</tspan>
    </text>
    <circle cx="58" cy="-28" r="7" fill="#A7F3D0"/>
  </g>
</svg>
`;

// 2. Profile (Clean, modern developer portrait avatar with pastel background)
const profileSvg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DDD6FE" />
      <stop offset="50%" stop-color="#E0E7FF" />
      <stop offset="100%" stop-color="#BAE6FD" />
    </linearGradient>
    <linearGradient id="pShirt" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#312E81" />
      <stop offset="100%" stop-color="#1E1B4B" />
    </linearGradient>
    <linearGradient id="pSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FCD34D" />
      <stop offset="100%" stop-color="#F59E0B" />
    </linearGradient>
    <linearGradient id="pHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6366F1" />
      <stop offset="100%" stop-color="#8B5CF6" />
    </linearGradient>
  </defs>

  <!-- Background Circle with Soft Pastel Radial Fill -->
  <circle cx="256" cy="256" r="230" fill="url(#pBg)"/>
  
  <!-- Decorative Background Geometric Rings -->
  <circle cx="256" cy="256" r="210" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="4"/>
  <circle cx="256" cy="256" r="185" fill="none" stroke="rgba(99,102,241,0.2)" stroke-width="2" stroke-dasharray="10 12"/>

  <!-- Floating Tech Sparkles -->
  <polygon points="120,110 125,125 140,130 125,135 120,150 115,135 100,130 115,125" fill="#A7F3D0"/>
  <polygon points="380,130 384,142 396,146 384,150 380,162 376,150 364,146 376,142" fill="#FED7AA"/>
  <polygon points="390,340 393,350 403,353 393,356 390,366 387,356 377,353 387,350" fill="#DDD6FE"/>
  <circle cx="100" cy="320" r="8" fill="#FECDD3"/>

  <!-- Character Group Clip -->
  <g clip-path="url(#circleClip)">
    <clipPath id="circleClip">
      <circle cx="256" cy="256" r="224"/>
    </clipPath>

    <!-- Torso / Hoodie -->
    <path d="M140 430 C150 380, 190 350, 256 350 C322 350, 362 380, 372 430 L395 520 L117 520 Z" fill="url(#pShirt)"/>
    <!-- Hoodie V-neck collar & accent -->
    <path d="M220 350 L256 410 L292 350" fill="none" stroke="#6366F1" stroke-width="8" stroke-linecap="round"/>
    <path d="M236 410 L276 410" stroke="#A7F3D0" stroke-width="4" stroke-linecap="round"/>

    <!-- Neck -->
    <rect x="232" y="280" width="48" height="70" rx="10" fill="#E59866"/>
    <!-- Chin Shadow -->
    <ellipse cx="256" cy="300" rx="30" ry="12" fill="#D35400" opacity="0.2"/>

    <!-- Face Shape -->
    <path d="M190 190 C190 140, 322 140, 322 190 C322 255, 290 295, 256 295 C222 295, 190 255, 190 190 Z" fill="#F0B27A"/>

    <!-- Ears -->
    <circle cx="186" cy="205" r="16" fill="#F0B27A"/>
    <circle cx="326" cy="205" r="16" fill="#F0B27A"/>

    <!-- Modern Hair Cut -->
    <path d="M180 180 C180 120, 210 90, 256 88 C302 90, 332 120, 332 180 C332 185, 320 160, 305 155 C285 150, 256 150, 225 158 C200 165, 185 180, 180 180 Z" fill="url(#pHair)"/>
    
    <!-- Modern Glasses -->
    <rect x="195" y="180" width="48" height="34" rx="10" fill="none" stroke="#1E1B4B" stroke-width="5"/>
    <rect x="269" y="180" width="48" height="34" rx="10" fill="none" stroke="#1E1B4B" stroke-width="5"/>
    <line x1="243" y1="194" x2="269" y2="194" stroke="#1E1B4B" stroke-width="5"/>
    <line x1="184" y1="190" x2="195" y2="194" stroke="#1E1B4B" stroke-width="4"/>
    <line x1="317" y1="194" x2="328" y2="190" stroke="#1E1B4B" stroke-width="4"/>

    <!-- Eyes Behind Lenses -->
    <circle cx="219" cy="197" r="4.5" fill="#1E293B"/>
    <circle cx="293" cy="197" r="4.5" fill="#1E293B"/>
    <circle cx="221" cy="195" r="1.5" fill="#FFFFFF"/>
    <circle cx="295" cy="195" r="1.5" fill="#FFFFFF"/>

    <!-- Eyebrows -->
    <path d="M200 172 Q219 168 238 174" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <path d="M274 174 Q293 168 312 172" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>

    <!-- Nose -->
    <path d="M256 200 L253 226 L262 226" fill="none" stroke="#D35400" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Smile -->
    <path d="M236 250 Q256 268 276 250" fill="none" stroke="#935116" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>
`;

// 3. SASTRA Deemed University Logo
const sastraSvg = `
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4C1D95" />
      <stop offset="100%" stop-color="#1E1B4B" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="48" fill="url(#sBg)"/>
  <circle cx="128" cy="128" r="95" fill="none" stroke="#DDD6FE" stroke-width="4" stroke-opacity="0.4"/>
  <circle cx="128" cy="128" r="85" fill="#2E1065" stroke="#A78BFA" stroke-width="2"/>
  
  <!-- SASTRA Temple Kalasam / Academic Torch Emblem -->
  <g transform="translate(128, 110)">
    <path d="M0 -45 L15 -25 L0 -35 L-15 -25 Z" fill="#FCD34D"/>
    <circle cx="0" cy="-20" r="10" fill="#F59E0B"/>
    <path d="M-22 15 C-22 -10, 22 -10, 22 15 Z" fill="#DDD6FE"/>
    <rect x="-14" y="15" width="28" height="18" fill="#FCD34D" rx="4"/>
    <path d="M-30 33 C-15 38, 15 38, 30 33 L26 40 C12 44, -12 44, -26 40 Z" fill="#A78BFA"/>
  </g>

  <text x="128" y="185" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="20" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">SASTRA</text>
  <text x="128" y="202" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="600" font-size="9" fill="#DDD6FE" text-anchor="middle" letter-spacing="1.5">DEEMED UNIVERSITY</text>
</svg>
`;

// 4. PMIST Logo (Periyar Maniammai Institute of Science & Technology)
const pmistSvg = `
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F766E" />
      <stop offset="100%" stop-color="#134E4A" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="48" fill="url(#pGrad)"/>
  <circle cx="128" cy="128" r="95" fill="none" stroke="#A7F3D0" stroke-width="4" stroke-opacity="0.4"/>
  <circle cx="128" cy="128" r="85" fill="#115E59" stroke="#5EEAD4" stroke-width="2"/>

  <!-- Academic Torch / Gear / Science Emblem -->
  <g transform="translate(128, 108)">
    <circle cx="0" cy="0" r="32" fill="none" stroke="#FED7AA" stroke-width="5" stroke-dasharray="12 4"/>
    <circle cx="0" cy="0" r="18" fill="#042F2E"/>
    <polygon points="0,-24 7,-8 24,-8 11,3 16,19 0,9 -16,19 -11,3 -24,-8 -7,-8" fill="#FCD34D"/>
  </g>

  <text x="128" y="185" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">PMIST</text>
  <text x="128" y="202" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="600" font-size="8.5" fill="#A7F3D0" text-anchor="middle" letter-spacing="1">INSTITUTE OF SCI &amp; TECH</text>
</svg>
`;

// 5. Bluegenix Technologies Logo
const bluegenixSvg = `
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0284C7" />
      <stop offset="100%" stop-color="#0369A1" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="48" fill="url(#bGrad)"/>
  <circle cx="128" cy="128" r="95" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-opacity="0.4"/>

  <!-- Tech Cloud / Data Network Nodes -->
  <g transform="translate(128, 110)">
    <path d="M-35 15 C-45 15, -48 0, -38 -5 C-38 -20, -18 -32, 0 -30 C15 -35, 36 -20, 36 -5 C45 0, 45 15, 35 15 Z" fill="#FFFFFF" opacity="0.95"/>
    <circle cx="-16" cy="-5" r="4" fill="#0284C7"/>
    <circle cx="14" cy="-5" r="4" fill="#0284C7"/>
    <circle cx="0" cy="5" r="4" fill="#0284C7"/>
    <line x1="-16" y1="-5" x2="0" y2="5" stroke="#0284C7" stroke-width="2"/>
    <line x1="14" y1="-5" x2="0" y2="5" stroke="#0284C7" stroke-width="2"/>
  </g>

  <text x="128" y="185" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="18" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">BLUEGENIX</text>
  <text x="128" y="202" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="600" font-size="9" fill="#BAE6FD" text-anchor="middle" letter-spacing="1.5">TECHNOLOGIES</text>
</svg>
`;

// 6. Testleaf Logo
const testleafSvg = `
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="tGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#16A34A" />
      <stop offset="100%" stop-color="#15803D" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="48" fill="url(#tGrad)"/>
  <circle cx="128" cy="128" r="95" fill="none" stroke="#BBF7D0" stroke-width="4" stroke-opacity="0.4"/>

  <!-- Test Automation Leaf with Checkmark -->
  <g transform="translate(128, 108)">
    <path d="M0 -35 C35 -35, 45 5, 20 28 C-5 45, -35 25, -25 -5 C-20 -20, -10 -35, 0 -35 Z" fill="#86EFAC"/>
    <path d="M-15 0 C0 10, 15 20, 20 28" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- Validation Checkmark -->
    <path d="M-8 4 L-2 10 L14 -6" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <text x="128" y="185" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="20" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">TESTLEAF</text>
  <text x="128" y="202" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="600" font-size="8.5" fill="#DCFCE7" text-anchor="middle" letter-spacing="1">SOFTWARE SOLUTIONS</text>
</svg>
`;

const items = [
  { name: 'logo.png', svg: logoSvg },
  { name: 'profile.png', svg: profileSvg },
  { name: 'sastra.png', svg: sastraSvg },
  { name: 'pmist.png', svg: pmistSvg },
  { name: 'bluegenix.png', svg: bluegenixSvg },
  { name: 'testleaf.png', svg: testleafSvg }
];

async function generate() {
  for (const item of items) {
    const dest = path.join(assetsDir, item.name);
    await sharp(Buffer.from(item.svg))
      .png()
      .toFile(dest);
    console.log(`Generated: ${item.name}`);
  }
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});

