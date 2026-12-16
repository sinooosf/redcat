import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayout, px } from '../components/Layout.jsx';
import { prefersReducedMotion } from '../hooks/useMediaQuery.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * The thin red guide line. The SVG path is drawn progressively with the scroll
 * position of the page (stroke-dashoffset, scrubbed by ScrollTrigger), and un-draws
 * when scrolling back up. `pathLength=1` keeps it independent of the rendered size.
 */
export default function GuideLine({ triggerRef }) {
  const L = useLayout();
  const pathRef = useRef(null);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;
    // Path length in SVG user units: constant at any screen size because the viewBox scales uniformly.
    const len = (typeof path.getTotalLength === 'function' ? Math.ceil(path.getTotalLength()) : 2000) + 2;
    path.style.strokeDasharray = `${len} ${len}`;
    if (prefersReducedMotion() || !triggerRef.current) {
      path.style.strokeDashoffset = '0';
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          // progress follows the page scroll: 0 at the top, fully drawn at the very bottom
          start: 0,
          end: 'max',
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [L.name, triggerRef]);

  return (
    <svg
      data-testid="guide-line"
      aria-hidden="true"
      viewBox={`0 0 ${L.W} ${L.H}`}
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      style={{ width: '100%', height: px(L.H), zIndex: 1, willChange: 'transform', transform: 'translateZ(0)' }}
    >
      <path
        ref={pathRef}
        d={L.line}
        fill="none"
        stroke="#e8112d"
        strokeWidth={L.name === 'desktop' ? 1.5 : 1.1}
        strokeLinecap="butt"
        strokeOpacity="0.9"
        strokeDashoffset="0"
      />
    </svg>
  );
}
