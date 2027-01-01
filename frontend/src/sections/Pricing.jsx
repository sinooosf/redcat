import { useState } from 'react';
import { GlobeSimple, PicnicTable } from '@phosphor-icons/react';
import t from '../content.js';
import { formatPrice } from '../lib/prices.js';
import { whatsappLink } from '../lib/whatsapp.js';
import { Button, Reveal } from '../components/ui.jsx';
import Phone from '../components/Phone.jsx';
import stand from '../assets/qr-stand.webp';
import photoSmall from '../assets/restaurant-small.webp';

const ICONS = { dineIn: PicnicTable, online: GlobeSimple };

export default function Pricing({ table }) {
  const p = t.pricing;
  const [currency, setCurrency] = useState('USD');
  return (
    <section id="pricing" className="wrap py-16 lg:py-20">
      <div className="relative text-center">
        <h2 className="h2">{p.title}</h2>
        <p className="mb-0 mt-3 text-[1.1rem] text-muted">{p.text}</p>
        <div role="group" aria-label={p.currency} className="mx-auto mt-6 flex w-fit rounded-full border border-line bg-white p-1 shadow-card lg:absolute lg:end-0 lg:top-1 lg:mt-0">
          {['USD', 'DZD'].map((c) => (
            <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)} className={`min-h-11 rounded-full px-5 font-semibold transition-colors ${currency === c ? 'bg-red-brand text-white' : 'text-ink hover:text-red-brand'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="mt-9 grid gap-5 lg:mt-11 lg:grid-cols-2">
        {p.cards.map((c, i) => {
          const Icon = ICONS[c.id];
          const setup = formatPrice(c.id, currency, 'setup', table);
          const monthly = formatPrice(c.id, currency, 'monthly', table);
          return (
            <Reveal key={c.id} wait={i * 0.1}>
              <article className="lift grid h-full overflow-hidden rounded-[26px] border border-line bg-warm shadow-card sm:grid-cols-[1fr_42%]">
                <div className="flex flex-col items-start p-6 lg:p-7">
                  <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-blush text-red-brand"><Icon size={32} weight="bold" /></span>
                  <h3 className="mb-2 mt-4 text-[1.55rem] font-extrabold leading-tight tracking-[-0.03em]">{c.title}</h3>
                  <p className="mb-5 mt-0 leading-relaxed text-muted">{c.text}</p>
                  {(setup || monthly) && <p className="mb-5 mt-0 text-[1.05rem]">{setup && <span className="block"><b className="text-[1.4rem]">{setup}</b> {p.setup}</span>}{monthly && <span className="block"><b className="text-[1.4rem]">{monthly}</b> {p.monthly}</span>}</p>}
                  <Button href={whatsappLink(p.message(c.title, currency))} target="_blank" rel="noreferrer" className="mt-auto" size="px-6 py-3.5">{p.button}</Button>
                </div>
                <div className="relative h-[250px] overflow-hidden sm:h-auto sm:min-h-[290px] sm:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
                  {c.id === 'dineIn'
                    ? <img src={stand} alt="A Redcat QR code card standing on a restaurant table" width="640" height="640" loading="lazy" className="zoom absolute inset-0 size-full object-cover" />
                    : <><img src={photoSmall} alt="" width="800" height="533" loading="lazy" className="absolute inset-0 size-full object-cover object-right" /><Phone action={p.orderNow} className="zoom absolute inset-x-0 top-[9%] mx-auto w-[140px] rotate-[5deg] lg:w-[150px]" /></>}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
