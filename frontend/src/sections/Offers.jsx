import { useState } from 'react';
import { Check } from '@phosphor-icons/react';
import t from '../content.js';
import { formatPrice } from '../lib/prices.js';
import { whatsappLink } from '../lib/whatsapp.js';
import { Button } from '../components/ui.jsx';

export default function Offers({ table }) {
  const o = t.offers;
  const [currency, setCurrency] = useState('USD');
  return (
    <section id="offers" className="wrap py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="display h2 m-0 max-w-[13em] text-wine">{o.title}</h2>
          <p className="mb-0 mt-4 text-[1.1rem] text-muted">{o.text}</p>
        </div>
        <div role="group" aria-label={o.currency} className="flex rounded-full bg-white p-1">
          {['USD', 'DZD'].map((c) => (
            <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}
              className={`min-h-11 rounded-full px-6 font-bold ${currency === c ? 'bg-wine text-canvas' : 'text-wine'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
        {o.cards.map((c) => {
          const top = c.recommended;
          return (
            <article key={c.id} className={`relative rounded-[32px] p-6 md:p-8 ${top ? 'on-dark bg-burgundy pt-10 text-canvas shadow-[0_24px_50px_rgba(94,14,25,.28)] md:pt-12 lg:-mt-5' : 'bg-white'}`}>
              {c.badge && <span className="absolute start-6 top-0 -translate-y-1/2 rounded-full bg-red-deep px-4 py-1.5 font-bold text-white md:start-8">{c.badge}</span>}
              <h3 className={`display m-0 text-[1.6rem] ${top ? '' : 'text-wine'}`}>{c.name}</h3>
              <p className={`mb-5 mt-2 ${top ? '' : 'text-muted'}`}>{c.text}</p>
              <dl className={`m-0 grid gap-2 border-y-2 py-4 ${top ? 'border-canvas/25' : 'border-blush'}`}>
                {['setup', 'monthly'].map((kind) => {
                  const price = formatPrice(c.id, currency, kind, table);
                  return (
                    <div key={kind} className="flex items-baseline justify-between gap-3">
                      <dt>{o[kind]} ({currency})</dt>
                      <dd className="m-0 text-end">
                        {price
                          ? <span className="display text-[1.5rem]">{price}</span>
                          : <a href={whatsappLink(o.quoteMessage(c.name, currency))} target="_blank" rel="noreferrer" className={`inline-block py-1 font-extrabold underline underline-offset-4 ${top ? 'text-canvas' : 'text-red-deep'}`}>{o.quote}</a>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <ul className="my-5 grid list-none gap-2.5 p-0">
                {c.includes.map((x) => <li key={x} className="flex gap-2.5"><Check size={20} weight="bold" aria-hidden="true" className={`mt-0.5 shrink-0 ${top ? '' : 'text-red-deep'}`} />{x}</li>)}
              </ul>
              <Button href="#demo" kind={top ? 'light' : 'small'} className="w-full">{o.button}</Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
