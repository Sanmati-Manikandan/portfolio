import sharp from 'sharp';
import path from 'path';

const artifactDir = 'C:/Users/Admin/.gemini/antigravity/brain/cf5d5cd3-f8be-4688-aa09-56b35236f57b';

const options = [
  {
    name: 'logo-option-1.png',
    svg: `
      <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#7C3AED"/>
            <stop offset="55%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#14B8A6"/>
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="224" height="224" rx="64" fill="url(#g1)"/>
        <rect x="26" y="26" width="204" height="204" rx="54" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
        <text x="128" y="142" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="88" fill="#FFFFFF" text-anchor="middle">&lt;S/&gt;</text>
        <circle cx="196" cy="64" r="10" fill="#A7F3D0"/>
      </svg>
    `
  },
  {
    name: 'logo-option-2.png',
    svg: `
      <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g2a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EC4899"/>
            <stop offset="50%" stop-color="#8B5CF6"/>
            <stop offset="100%" stop-color="#06B6D4"/>
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="224" height="224" rx="64" fill="#1E1B4B"/>
        <polygon points="48,176 92,72 128,136 164,72 208,176 176,176 156,126 128,176 100,126 80,176" fill="url(#g2a)"/>
        <circle cx="128" cy="56" r="10" fill="#FED7AA"/>
      </svg>
    `
  },
  {
    name: 'logo-option-3.png',
    svg: `
      <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366F1"/>
            <stop offset="100%" stop-color="#0EA5E9"/>
          </linearGradient>
        </defs>
        <circle cx="128" cy="128" r="110" fill="url(#g3)"/>
        <circle cx="128" cy="128" r="92" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-dasharray="18 10"/>
        <text x="128" y="146" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="68" fill="#FFFFFF" text-anchor="middle" letter-spacing="-2">SM</text>
        <circle cx="192" cy="70" r="11" fill="#FECDD3"/>
        <circle cx="64" cy="186" r="9" fill="#A7F3D0"/>
      </svg>
    `
  },
  {
    name: 'logo-option-4.png',
    svg: `
      <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#DDD6FE"/>
            <stop offset="50%" stop-color="#BAE6FD"/>
            <stop offset="100%" stop-color="#A7F3D0"/>
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="224" height="224" rx="64" fill="url(#g4)"/>
        <rect x="24" y="24" width="208" height="208" rx="56" fill="none" stroke="#FFFFFF" stroke-width="4"/>
        <text x="128" y="150" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="84" fill="#312E81" text-anchor="middle">{ S }</text>
      </svg>
    `
  }
];

async function run() {
  for (const o of options) {
    await sharp(Buffer.from(o.svg)).png().toFile(path.join(artifactDir, o.name));
    console.log(`Generated ${o.name}`);
  }

  // Write chosen Option 4 with vibrant indigo-violet-cyan background to src/assets/logo.png
  const chosenLogoSvg = `
    <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g4chosen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4F46E5"/>
          <stop offset="55%" stop-color="#7C3AED"/>
          <stop offset="100%" stop-color="#06B6D4"/>
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="224" height="224" rx="64" fill="url(#g4chosen)"/>
      <rect x="24" y="24" width="208" height="208" rx="56" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="4"/>
      <text x="128" y="152" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="86" fill="#FFFFFF" text-anchor="middle">{ S }</text>
    </svg>
  `;
  await sharp(Buffer.from(chosenLogoSvg)).png().toFile(path.resolve('src/assets/logo.png'));
  console.log('Updated src/assets/logo.png');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
