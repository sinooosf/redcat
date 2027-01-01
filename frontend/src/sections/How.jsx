import { ArrowRight } from '@phosphor-icons/react';
import t from '../content.js';
import { Button } from '../components/ui.jsx';
import Phone from '../components/Phone.jsx';
import QrCode from '../components/QrCode.jsx';
import hat from '../assets/hat.webp';
import cloche from '../assets/cloche.webp';

const corner = 'absolute size-5 border-red-brand';
const PICTURES = {
  scan: () => (
    <div className="grid size-full place-items-center">
      <div className="relative w-[62%] p-[7%]">
        <QrCode className="w-full rounded-lg bg-white p-[7%] text-wine" />
        <i className={`${corner} left-0 top-0 rounded-tl-lg border-l-3 border-t-3`} /><i className={`${corner} right-0 top-0 rounded-tr-lg border-r-3 border-t-3`} />
        <i className={`${corner} bottom-0 left-0 rounded-bl-lg border-b-3 border-l-3`} /><i className={`${corner} bottom-0 right-0 rounded-br-lg border-b-3 border-r-3`} />
      </div>
    </div>
  ),
  order: () => <Phone action={t.how.addToCart} compact className="mx-auto mt-[9%] w-[66%] sm:w-[54%]" />,
  kitchen: () => <img src={hat} alt="" width="400" height="400" loading="lazy" className="size-full object-cover" />,
  track: () => <img src={cloche} alt="" width="400" height="400" loading="lazy" className="size-full object-cover" />,
};

export default function How() {
  const h = t.how;
  return (
    <section id="how" className="wrap pb-20 pt-5 md:pb-28 md:pt-8">
      <div className="grid gap-x-14 gap-y-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="display h2 m-0 max-w-[14em] text-wine">{h.title}</h2>
          <p className="mb-0 mt-4 max-w-[30em] text-[1.1rem] leading-relaxed text-muted">{h.text}</p>
        </div>
        <div><Button href="#demo" kind="small">{t.nav.cta}</Button></div>
      </div>
      <ol className="m-0 mt-10 grid list-none gap-6 p-0 sm:grid-cols-4 sm:gap-7 md:mt-14 lg:gap-14">
        {h.steps.map((s, i) => {
          const Picture = PICTURES[s.id];
          return (
            <li key={s.id} className="relative grid grid-cols-[124px_1fr] items-center gap-5 sm:block">
              <div className="relative">
                <div aria-hidden="true" className="h-[124px] overflow-hidden rounded-[28px] bg-[#fddcd6] sm:aspect-square sm:h-auto"><Picture /></div>
                {i < h.steps.length - 1 && <ArrowRight aria-hidden="true" weight="bold" className="absolute -bottom-[23px] left-[51px] size-[22px] rotate-90 text-red-brand sm:-right-[25px] sm:bottom-auto sm:left-auto sm:top-[calc(50%-11px)] sm:rotate-0 lg:-right-[43px] lg:top-[calc(50%-15px)] lg:size-[30px]" />}
              </div>
              <div>
                <h3 className="display h3 m-0 flex items-center gap-2.5 text-wine sm:mt-5"><span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-red-deep text-[0.95rem] text-white">{i + 1}</span>{s.title}</h3>
                <p className="mb-0 mt-2 leading-snug text-muted">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
