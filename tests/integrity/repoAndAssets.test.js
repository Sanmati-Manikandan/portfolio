import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { skillCategories } from '../../src/data/skills';

const rootDir = path.resolve(__dirname, '..', '..');

describe('Integrity Tests — Assets, Configs & Cross-References', () => {
  it('verifies public/Sanmati_Mohan_Kumar_Resume.pdf exists and is a valid PDF', () => {
    const pdfPath = path.join(rootDir, 'public', 'Sanmati_Mohan_Kumar_Resume.pdf');
    expect(fs.existsSync(pdfPath)).toBe(true);
    const buffer = fs.readFileSync(pdfPath);
    expect(buffer.length).toBeGreaterThan(10000);
    expect(buffer.subarray(0, 5).toString('utf8')).toBe('%PDF-');
  });

  it('verifies all project preview images (light and dark) exist on disk', () => {
    const projectsFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'projects.js'), 'utf8');
    const importRegex = /from\s+['"](\.\.\/assets\/[^'"]+)['"]/g;
    const matches = [...projectsFile.matchAll(importRegex)];
    expect(matches.length).toBe(22); // 11 projects x 2 (light + dark)

    matches.forEach(([, relPath]) => {
      const fullPath = path.resolve(rootDir, 'src', 'data', relPath);
      expect(fs.existsSync(fullPath), `Missing asset: ${relPath}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(0);
    });
  });

  it('verifies all brand, profile, and academic logo assets exist on disk', () => {
    const requiredAssets = [
      'src/assets/logo.png',
      'src/assets/profile.webp',
      'src/assets/crescoworks.png',
      'src/assets/sastra.png',
      'src/assets/pmist.png',
      'src/assets/bluegenix.png',
      'src/assets/testleaf.png',
    ];

    requiredAssets.forEach((rel) => {
      const fullPath = path.join(rootDir, rel);
      expect(fs.existsSync(fullPath), `Missing asset: ${rel}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(0);
    });
  });

  it('verifies every skill icon key is mapped in SkillsComponent or uses intentional fallback', () => {
    const skillsComp = fs.readFileSync(
      path.join(rootDir, 'src', 'components', 'SkillsComponent.jsx'),
      'utf8'
    );
    const intentionalFallbacks = new Set(['JSON', 'TestNG', 'JMeter', 'WireMock']);

    skillCategories.forEach((cat) => {
      cat.skills.forEach((skill) => {
        if (!intentionalFallbacks.has(skill.icon)) {
          expect(
            skillsComp.includes(skill.icon),
            `Icon "${skill.icon}" for "${skill.name}" is missing from SkillsComponent.jsx`
          ).toBe(true);
        }
      });
    });
  });

  it('verifies .gitignore excludes dependencies, build output, secrets, and SDLC Documents', () => {
    const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
    ['node_modules/', 'dist/', '.env', 'SDLC Documents/'].forEach((entry) => {
      expect(gitignore.includes(entry), `.gitignore missing: ${entry}`).toBe(true);
    });
  });
});
