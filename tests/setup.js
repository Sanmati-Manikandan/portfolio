import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Mock IntersectionObserver for Framer Motion whileInView in jsdom
class MockIntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = MockIntersectionObserver;

// Mock matchMedia for theme detection in App.jsx
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock scroll helpers for jsdom
window.scrollTo = vi.fn();
Element.prototype.scrollIntoView = vi.fn();

// Polyfill execCommand & queryCommandState for contentEditable tests in jsdom
if (!document.execCommand) {
  document.execCommand = vi.fn(() => true);
}
if (!document.queryCommandState) {
  document.queryCommandState = vi.fn(() => false);
}
