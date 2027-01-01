import t, { isMissing, reviews } from '../content.js';
import { whatsappLink } from '../lib/whatsapp.js';
import { Button } from '../components/ui.jsx';

export function Founding() {
  const f = t.founding;
  return (
    <section className="wrap">
      <div className="grid gap-6 rounded-[32px] bg-blush p-6 md:rounded-[44px] md:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        <div>
          <h2 className="display h2 m-0 text-wine">{f.title}</h2>
          <p className="mb-0 mt-4 max-w-[34em] text-[1.1rem] leading-relaxed">{isMissing(f.discount) ? f.withoutDiscount : f.withDiscount(f.discount)}</p>
        </div>
        <Button kind="small" href={whatsappLink(f.message)} target="_blank" rel="noreferrer">{f.button}</Button>
      </div>
    </section>
  );
}

/** Renders nothing until real reviews are added in content.js. */
export function Reviews({ items = reviews }) {
  if (!items.length) return null;
  return (
    <section aria-label={t.reviews.title} className="wrap pt-20 md:pt-28">
      <h2 className="display h2 m-0 text-wine">{t.reviews.title}</h2>
      <ul className="mb-0 mt-9 grid list-none gap-5 p-0 md:grid-cols-2">
        {items.map((r) => (
          <li key={r.name + r.quote} className="rounded-[32px] bg-white p-7">
            <blockquote className="m-0 text-[1.15rem] leading-relaxed">{r.quote}</blockquote>
            <p className="mb-0 mt-5"><b className="block text-wine">{r.name}</b>{r.restaurant}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
