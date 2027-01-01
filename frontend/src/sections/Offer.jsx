import { Link, QrCode as QrIcon } from '@phosphor-icons/react';
import t from '../content.js';

const ICONS = { table: QrIcon, online: Link };

export default function Offer() {
  const o = t.offer;
  return (
    <section className="on-dark bg-burgundy py-20 text-canvas md:py-28">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-14">
          <h2 className="display h2 m-0">{o.title}</h2>
          <p className="m-0 max-w-[32em] text-[1.1rem] leading-relaxed">{o.text}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {o.cards.map((c) => {
            const Icon = ICONS[c.id];
            return (
              <article key={c.id} className="flex flex-col rounded-[32px] bg-canvas p-6 text-ink md:p-9">
                <Icon size={44} weight="bold" className="text-red-brand" aria-hidden="true" />
                <h3 className="display h2 mb-3 mt-5 text-wine">{c.title}</h3>
                <p className="m-0 max-w-[30em] text-[1.05rem] leading-relaxed text-muted">{c.text}</p>
              </article>
            );
          })}
        </div>
        {/* both channels flow into the dashboard */}
        <svg viewBox="0 0 1000 90" preserveAspectRatio="none" className="block h-[70px] w-full md:h-[90px]" aria-hidden="true">
          <path d="M250 0 C250 60 490 30 490 90 M750 0 C750 60 510 30 510 90" fill="none" stroke="#f20d2e" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mx-auto max-w-[760px] rounded-[32px] bg-red-deep p-6 text-white md:p-8">
          <h3 className="display h3 m-0 md:text-[1.7rem]">{o.dashboard}</h3>
          <p className="mb-5 mt-1.5">{o.dashboardText}</p>
          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
            {o.cards.map((c) => (
              <li key={c.id} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-ink"><b className="text-wine">{c.order}</b><span>{c.detail}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
