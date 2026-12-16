import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

globalThis.fetch = vi.fn(() => Promise.resolve({ ok: true, status: 204, json: () => Promise.resolve({}) }));

// jsdom lacks these browser APIs
window.scrollTo = () => {};
Element.prototype.scrollIntoView = Element.prototype.scrollIntoView || (() => {});
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
window.IntersectionObserver = window.IntersectionObserver || IO;
window.HTMLMediaElement.prototype.play = window.HTMLMediaElement.prototype.play || (() => Promise.resolve());
window.HTMLMediaElement.prototype.pause = window.HTMLMediaElement.prototype.pause || (() => {});

export function mockMatchMedia(matcher) {
  window.matchMedia = (query) => ({
    matches: matcher(query), media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; },
  });
}
mockMatchMedia(() => false);
