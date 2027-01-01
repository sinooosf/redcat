import { Plus } from '@phosphor-icons/react';
import t, { isMissing } from '../content.js';

export default function Faq() {
  return (
    <section className="wrap grid gap-8 py-20 md:py-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <h2 className="display h2 m-0 text-wine">{t.faq.title}</h2>
      <div className="grid gap-3">
        {t.faq.items.filter((x) => !isMissing(x.a)).map((x) => (
          <details key={x.q} className="group rounded-[24px] bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[24px] p-5 text-[1.08rem] font-bold text-wine [&::-webkit-details-marker]:hidden">
              {x.q}<Plus size={22} weight="bold" aria-hidden="true" className="shrink-0 text-red-deep transition-transform group-open:rotate-45" />
            </summary>
            <p className="m-0 px-5 pb-5 leading-relaxed text-muted">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
