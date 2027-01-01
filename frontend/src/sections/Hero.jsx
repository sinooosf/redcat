import { Play } from '@phosphor-icons/react';
import t from '../content.js';
import { Button } from '../components/ui.jsx';
import { KitchenScreen } from '../components/Screens.jsx';
import cat from '../assets/cat-peek.webp';
import photo from '../assets/restaurant.webp';
import photoSmall from '../assets/restaurant-small.webp';

export default function Hero({ onDemo }) {
  const h = t.hero;
  return (
    <section id="top" className="relative overflow-clip bg-cream">
      {/* On phones the photo sits behind the tablet only; on wide screens it fills the section and fades to cream under the text */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[56%] sm:h-[62%] lg:h-full">
        <img src={photo} srcSet={`${photoSmall} 800w, ${photo} 1536w`} sizes="100vw" alt="" width="1536" height="1024" fetchPriority="high" className="size-full object-cover object-[78%_100%] lg:object-bottom" />
        <div className="absolute inset-0 bg-linear-to-b from-cream to-transparent to-35% lg:bg-linear-to-r lg:from-cream lg:from-22% lg:to-58%" />
      </div>
      <div className="wrap relative grid items-end gap-4 pt-[104px] lg:min-h-[760px] lg:grid-cols-[46fr_54fr] lg:gap-8 lg:pt-[92px]">
        <div className="lg:self-center lg:pb-10">
          <h1 className="h1"><span className="whitespace-nowrap">{h.line1}</span><br /><span className="text-red-brand">{h.line2}</span></h1>
          <p className="mb-7 mt-5 max-w-[25em] text-[1.1rem] leading-relaxed text-muted lg:text-[1.25rem]">{h.text}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button onClick={onDemo} size="px-8 py-[1.1rem] text-[1.05rem]">{t.cta}</Button>
            <a href="#how" className="group inline-flex min-h-12 items-center gap-3 font-semibold text-ink no-underline">
              <span className="grid size-11 place-items-center rounded-full border-2 border-red-brand text-red-brand transition-colors group-hover:bg-red-brand group-hover:text-white"><Play size={17} weight="fill" aria-hidden="true" /></span>{h.secondary}
            </a>
          </div>
        </div>
        <figure className="float relative m-0 mx-auto w-full max-w-[660px] pb-9 pt-2 sm:pb-12 lg:pb-14">
          {/* the paws rest on the top edge of the tablet */}
          <img src={cat} alt="The Redcat mascot, a smiling red cat with a chef hat" width="620" height="737" fetchPriority="high" className="relative z-10 mx-auto -mb-[3.6%] block w-[35%] translate-x-[18%]" />
          <KitchenScreen className="tilt-right" />
          <figcaption className="absolute bottom-2.5 end-2 rounded-full bg-warm/90 px-2.5 py-0.5 text-xs text-muted sm:bottom-4">{t.exampleNote}</figcaption>
        </figure>
      </div>
    </section>
  );
}
