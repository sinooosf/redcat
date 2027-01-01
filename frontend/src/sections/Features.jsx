import { useEffect, useRef } from 'react';
import t from '../content.js';
import FeatureView from '../components/FeatureView.jsx';

const SKINS = [
  'bg-white text-ink', 'bg-burgundy text-canvas', 'bg-blush text-ink', 'bg-red-deep text-white',
];
const clamp = (n) => Math.min(1, Math.max(0, n));

/** Tells each card how far the next one covers it (0 to 1). Only reads the scroll, never controls it. */
function useCovered(listRef) {
  useEffect(() => {
    const items = [...listRef.current.children];
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = listRef.current.getBoundingClientRect();
      if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
      const rects = items.map((el) => el.getBoundingClientRect());
      items.forEach((el, i) => {
        const next = rects[i + 1];
        const covered = next ? clamp(1 - (next.top - rects[i].top - 16) / rects[i].height) : 0;
        el.style.setProperty('--covered', covered.toFixed(3));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [listRef]);
}

export default function Features() {
  const list = useRef(null);
  useCovered(list);
  const f = t.features;
  return (
    <section id="features" className="wrap pb-20 md:pb-28">
      <h2 className="display h2 mb-9 mt-0 max-w-[15em] text-wine md:mb-12">{f.title}</h2>
      <ul ref={list} className="stack m-0 list-none p-0">
        {f.items.map((item, i) => (
          <li key={item.id} className="stack-item" style={{ '--i': i }}>
            <article className={`stack-card relative grid grid-rows-[auto_1fr] gap-4 overflow-hidden rounded-[32px] p-5 shadow-[0_-6px_24px_rgba(94,14,25,.1)] md:grid-cols-2 md:grid-rows-1 md:items-center md:gap-10 md:rounded-[44px] md:p-12 ${SKINS[i % SKINS.length]}`}>
              <div>
                <h3 className={`display m-0 text-[1.45rem] leading-[1.08] md:text-[2.5rem] ${i % 2 ? '' : 'text-wine'}`}>{item.title}</h3>
                <p className="mb-0 mt-2 max-w-[28em] leading-snug md:mt-4 md:text-[1.15rem] md:leading-relaxed">{item.text}</p>
              </div>
              <figure className="m-0 flex min-h-0 flex-col items-center justify-center gap-2">
                {item.image
                  ? <img src={item.image} alt={item.title} loading="lazy" className="max-h-full min-h-0 w-auto max-w-full rounded-2xl object-contain" />
                  : <><FeatureView id={item.id} /><figcaption className="text-xs font-semibold">{f.example}</figcaption></>}
              </figure>
              <div aria-hidden="true" className="stack-dim pointer-events-none absolute inset-0 bg-wine opacity-0" />
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
