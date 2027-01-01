import t from '../content.js';
import { Button } from '../components/ui.jsx';

export default function How() {
  const h = t.how;
  return (
    <section id="how" className="wrap pb-20 pt-5 md:pb-28 md:pt-8">
      <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="display h2 m-0 text-wine">{h.title}</h2>
          <p className="mb-7 mt-4 max-w-[28em] text-[1.1rem] leading-relaxed text-muted">{h.text}</p>
          <Button href="#demo" kind="small">{t.nav.cta}</Button>
        </div>
        <ol className="m-0 grid list-none gap-x-8 gap-y-8 p-0 sm:grid-cols-2 sm:gap-y-12">
          {h.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[52px_1fr] gap-4 sm:block">
              <span aria-hidden="true" className="display grid size-[52px] place-items-center rounded-full bg-red-brand text-[1.4rem] text-white">{i + 1}</span>
              <div>
                <h3 className="display h3 mb-1.5 mt-0 text-wine sm:mt-4">{s.title}</h3>
                <p className="m-0 leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
