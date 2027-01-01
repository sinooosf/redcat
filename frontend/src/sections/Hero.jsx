import { Play } from '@phosphor-icons/react';
import t, { video } from '../content.js';
import { Burst, Button } from '../components/ui.jsx';
import MiniDemo from '../components/MiniDemo.jsx';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-clip rounded-b-[44px] bg-canvas pb-12 pt-[104px] md:rounded-b-[90px] lg:pb-20 lg:pt-[132px]">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="relative">
          <h1 className="display h1 m-0 text-wine">{t.hero.line1}<br /><span className="text-red-brand">{t.hero.line2}</span></h1>
          <p className="mb-7 mt-5 max-w-[30em] text-[1.1rem] leading-relaxed text-muted md:text-[1.2rem]">{t.hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="#demo">{t.hero.primary}</Button>
            {/* until a video is set in content.js, this leads to the four steps */}
            <Button kind="quiet" href={video.src ? '#video' : '#how'}><Play size={18} weight="fill" aria-hidden="true" />{t.hero.secondary}</Button>
          </div>
        </div>
        <div className="relative">
          <Burst className="drift absolute -end-5 -top-9 w-20 text-red-brand md:-end-8 md:w-24" />
          <MiniDemo />
        </div>
      </div>
    </section>
  );
}
