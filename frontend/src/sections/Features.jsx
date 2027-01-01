import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { BellRinging, ChartBar, ChatCircleDots, HandPointing, NotePencil, PicnicTable, Timer, WifiHigh } from '@phosphor-icons/react';
import t from '../content.js';
import FeatureView from '../components/FeatureView.jsx';

const ICONS = {
  tracking: Timer, chatbot: ChatCircleDots, 'waiter-call': BellRinging, notes: NotePencil,
  tables: PicnicTable, reports: ChartBar, 'waiter-order': HandPointing, 'weak-internet': WifiHigh,
};

/** The cards start inside the phone and jump out by themselves, once, when the phone is on screen. */
function useCardsOut(stage, phone) {
  const [out, setOut] = useState(false);

  // where each card has to start from: the middle of the phone
  useLayoutEffect(() => {
    const measure = () => {
      const middle = (el) => {
        let x = el.offsetWidth / 2; let y = el.offsetHeight / 2;
        for (let n = el; n && n !== stage.current; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
        return [x, y];
      };
      const [px, py] = middle(phone.current);
      stage.current.querySelectorAll('.app-card').forEach((c) => {
        const [x, y] = middle(c);
        c.style.setProperty('--from-x', `${px - x}px`);
        c.style.setProperty('--from-y', `${py - y}px`);
      });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [stage, phone]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOut(true); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(phone.current);
    return () => io.disconnect();
  }, [phone]);
  return out;
}

export default function Features() {
  const f = t.features;
  const stage = useRef(null);
  const phone = useRef(null);
  const out = useCardsOut(stage, phone);
  const [selected, setSelected] = useState(f.items[0].id);
  const current = f.items.find((x) => x.id === selected);
  const half = Math.ceil(f.items.length / 2);

  const select = (id) => {
    setSelected(id);
    // on small screens the phone is above the cards: bring it back if it is out of view
    if (phone.current.getBoundingClientRect().top < 0) phone.current.scrollIntoView({ block: 'start' });
  };

  const card = (item, i) => {
    const Icon = ICONS[item.id];
    const on = item.id === selected;
    return (
      <li key={item.id} className="app-card flex" style={{ '--wait': `${i * 0.09}s` }}>
        <button type="button" aria-pressed={on} onClick={() => select(item.id)}
          className={`flex w-full flex-col items-start gap-2.5 rounded-[24px] p-4 text-start transition-colors lg:flex-row lg:gap-4 lg:p-5 ${on ? 'bg-burgundy text-canvas' : 'bg-white text-ink shadow-[0_8px_24px_rgba(94,14,25,.09)] hover:bg-blush'}`}>
          <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${on ? 'bg-red-deep text-white' : 'bg-blush text-red-deep'}`}><Icon size={25} weight="bold" aria-hidden="true" /></span>
          <span>
            <span className={`display block text-[1rem] leading-[1.15] tracking-[-0.02em] lg:text-[1.12rem] ${on ? '' : 'text-wine'}`}>{item.title}</span>
            <span className="mt-1.5 hidden text-[0.95rem] leading-snug lg:block">{item.text}</span>
          </span>
        </button>
      </li>
    );
  };
  const column = 'relative m-0 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-1 lg:gap-4';

  return (
    <section id="features" className="wrap pb-20 md:pb-28">
      <div className="lg:text-center">
        <h2 className="display h2 m-0 text-wine">{f.title}</h2>
        <p className="mb-0 mt-4 text-[1.1rem] text-muted">{f.text}</p>
      </div>
      <div ref={stage} className={`relative mt-9 grid items-center gap-3 lg:mt-12 lg:grid-cols-[1fr_320px_1fr] lg:gap-10 ${out ? 'cards-out' : 'cards-in'}`}>
        <div ref={phone} className="relative z-[1] mx-auto mb-5 scroll-mt-[88px] w-[290px] rounded-[44px] bg-ink p-2.5 shadow-[0_26px_60px_rgba(94,14,25,.3)] lg:order-2 lg:mb-0 lg:w-[320px]">
          <div className="flex h-[430px] flex-col overflow-hidden rounded-[35px] bg-red-deep lg:h-[480px]">
            <div aria-hidden="true" className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-wine/50" />
            <div aria-live="polite" className="flex grow flex-col items-center justify-center gap-4 p-3.5 text-white">
              {current.image
                ? <img src={current.image} alt={current.title} className="max-h-[300px] max-w-full rounded-2xl object-contain lg:max-h-[420px]" />
                : <FeatureView key={current.id} id={current.id} />}
              <p className="m-0 max-w-[17em] text-center text-[0.95rem] font-semibold leading-snug lg:hidden">{current.text}</p>
              {!current.image && <span className="text-xs font-semibold">{f.example}</span>}
            </div>
          </div>
        </div>
        <ul className={`${column} z-[2] lg:order-1`}>{f.items.slice(0, half).map((x, i) => card(x, i * 2))}</ul>
        <ul className={`${column} z-[2] lg:order-3`}>{f.items.slice(half).map((x, i) => card(x, i * 2 + 1))}</ul>
      </div>
    </section>
  );
}
