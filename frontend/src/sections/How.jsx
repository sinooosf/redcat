import { ArrowRight, ChatText, PicnicTable } from '@phosphor-icons/react';
import t from '../content.js';
import { Reveal } from '../components/ui.jsx';
import Phone from '../components/Phone.jsx';
import QrCode from '../components/QrCode.jsx';
import hat from '../assets/hat.webp';
import cloche from '../assets/cloche.webp';

const corner = 'absolute size-5 border-red-brand';
const visuals = {
  scan: () => (
    <div className="relative grid size-full place-items-center">
      <div className="relative w-[62%] p-[7%]">
        <QrCode className="w-full rounded-lg bg-white p-[7%] text-ink" />
        <i className={`${corner} start-0 top-0 rounded-tl-lg border-s-3 border-t-3`} /><i className={`${corner} end-0 top-0 rounded-tr-lg border-e-3 border-t-3`} />
        <i className={`${corner} bottom-0 start-0 rounded-bl-lg border-b-3 border-s-3`} /><i className={`${corner} bottom-0 end-0 rounded-br-lg border-b-3 border-e-3`} />
      </div>
    </div>
  ),
  order: () => <Phone action={t.how.addToCart} compact className="mx-auto mt-[9%] w-[66%] sm:w-[54%]" />,
  prepare: () => <img src={hat} alt="" width="400" height="400" loading="lazy" className="size-full object-cover" />,
  serve: () => <img src={cloche} alt="" width="400" height="400" loading="lazy" className="size-full object-cover" />,
};

function Steps() {
  const { steps } = t.how;
  return (
    <ol className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:gap-3 lg:mt-12 lg:gap-6">
      {steps.map((s, i) => {
        const Visual = visuals[s.id];
        return [
          i > 0 && <li key={`${s.id}-arrow`} aria-hidden="true" className="hidden text-red-brand sm:mt-[6vw] sm:block lg:mt-20"><ArrowRight className="size-5 lg:size-8" weight="bold" /></li>,
          <Reveal as="li" key={s.id} wait={i * 0.1} className="group relative grid grid-cols-[128px_1fr] items-center gap-5 sm:block sm:text-center">
            {i < steps.length - 1 && <ArrowRight aria-hidden="true" size={20} weight="bold" className="absolute -bottom-5 start-[54px] z-10 rotate-90 text-red-brand sm:hidden" />}
            <div className="h-[128px] overflow-hidden rounded-[24px] bg-blush sm:mx-auto sm:aspect-square sm:h-auto sm:w-full sm:max-w-[210px]"><div className="zoom size-full group-hover:scale-[1.03]"><Visual /></div></div>
            <div>
              <h3 className="m-0 flex items-center gap-2.5 text-[1.25rem] font-bold tracking-tight sm:mt-5 sm:justify-center"><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-red-brand text-[0.9rem] text-white">{i + 1}</span>{s.title}</h3>
              <p className="mx-auto mb-0 mt-2 max-w-[13em] leading-snug text-muted max-sm:ms-0">{s.text}</p>
            </div>
          </Reveal>,
        ];
      })}
    </ol>
  );
}

function FeatureCards() {
  const { notes, tables } = t.features;
  const card = 'lift grid overflow-hidden rounded-[24px] border border-line bg-warm shadow-card sm:grid-cols-[1fr_230px] lg:grid-cols-[1fr_250px]';
  const text = (Icon, c) => (
    <div className="p-6 lg:p-7">
      <Icon size={38} weight="bold" className="text-red-brand" aria-hidden="true" />
      <h3 className="mb-2 mt-4 text-[1.3rem] font-bold leading-tight tracking-tight">{c.title}</h3>
      <p className="m-0 leading-relaxed text-muted">{c.text}</p>
    </div>
  );
  return (
    <div id="features" className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-2">
      <Reveal>
        <article className={`${card} h-full`}>
          {text(ChatText, notes)}
          <div aria-hidden="true" className="flex items-end justify-center bg-blush/60 px-6 pt-5">
            <div className="zoom w-full max-w-[220px] origin-bottom rounded-t-[24px] border-[5px] border-b-0 border-ink bg-warm p-3.5 pb-5">
              <span className="text-[0.85rem] font-bold">{notes.field}</span>
              <div className="my-2.5 min-h-16 rounded-xl border border-line bg-white p-2.5 text-[0.82rem]">{notes.example}</div>
              <div className="rounded-full bg-red-brand py-2 text-center text-[0.82rem] font-semibold text-white">{notes.button}</div>
            </div>
          </div>
        </article>
      </Reveal>
      <Reveal wait={0.1}>
        <article className={`${card} h-full`}>
          {text(PicnicTable, tables)}
          <div className="grid items-center bg-blush/60 p-5">
            <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
              {tables.items.map((x) => (
                <li key={x.name} className="rounded-xl border border-line bg-white p-3 text-[0.85rem] leading-snug"><b className="block">{x.name}</b><span className="flex items-center gap-1.5 text-muted"><i aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ background: x.color }} />{x.status}</span></li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </div>
  );
}

export default function How() {
  const h = t.how;
  return (
    <section className="wrap py-16 lg:py-20">
      <div id="how">
        <div className="text-center">
          <h2 className="h2">{h.title} <span className="text-red-brand">{h.titleRed}</span></h2>
          <p className="mb-0 mt-3 text-[1.1rem] text-muted lg:text-[1.2rem]">{h.text}</p>
        </div>
        <Steps />
      </div>
      <FeatureCards />
    </section>
  );
}
