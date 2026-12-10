import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetsDir = path.resolve('src/assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const W = 1600;
const H = 900;

// Helper to build a hexagon grid SVG fragment
function buildHexGrid(strokeColor, fillPalette) {
  const r = 52;
  const dx = r * 1.732;
  const dy = r * 1.5;
  let out = '';
  let idx = 0;
  for (let row = -1; row < 14; row++) {
    for (let col = -1; col < 20; col++) {
      const cx = col * dx + (row % 2 === 0 ? 0 : dx / 2);
      const cy = row * dy;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        pts.push(`${(cx + r * 0.94 * Math.cos(angle)).toFixed(1)},${(cy + r * 0.94 * Math.sin(angle)).toFixed(1)}`);
      }
      const fill = fillPalette[idx % fillPalette.length];
      const op = ((idx * 7) % 5) * 0.04 + 0.04;
      out += `<polygon points="${pts.join(' ')}" fill="${fill}" fill-opacity="${op.toFixed(2)}" stroke="${strokeColor}" stroke-width="1.5"/>`;
      idx++;
    }
  }
  return out;
}

// Helper to build blueprint grid lines
function buildBlueprintGrid(lineColor, majorColor) {
  let out = '';
  for (let x = 0; x <= W; x += 40) {
    const isMajor = x % 160 === 0;
    out += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${isMajor ? majorColor : lineColor}" stroke-width="${isMajor ? 1.5 : 0.8}"/>`;
  }
  for (let y = 0; y <= H; y += 40) {
    const isMajor = y % 160 === 0;
    out += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${isMajor ? majorColor : lineColor}" stroke-width="${isMajor ? 1.5 : 0.8}"/>`;
  }
  return out;
}

// 1. DESIGNER (Background: Flowing Abstract Fluid Waves & Organic Pastel Ribbons)
function makeDesignerSvg(isDark) {
  const bg1 = isDark ? '#0b1e4a' : '#eef2ff';
  const bg2 = isDark ? '#172e6e' : '#fdf2f8';
  const bg3 = isDark ? '#1e3a8a' : '#e0f2fe';
  const wave1 = isDark ? '#4338ca' : '#DDD6FE';
  const wave2 = isDark ? '#0284c7' : '#BAE6FD';
  const wave3 = isDark ? '#db2777' : '#FECDD3';
  const wave4 = isDark ? '#0d9488' : '#A7F3D0';
  const cardBg = isDark ? 'rgba(15, 35, 85, 0.84)' : 'rgba(255, 255, 255, 0.88)';
  const cardStroke = isDark ? 'rgba(147, 197, 253, 0.38)' : 'rgba(139, 92, 246, 0.25)';
  const titleFill = isDark ? '#f8fafc' : '#1e1b4b';
  const subFill = isDark ? '#93c5fd' : '#6d28d9';
  const innerCard = isDark ? '#142c66' : '#f8fafc';

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="50%" stop-color="${bg2}"/>
        <stop offset="100%" stop-color="${bg3}"/>
      </linearGradient>
      <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${isDark ? '#c4b5fd' : '#4c1d95'}"/>
        <stop offset="50%" stop-color="${isDark ? '#7dd3fc' : '#2563eb'}"/>
        <stop offset="100%" stop-color="${isDark ? '#f9a8d4' : '#db2777'}"/>
      </linearGradient>
      <filter id="blurLg" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="45"/>
      </filter>
      <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${isDark ? '#05102b' : '#4c1d95'}" flood-opacity="${isDark ? '0.55' : '0.16'}"/>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#bg)"/>

    <!-- Flowing Abstract Fluid Waves (Unique Background 1) -->
    <path d="M-100,260 C260,80 540,420 920,200 C1240,20 1440,260 1700,140 L1700,-50 L-100,-50 Z" fill="${wave1}" fill-opacity="${isDark ? 0.35 : 0.65}"/>
    <path d="M-100,650 C300,480 620,760 1020,560 C1340,400 1480,620 1700,480 L1700,950 L-100,950 Z" fill="${wave2}" fill-opacity="${isDark ? 0.32 : 0.6}"/>
    <path d="M-100,780 C340,660 720,860 1120,690 C1390,575 1520,760 1700,660 L1700,950 L-100,950 Z" fill="${wave3}" fill-opacity="${isDark ? 0.28 : 0.55}"/>
    <circle cx="260" cy="240" r="190" fill="${wave3}" fill-opacity="${isDark ? 0.22 : 0.45}" filter="url(#blurLg)"/>
    <circle cx="1320" cy="300" r="220" fill="${wave4}" fill-opacity="${isDark ? 0.22 : 0.48}" filter="url(#blurLg)"/>

    <!-- Floating Glassmorphic UI Dashboard Tablet -->
    <g filter="url(#shadow)">
      <rect x="330" y="135" width="660" height="440" rx="34" fill="${cardBg}" stroke="${cardStroke}" stroke-width="2.5"/>
      <!-- Window Dots -->
      <circle cx="375" cy="175" r="8" fill="#fb7185"/>
      <circle cx="403" cy="175" r="8" fill="#fbbf24"/>
      <circle cx="431" cy="175" r="8" fill="#34d399"/>
      <rect x="470" y="165" width="220" height="20" rx="10" fill="${innerCard}"/>

      <!-- Left Sidebar -->
      <rect x="360" y="210" width="130" height="335" rx="20" fill="${innerCard}"/>
      <rect x="380" y="238" width="90" height="16" rx="8" fill="#8b5cf6" fill-opacity="0.7"/>
      <rect x="380" y="274" width="75" height="12" rx="6" fill="${isDark ? '#3b82f6' : '#cbd5e1'}" fill-opacity="0.6"/>
      <rect x="380" y="302" width="82" height="12" rx="6" fill="${isDark ? '#3b82f6' : '#cbd5e1'}" fill-opacity="0.5"/>
      <rect x="380" y="330" width="65" height="12" rx="6" fill="${isDark ? '#3b82f6' : '#cbd5e1'}" fill-opacity="0.5"/>

      <!-- Chart Card -->
      <rect x="512" y="210" width="445" height="175" rx="24" fill="${innerCard}"/>
      <path d="M545,345 C605,295 660,330 720,265 C780,205 840,295 925,235" fill="none" stroke="#8b5cf6" stroke-width="6" stroke-linecap="round"/>
      <path d="M545,345 C605,320 660,350 720,305 C780,260 840,325 925,280" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>

      <!-- Bottom Mini UI Cards -->
      <rect x="512" y="405" width="212" height="140" rx="24" fill="${innerCard}"/>
      <circle cx="572" cy="475" r="36" fill="none" stroke="#34d399" stroke-width="12" stroke-dasharray="160 70"/>
      <rect x="625" y="455" width="75" height="14" rx="7" fill="#34d399" fill-opacity="0.8"/>
      <rect x="625" y="482" width="55" height="10" rx="5" fill="${isDark ? '#93c5fd' : '#94a3b8'}" fill-opacity="0.6"/>

      <rect x="745" y="405" width="212" height="140" rx="24" fill="${innerCard}"/>
      <rect x="772" y="438" width="145" height="16" rx="8" fill="#f472b6" fill-opacity="0.85"/>
      <rect x="772" y="470" width="115" height="14" rx="7" fill="#38bdf8" fill-opacity="0.75"/>
      <rect x="772" y="500" width="130" height="14" rx="7" fill="#a78bfa" fill-opacity="0.75"/>
    </g>

    <!-- Mobile Wireframe Card (Right) -->
    <g filter="url(#shadow)">
      <rect x="1030" y="170" width="250" height="425" rx="38" fill="${cardBg}" stroke="${cardStroke}" stroke-width="2.5"/>
      <rect x="1115" y="190" width="80" height="8" rx="4" fill="${isDark ? '#60a5fa' : '#cbd5e1'}"/>
      <rect x="1056" y="220" width="198" height="150" rx="20" fill="${innerCard}" stroke="#8b5cf6" stroke-opacity="0.45" stroke-width="2"/>
      <line x1="1062" y1="226" x2="1248" y2="364" stroke="#8b5cf6" stroke-opacity="0.4" stroke-width="2"/>
      <line x1="1248" y1="226" x2="1062" y2="364" stroke="#8b5cf6" stroke-opacity="0.4" stroke-width="2"/>
      <rect x="1056" y="392" width="198" height="22" rx="11" fill="#8b5cf6" fill-opacity="0.8"/>
      <rect x="1056" y="428" width="150" height="14" rx="7" fill="${isDark ? '#60a5fa' : '#94a3b8'}" fill-opacity="0.5"/>
      <rect x="1056" y="454" width="175" height="14" rx="7" fill="${isDark ? '#60a5fa' : '#94a3b8'}" fill-opacity="0.4"/>
      <circle cx="1095" cy="532" r="24" fill="#fb7185" fill-opacity="0.85"/>
      <circle cx="1155" cy="532" r="24" fill="#38bdf8" fill-opacity="0.85"/>
      <circle cx="1215" cy="532" r="24" fill="#34d399" fill-opacity="0.85"/>
    </g>

    <!-- Floating Typography & Palette Badges -->
    <g filter="url(#shadow)">
      <rect x="650" y="60" width="240" height="105" rx="24" fill="${cardBg}" stroke="${cardStroke}" stroke-width="2"/>
      <text x="720" y="122" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="46" fill="${titleFill}" text-anchor="middle">Aa</text>
      <text x="825" y="122" font-family="Georgia, serif" font-weight="700" font-size="46" fill="${subFill}" text-anchor="middle">Tt</text>
    </g>

    <g filter="url(#shadow)">
      <rect x="210" y="485" width="268" height="72" rx="36" fill="${cardBg}" stroke="${cardStroke}" stroke-width="2"/>
      <circle cx="254" cy="521" r="16" fill="#A7F3D0"/>
      <circle cx="299" cy="521" r="16" fill="#DDD6FE"/>
      <circle cx="344" cy="521" r="16" fill="#BAE6FD"/>
      <circle cx="389" cy="521" r="16" fill="#FED7AA"/>
      <circle cx="434" cy="521" r="16" fill="#FECDD3"/>
    </g>

    <!-- Bottom Title Typography -->
    <text x="${W / 2}" y="742" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="88" fill="url(#titleGrad)" text-anchor="middle" letter-spacing="8">DESIGNER</text>
    <text x="${W / 2}" y="802" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="700" font-size="30" fill="${subFill}" text-anchor="middle" letter-spacing="6">UI/UX  |  ARCHITECT</text>
  </svg>`;
}

// 2. DEVELOPER (Background: Architectural Blueprint Grid & Glowing Circuit Tracks)
function makeDeveloperSvg(isDark) {
  const bg1 = isDark ? '#091b42' : '#eff6ff';
  const bg2 = isDark ? '#122c68' : '#ecfeff';
  const gridMinor = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(37, 99, 235, 0.07)';
  const gridMajor = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(37, 99, 235, 0.14)';
  const cardBg = isDark ? 'rgba(13, 36, 92, 0.9)' : 'rgba(255, 255, 255, 0.92)';
  const cardStroke = isDark ? '#38bdf8' : '#3b82f6';
  const titleFill = isDark ? '#fbbf24' : '#1d4ed8';
  const subFill = isDark ? '#e0f2fe' : '#0f766e';

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="devBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="platGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isDark ? '#1e3a8a' : '#dbeafe'}"/>
        <stop offset="100%" stop-color="${isDark ? '#0c4a6e' : '#ccfbf1'}"/>
      </linearGradient>
      <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="${isDark ? '#040e29' : '#1e3a8a'}" flood-opacity="${isDark ? '0.6' : '0.18'}"/>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#devBg)"/>
    <!-- Blueprint Grid Background (Unique Background 2) -->
    ${buildBlueprintGrid(gridMinor, gridMajor)}

    <!-- Circuit Data Pathways -->
    <g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M220,260 L440,260 L540,360" stroke="#38bdf8" stroke-opacity="0.7"/>
      <path d="M220,460 L400,460 L520,410" stroke="#f59e0b" stroke-opacity="0.75"/>
      <path d="M1380,260 L1140,260 L1040,360" stroke="#34d399" stroke-opacity="0.75"/>
      <path d="M1380,460 L1180,460 L1060,410" stroke="#f472b6" stroke-opacity="0.75"/>
    </g>

    <!-- Isometric Base Platform -->
    <g filter="url(#shadow)">
      <polygon points="800,150 1160,340 800,530 440,340" fill="url(#platGrad)" stroke="${cardStroke}" stroke-opacity="0.6" stroke-width="3"/>
      <polygon points="440,340 800,530 800,565 440,375" fill="${isDark ? '#172554' : '#bfdbfe'}"/>
      <polygon points="1160,340 800,530 800,565 1160,375" fill="${isDark ? '#0f172a' : '#93c5fd'}"/>
    </g>

    <!-- Central Web Monitor -->
    <g filter="url(#shadow)">
      <rect x="650" y="160" width="300" height="200" rx="22" fill="${cardBg}" stroke="${cardStroke}" stroke-width="3"/>
      <rect x="674" y="188" width="252" height="140" rx="12" fill="${isDark ? '#0a1938' : '#eff6ff'}"/>
      <rect x="694" y="210" width="110" height="16" rx="8" fill="#38bdf8"/>
      <rect x="694" y="242" width="190" height="12" rx="6" fill="#34d399"/>
      <rect x="694" y="268" width="160" height="12" rx="6" fill="#fbbf24"/>
      <rect x="694" y="294" width="130" height="12" rx="6" fill="#a78bfa"/>
      <rect x="765" y="360" width="70" height="22" rx="6" fill="${cardStroke}"/>
    </g>

    <!-- Left Mobile Device Node -->
    <g filter="url(#shadow)">
      <rect x="200" y="200" width="135" height="220" rx="24" fill="${cardBg}" stroke="#38bdf8" stroke-width="3"/>
      <rect x="220" y="228" width="95" height="160" rx="12" fill="${isDark ? '#142c66' : '#e0f2fe'}"/>
      <circle cx="267" cy="295" r="24" fill="#38bdf8" fill-opacity="0.3" stroke="#38bdf8" stroke-width="3"/>
      <text x="267" y="303" font-family="monospace" font-weight="800" font-size="18" fill="${isDark ? '#ffffff' : '#0369a1'}" text-anchor="middle">&lt;/&gt;</text>
    </g>

    <!-- Right Database Cylinder & API Badge -->
    <g filter="url(#shadow)">
      <ellipse cx="1325" cy="250" rx="75" ry="26" fill="#f59e0b"/>
      <path d="M1250,250 L1250,360 A75,26 0 0,0 1400,360 L1400,250 Z" fill="#d97706"/>
      <ellipse cx="1325" cy="250" rx="75" ry="26" fill="#fbbf24"/>
      <path d="M1250,295 A75,26 0 0,0 1400,295" fill="none" stroke="#fef3c7" stroke-width="2.5"/>
      <path d="M1250,335 A75,26 0 0,0 1400,335" fill="none" stroke="#fef3c7" stroke-width="2.5"/>
    </g>

    <!-- Floating API & Git Nodes -->
    <g filter="url(#shadow)">
      <rect x="460" y="105" width="130" height="58" rx="18" fill="${cardBg}" stroke="#34d399" stroke-width="2.5"/>
      <text x="525" y="142" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="22" fill="#10b981" text-anchor="middle">REST API</text>

      <rect x="1010" y="105" width="140" height="58" rx="18" fill="${cardBg}" stroke="#f472b6" stroke-width="2.5"/>
      <text x="1080" y="142" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="22" fill="#ec4899" text-anchor="middle">CI / CD</text>
    </g>

    <!-- Bottom Title Typography -->
    <text x="${W / 2}" y="742" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="88" fill="${titleFill}" text-anchor="middle" letter-spacing="8">DEVELOPER</text>
    <text x="${W / 2}" y="802" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="700" font-size="30" fill="${subFill}" text-anchor="middle" letter-spacing="5">FULLSTACK  |  INTEGRATION SPECIALIST</text>
  </svg>`;
}

// 3. CORE PRINCIPLE (Background: Radiant Prism Sunburst & Crystal Light Rays; clean bottom 38% for live typing animation)
function makeCorePrincipleSvg(isDark) {
  const bg1 = isDark ? '#0a1c47' : '#e0f2fe';
  const bg2 = isDark ? '#172e6e' : '#ede9fe';
  const bg3 = isDark ? '#0c2357' : '#fdf2f8';
  const ray1 = isDark ? '#38bdf8' : '#BAE6FD';
  const ray2 = isDark ? '#818cf8' : '#DDD6FE';
  const ray3 = isDark ? '#34d399' : '#A7F3D0';
  const ray4 = isDark ? '#fb7185' : '#FECDD3';
  const cubeStroke = isDark ? '#67e8f9' : '#6366f1';

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cpBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="50%" stop-color="${bg2}"/>
        <stop offset="100%" stop-color="${bg3}"/>
      </linearGradient>
      <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isDark ? '#38bdf8' : '#a5f3fc'}" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="${isDark ? '#818cf8' : '#c4b5fd'}" stop-opacity="0.75"/>
      </linearGradient>
      <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isDark ? '#1d4ed8' : '#93c5fd'}" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="${isDark ? '#4338ca' : '#a7f3d0'}" stop-opacity="0.75"/>
      </linearGradient>
      <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isDark ? '#0284c7' : '#bae6fd'}" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="${isDark ? '#0d9488' : '#ddd6fe'}" stop-opacity="0.8"/>
      </linearGradient>
      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="35"/>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#cpBg)"/>

    <!-- Radiant Sunburst Prism Rays (Unique Background 3) -->
    <g opacity="${isDark ? 0.28 : 0.55}">
      <polygon points="800,320 -100,-100 320,-100" fill="${ray1}"/>
      <polygon points="800,320 520,-100 940,-100" fill="${ray2}"/>
      <polygon points="800,320 1160,-100 1650,-100" fill="${ray3}"/>
      <polygon points="800,320 1700,120 1700,480" fill="${ray4}"/>
      <polygon points="800,320 -100,140 -100,480" fill="${ray3}"/>
    </g>

    <!-- Central Luminous Aura -->
    <circle cx="800" cy="310" r="240" fill="${isDark ? '#38bdf8' : '#ffffff'}" fill-opacity="${isDark ? 0.25 : 0.7}" filter="url(#glow)"/>

    <!-- 3D Translucent Holographic Cube in Upper-Center -->
    <g stroke="${cubeStroke}" stroke-width="3.5" stroke-linejoin="round">
      <!-- Top Face -->
      <polygon points="800,115 975,215 800,315 625,215" fill="url(#cubeTop)"/>
      <!-- Left Face -->
      <polygon points="625,215 800,315 800,505 625,405" fill="url(#cubeLeft)"/>
      <!-- Right Face -->
      <polygon points="975,215 800,315 800,505 975,405" fill="url(#cubeRight)"/>
    </g>

    <!-- Floating Code Symbols & Logic Badges around Cube -->
    <g font-family="monospace" font-weight="900">
      <rect x="460" y="230" width="110" height="62" rx="18" fill="${isDark ? '#142c66' : '#ffffff'}" fill-opacity="0.9" stroke="#38bdf8" stroke-width="2.5"/>
      <text x="515" y="270" font-size="28" fill="${isDark ? '#67e8f9' : '#0284c7'}" text-anchor="middle">&lt;/&gt;</text>

      <rect x="1030" y="230" width="110" height="62" rx="18" fill="${isDark ? '#142c66' : '#ffffff'}" fill-opacity="0.9" stroke="#a78bfa" stroke-width="2.5"/>
      <text x="1085" y="270" font-size="28" fill="${isDark ? '#c4b5fd' : '#6d28d9'}" text-anchor="middle">&#123; &#125;</text>

      <rect x="735" y="275" width="130" height="64" rx="18" fill="${isDark ? '#0f2557' : '#ffffff'}" fill-opacity="0.92" stroke="#34d399" stroke-width="2.5"/>
      <text x="800" y="316" font-size="28" fill="${isDark ? '#6ee7b7' : '#059669'}" text-anchor="middle">=&gt;</text>
    </g>
    <!-- Bottom 38% intentionally kept clean for the live React typewriter animation -->
  </svg>`;
}

// 4. CODER (Background: Geometric Hexagon Honeycomb Mesh)
function makeCoderSvg(isDark) {
  const bg1 = isDark ? '#091f44' : '#ecfdf5';
  const bg2 = isDark ? '#0f3057' : '#f0fdfa';
  const hexStroke = isDark ? 'rgba(52, 211, 153, 0.22)' : 'rgba(16, 185, 129, 0.22)';
  const hexFills = isDark
    ? ['#1e3a8a', '#0d9488', '#0284c7', '#4338ca']
    : ['#A7F3D0', '#99F6E4', '#BAE6FD', '#DDD6FE'];
  const editorBg = isDark ? '#0c1f4a' : '#ffffff';
  const editorStroke = isDark ? '#34d399' : '#10b981';
  const sideBg = isDark ? '#132a63' : '#f1f5f9';
  const titleFill = isDark ? '#34d399' : '#047857';
  const subFill = isDark ? '#e2e8f0' : '#0f172a';

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="coderBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${isDark ? '#040e29' : '#065f46'}" flood-opacity="${isDark ? '0.6' : '0.16'}"/>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#coderBg)"/>
    <!-- Hexagon Honeycomb Background (Unique Background 4) -->
    ${buildHexGrid(hexStroke, hexFills)}

    <!-- Left Explorer Panel -->
    <g filter="url(#shadow)">
      <rect x="190" y="160" width="260" height="390" rx="26" fill="${sideBg}" stroke="${editorStroke}" stroke-opacity="0.45" stroke-width="2"/>
      <text x="225" y="210" font-family="monospace" font-weight="800" font-size="18" fill="${isDark ? '#6ee7b7' : '#059669'}">SRC / MODULES</text>
      <rect x="225" y="240" width="160" height="14" rx="7" fill="#38bdf8" fill-opacity="0.7"/>
      <rect x="245" y="274" width="150" height="14" rx="7" fill="#a78bfa" fill-opacity="0.7"/>
      <rect x="245" y="308" width="130" height="14" rx="7" fill="#34d399" fill-opacity="0.8"/>
      <rect x="245" y="342" width="140" height="14" rx="7" fill="#fbbf24" fill-opacity="0.7"/>
      <rect x="225" y="382" width="175" height="14" rx="7" fill="#f472b6" fill-opacity="0.7"/>
    </g>

    <!-- Main IDE Code Window -->
    <g filter="url(#shadow)">
      <rect x="480" y="110" width="660" height="475" rx="30" fill="${editorBg}" stroke="${editorStroke}" stroke-width="3"/>
      <rect x="480" y="110" width="660" height="52" rx="30" fill="${isDark ? '#142d6b' : '#ecfdf5'}"/>
      <circle cx="520" cy="136" r="8" fill="#fb7185"/>
      <circle cx="548" cy="136" r="8" fill="#fbbf24"/>
      <circle cx="576" cy="136" r="8" fill="#34d399"/>
      <text x="810" y="142" font-family="monospace" font-weight="700" font-size="18" fill="${isDark ? '#93c5fd' : '#0f766e'}" text-anchor="middle">Architecture.tsx</text>

      <!-- Syntax Highlighted Code Bars -->
      <g font-family="monospace" font-size="20" font-weight="700">
        <text x="520" y="210" fill="#a78bfa">import <tspan fill="#38bdf8">&#123; CleanCode &#125;</tspan> from <tspan fill="#10b981">'./core'</tspan>;</text>
        <text x="520" y="255" fill="#ec4899">export function <tspan fill="${isDark ? '#fbbf24' : '#d97706'}">solveUseCase</tspan>() &#123;</text>
        <text x="555" y="300" fill="${isDark ? '#e2e8f0' : '#334155'}">const <tspan fill="#38bdf8">architecture</tspan> = <tspan fill="#10b981">'scalable'</tspan>;</text>
        <text x="555" y="345" fill="${isDark ? '#e2e8f0' : '#334155'}">const <tspan fill="#38bdf8">complexity</tspan> = <tspan fill="#a78bfa">O(log n)</tspan>;</text>
        <text x="555" y="390" fill="#ec4899">return <tspan fill="#10b981">buildWithPassion</tspan>(architecture);</text>
        <text x="520" y="435" fill="#ec4899">&#125;</text>
      </g>

      <!-- Bottom Status Pill inside IDE -->
      <rect x="520" y="490" width="580" height="58" rx="18" fill="${isDark ? '#142d6b' : '#f0fdfa'}"/>
      <text x="555" y="526" font-family="monospace" font-weight="700" font-size="18" fill="#10b981">✓ All 42 Unit &amp; Integration Tests Passed</text>
    </g>

    <!-- Right Terminal Badge -->
    <g filter="url(#shadow)">
      <rect x="1180" y="230" width="210" height="190" rx="34" fill="${editorBg}" stroke="#38bdf8" stroke-width="3"/>
      <text x="1285" y="335" font-family="monospace" font-weight="900" font-size="64" fill="#38bdf8" text-anchor="middle">&lt;/&gt;</text>
      <text x="1285" y="385" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="18" fill="#10b981" text-anchor="middle">TYPESCRIPT</text>
    </g>

    <!-- Bottom Title Typography -->
    <text x="${W / 2}" y="742" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="88" fill="${titleFill}" text-anchor="middle" letter-spacing="8">CODER</text>
    <text x="${W / 2}" y="802" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="700" font-size="30" fill="${subFill}" text-anchor="middle" letter-spacing="5">CLEAN ARCHITECT  |  ALGORITHM ENTHUSIAST</text>
  </svg>`;
}

// 5. TEAM PLAYER (Background: Concentric Orbital Rings & Overlapping Soft Circles)
function makeTeamPlayerSvg(isDark) {
  const bg1 = isDark ? '#0c1f4e' : '#fff7ed';
  const bg2 = isDark ? '#172e6e' : '#f0f9ff';
  const ringStroke = isDark ? 'rgba(125, 211, 252, 0.25)' : 'rgba(59, 130, 246, 0.2)';
  const cardBg = isDark ? 'rgba(14, 36, 90, 0.9)' : 'rgba(255, 255, 255, 0.92)';
  const cardStroke = isDark ? '#60a5fa' : '#818cf8';
  const titleFill = isDark ? '#7dd3fc' : '#1e3a8a';
  const subFill = isDark ? '#e0f2fe' : '#0f766e';

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tpBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="tpTitle" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${isDark ? '#7dd3fc' : '#2563eb'}"/>
        <stop offset="100%" stop-color="${isDark ? '#6ee7b7' : '#0d9488'}"/>
      </linearGradient>
      <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="${isDark ? '#040e29' : '#1e3a8a'}" flood-opacity="${isDark ? '0.6' : '0.16'}"/>
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="url(#tpBg)"/>

    <!-- Concentric Orbital Rings & Overlapping Pastel Circles (Unique Background 5) -->
    <circle cx="800" cy="360" r="190" fill="none" stroke="${ringStroke}" stroke-width="2.5"/>
    <circle cx="800" cy="360" r="300" fill="none" stroke="${ringStroke}" stroke-width="2" stroke-dasharray="14 10"/>
    <circle cx="800" cy="360" r="420" fill="none" stroke="${ringStroke}" stroke-width="2"/>
    <circle cx="420" cy="240" r="180" fill="${isDark ? '#1e40af' : '#FED7AA'}" fill-opacity="${isDark ? 0.25 : 0.45}"/>
    <circle cx="1180" cy="240" r="180" fill="${isDark ? '#0d9488' : '#A7F3D0'}" fill-opacity="${isDark ? 0.22 : 0.45}"/>
    <circle cx="1160" cy="480" r="150" fill="${isDark ? '#be185d' : '#FECDD3'}" fill-opacity="${isDark ? 0.2 : 0.45}"/>

    <!-- Curved Collaboration Streams -->
    <path d="M430,220 Q620,260 720,340" fill="none" stroke="#38bdf8" stroke-width="4"/>
    <path d="M1170,220 Q980,260 880,340" fill="none" stroke="#34d399" stroke-width="4"/>
    <path d="M430,490 Q620,450 720,380" fill="none" stroke="#a78bfa" stroke-width="4"/>
    <path d="M1170,490 Q980,450 880,380" fill="none" stroke="#fb7185" stroke-width="4"/>

    <!-- Center Agile Kanban Hub -->
    <g filter="url(#shadow)">
      <rect x="615" y="210" width="370" height="295" rx="30" fill="${cardBg}" stroke="${cardStroke}" stroke-width="3"/>
      <text x="800" y="256" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800" font-size="22" fill="${isDark ? '#f8fafc' : '#1e293b'}" text-anchor="middle">AGILE SPRINT BOARD</text>

      <!-- 3 Columns -->
      <rect x="642" y="278" width="96" height="198" rx="16" fill="${isDark ? '#142c66' : '#f1f5f9'}"/>
      <text x="690" y="302" font-family="sans-serif" font-weight="800" font-size="13" fill="#64748b" text-anchor="middle">TO DO</text>
      <rect x="654" y="318" width="72" height="44" rx="10" fill="#BAE6FD"/>
      <rect x="654" y="374" width="72" height="44" rx="10" fill="#DDD6FE"/>

      <rect x="752" y="278" width="96" height="198" rx="16" fill="${isDark ? '#142c66' : '#f1f5f9'}"/>
      <text x="800" y="302" font-family="sans-serif" font-weight="800" font-size="13" fill="#3b82f6" text-anchor="middle">DOING</text>
      <rect x="764" y="318" width="72" height="44" rx="10" fill="#FED7AA"/>
      <rect x="764" y="374" width="72" height="44" rx="10" fill="#FECDD3"/>

      <rect x="862" y="278" width="96" height="198" rx="16" fill="${isDark ? '#142c66' : '#f1f5f9'}"/>
      <text x="910" y="302" font-family="sans-serif" font-weight="800" font-size="13" fill="#10b981" text-anchor="middle">DONE</text>
      <rect x="874" y="318" width="72" height="44" rx="10" fill="#A7F3D0"/>
      <rect x="874" y="374" width="72" height="44" rx="10" fill="#A7F3D0"/>
    </g>

    <!-- 4 Team Member Avatar Nodes -->
    ${[
      { cx: 400, cy: 210, ring: '#38bdf8', shirt: '#2563eb', skin: '#f5cba7', hair: '#1e293b' },
      { cx: 1200, cy: 210, ring: '#34d399', shirt: '#059669', skin: '#8d5524', hair: '#0f172a' },
      { cx: 400, cy: 495, ring: '#a78bfa', shirt: '#7c3aed', skin: '#f0b27a', hair: '#311b92' },
      { cx: 1200, cy: 495, ring: '#fb7185', shirt: '#db2777', skin: '#f5cba7', hair: '#334155' }
    ].map(av => `
      <g filter="url(#shadow)">
        <circle cx="${av.cx}" cy="${av.cy}" r="64" fill="${cardBg}" stroke="${av.ring}" stroke-width="5"/>
        <path d="M${av.cx - 34},${av.cy + 44} C${av.cx - 28},${av.cy + 14} ${av.cx + 28},${av.cy + 14} ${av.cx + 34},${av.cy + 44}" fill="${av.shirt}"/>
        <circle cx="${av.cx}" cy="${av.cy - 8}" r="22" fill="${av.skin}"/>
        <path d="M${av.cx - 22},${av.cy - 12} C${av.cx - 22},${av.cy - 36} ${av.cx + 22},${av.cy - 36} ${av.cx + 22},${av.cy - 12} Z" fill="${av.hair}"/>
      </g>
    `).join('')}

    <!-- Bottom Title Typography -->
    <text x="${W / 2}" y="742" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="88" fill="url(#tpTitle)" text-anchor="middle" letter-spacing="8">TEAM PLAYER</text>
    <text x="${W / 2}" y="802" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="700" font-size="30" fill="${subFill}" text-anchor="middle" letter-spacing="5">AGILE COLLABORATOR  |  MENTOR &amp; BUILDER</text>
  </svg>`;
}

const targets = [
  { name: 'slide-light-designer.jpg', svg: makeDesignerSvg(false) },
  { name: 'slide-light-developer.jpg', svg: makeDeveloperSvg(false) },
  { name: 'slide-light-core-principle.jpg', svg: makeCorePrincipleSvg(false) },
  { name: 'slide-light-coder.jpg', svg: makeCoderSvg(false) },
  { name: 'slide-light-team-player.jpg', svg: makeTeamPlayerSvg(false) },

  { name: 'slide-dark-designer.jpg', svg: makeDesignerSvg(true) },
  { name: 'slide-dark-developer.jpg', svg: makeDeveloperSvg(true) },
  { name: 'slide-dark-core-principle.jpg', svg: makeCorePrincipleSvg(true) },
  { name: 'slide-dark-coder.jpg', svg: makeCoderSvg(true) },
  { name: 'slide-dark-team-player.jpg', svg: makeTeamPlayerSvg(true) }
];

async function run() {
  for (const item of targets) {
    const dest = path.join(assetsDir, item.name);
    await sharp(Buffer.from(item.svg))
      .jpeg({ quality: 92 })
      .toFile(dest);
    console.log(`Generated ${item.name}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
