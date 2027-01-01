import { CaretDown } from '@phosphor-icons/react';
import t, { isMissing } from '../content.js';

export default function Faq() {
  return (
    <section id="faq" className="wrap grid gap-6 pb-16 lg:grid-cols-[36fr_64fr] lg:gap-12 lg:pb-20">
      <h2 className="h2">{t.faq.title}</h2>
      <div className="border-t border-line">
        {t.faq.items.filter((x) => !isMissing(x.a)).map((x) => (
          <details key={x.q} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.1rem] font-bold hover:text-red-brand [&::-webkit-details-marker]:hidden">
              {x.q}<CaretDown size={20} weight="bold" aria-hidden="true" className="shrink-0 text-red-brand transition-transform group-open:rotate-180" />
            </summary>
            <p className="mb-5 mt-0 leading-relaxed text-muted">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
