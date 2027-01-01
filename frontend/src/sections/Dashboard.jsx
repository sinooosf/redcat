import { Check } from '@phosphor-icons/react';
import t from '../content.js';
import { Reveal } from '../components/ui.jsx';
import { AnalyticsScreen } from '../components/Screens.jsx';
import photo from '../assets/restaurant.webp';
import photoSmall from '../assets/restaurant-small.webp';

export default function Dashboard() {
  const d = t.dashboard;
  return (
    <section className="relative overflow-clip">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 lg:h-full">
        <img src={photo} srcSet={`${photoSmall} 800w, ${photo} 1536w`} sizes="100vw" alt="" width="1536" height="1024" loading="lazy" className="size-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-linear-to-b from-cream to-cream/20 to-60% lg:bg-linear-to-r lg:from-cream lg:from-28% lg:to-cream/10 lg:to-75%" />
      </div>
      <div className="wrap relative grid items-center gap-9 py-12 lg:grid-cols-[36fr_64fr] lg:gap-12 lg:py-16">
        <div className="relative">
          <h2 className="h2">{d.line1}<br /><span className="text-red-brand">{d.line2}</span></h2>
          <p className="mb-6 mt-4 max-w-[28em] text-[1.1rem] leading-relaxed text-muted">{d.text}</p>
          <ul className="m-0 grid list-none gap-3.5 p-0">
            {d.list.map((x) => <li key={x} className="flex items-center gap-3 font-semibold"><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-red-brand text-white"><Check size={15} weight="bold" /></span>{x}</li>)}
          </ul>
          <svg viewBox="0 0 90 44" aria-hidden="true" className="absolute -end-4 bottom-3 hidden w-20 text-red-brand lg:block"><path d="M3 34C28 44 58 36 80 11M62 9L82 8 80 28" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <Reveal as="figure" className="relative m-0 pb-7 lg:-me-[7vw]">
          <AnalyticsScreen className="tilt-left" />
          <figcaption className="absolute bottom-0 start-2 rounded-full bg-warm/90 px-2.5 py-0.5 text-xs text-muted">{t.exampleNote}</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
