import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, BellRinging } from '@phosphor-icons/react';
import t from '../content.js';
import { prefersReducedMotion } from '../hooks/useMediaQuery.js';
import QrCode from './QrCode.jsx';
import cat from '../assets/cat-peek.webp';
import burger from '../assets/burger-thumb.webp';
import pizza from '../assets/pizza.webp';
import sushi from '../assets/sushi.webp';

const d = t.miniDemo;
const PHOTOS = { burger, pizza, sushi };
const MAX_TICKETS = 3;

/** The ticket that flies from the phone to the kitchen screen. */
function Flight({ flight, onLand }) {
  const ref = useRef(null);
  useEffect(() => {
    const { from, to } = flight;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const anim = ref.current.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.7)' },
        { transform: `translate(-50%,-50%) translate(${dx * 0.5}px, ${dy * 0.5 - 50}px) scale(1.08) rotate(-6deg)`, offset: 0.5 },
        { transform: `translate(-50%,-50%) translate(${dx}px, ${dy}px) scale(1)` },
      ],
      { duration: 650, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' },
    );
    anim.onfinish = () => onLand(flight);
    return () => { anim.onfinish = null; anim.cancel(); };
  }, [flight, onLand]);
  return createPortal(
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed z-[60] rounded-xl bg-red-deep px-3 py-2 text-sm font-bold text-white shadow-lg" style={{ left: flight.from.x, top: flight.from.y }}>
      {d.table}<br />{flight.dish.name}
    </div>,
    document.body,
  );
}

const center = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

export default function MiniDemo() {
  const [tickets, setTickets] = useState([]);
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState('');
  const nextId = useRef(1);
  const slot = useRef(null);

  const land = useRef(({ id, dish }) => {
    setFlights((f) => f.filter((x) => x.id !== id));
    setTickets((list) => [{ id, dish, step: 0 }, ...list].slice(0, MAX_TICKETS));
    setMessage(d.steps[0].customer);
  }).current;

  const order = (dish, e) => {
    const id = nextId.current++;
    const canFly = typeof e.currentTarget.animate === 'function' && !prefersReducedMotion();
    if (!canFly) { land({ id, dish }); return; }
    setFlights((f) => [...f, { id, dish, from: center(e.currentTarget), to: center(slot.current) }]);
  };

  const advance = (ticket) => {
    const step = ticket.step + 1;
    if (step >= d.steps.length) {
      const rest = tickets.filter((x) => x.id !== ticket.id);
      setTickets(rest);
      setMessage(rest.length ? d.steps[rest[0].step].customer : '');
      return;
    }
    setTickets((list) => list.map((x) => (x.id === ticket.id ? { ...x, step } : x)));
    setMessage(d.steps[step].customer);
  };

  return (
    <div role="group" aria-label={d.label} className="relative mx-auto mt-[138px] h-[562px] w-full max-w-[560px] sm:mt-[168px] sm:h-[540px]">
      {/* the cat holds the top edge of the kitchen screen */}
      <img src={cat} alt="The Redcat mascot, a smiling red cat with a chef hat" width="620" height="737" fetchPriority="high" className="absolute -top-[141px] end-[12%] z-10 w-[126px] sm:-top-[175px] sm:w-[156px]" />
      {/* kitchen screen */}
      <div className="absolute inset-x-0 top-0 rounded-[26px] bg-wine p-2.5 shadow-[0_24px_50px_rgba(94,14,25,.28)] sm:start-10">
        <div className="h-[236px] overflow-hidden rounded-[18px] bg-warm p-3 sm:h-[280px]">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[0.95rem] font-extrabold text-wine">{d.kitchen}</span>
            <span className="size-2.5 rounded-full bg-red-brand" aria-hidden="true" />
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3" aria-label={d.kitchen}>
            {tickets.length === 0 && (
              <li ref={slot} className="grid h-[148px] place-items-center rounded-2xl border-2 border-dashed border-red-deep/40 p-3 text-center text-sm font-semibold text-red-deep">{d.waiting}</li>
            )}
            {tickets.map((k, i) => (
              <li key={k.id} ref={i === 0 ? slot : undefined} className={`ticket-in flex h-[148px] flex-col rounded-2xl bg-blush p-3 ${i > 0 ? 'max-sm:hidden' : ''}`}>
                <span className="display h3 text-wine">{d.table}</span>
                <span className="mt-0.5 text-sm font-semibold">{k.dish.name}</span>
                <span className="text-sm text-muted">{d.steps[k.step].status}</span>
                <button type="button" onClick={() => advance(k)} className="mt-auto min-h-10 rounded-full bg-red-deep px-2 text-[0.82rem] font-bold text-white hover:bg-wine">{d.steps[k.step].action}</button>
              </li>
            ))}
            {tickets.length < MAX_TICKETS && (
              <li className="flex h-[148px] flex-col rounded-2xl bg-white p-3">
                <span className="display h3 text-wine">{d.delivery.place}</span>
                <span className="mt-0.5 text-sm font-semibold">{d.delivery.item}</span>
                <span className="text-sm text-muted">{d.delivery.phone}</span>
                <MapPin size={22} weight="fill" className="mt-auto text-red-deep" aria-hidden="true" />
              </li>
            )}
            {tickets.length < MAX_TICKETS - 1 && (
              <li className="flex h-[148px] flex-col rounded-2xl bg-white p-3 max-sm:hidden">
                <span className="display h3 text-wine">{d.other.place}</span>
                <span className="mt-0.5 text-sm font-semibold">{d.other.item}</span>
                <span className="text-sm text-muted">{d.steps[1].status}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* customer phone */}
      <div className="absolute bottom-0 start-0 w-[214px] rounded-[32px] bg-ink p-2 shadow-[0_24px_50px_rgba(94,14,25,.35)] sm:w-[232px]">
        <div className="rounded-[25px] bg-white p-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[0.95rem] font-extrabold text-wine">{d.restaurant}</span>
            <span className="text-xs font-bold text-red-deep">{d.table}</span>
          </div>
          <p aria-live="polite" className={`mb-2 mt-1.5 flex min-h-10 items-center rounded-xl px-2.5 text-[0.78rem] font-semibold leading-tight ${message ? 'bg-burgundy text-canvas' : 'bg-blush text-wine'}`}>{message || d.hint}</p>
          <ul className="m-0 grid list-none grid-cols-[minmax(0,1fr)] gap-1.5 p-0">
            {d.dishes.map((dish) => {
              return (
                <li key={dish.id}>
                  <button type="button" onClick={(e) => order(dish, e)} aria-label={`${d.add} ${dish.name}`}
                    className="flex min-h-[46px] w-full items-center gap-2 rounded-2xl bg-canvas p-1.5 text-start text-[0.85rem] font-bold text-ink hover:bg-blush active:scale-[.98]">
                    <img src={PHOTOS[dish.id]} alt="" width="144" height="144" className="size-11 shrink-0 sm:size-[52px] rounded-xl object-cover" />
                    <span className="min-w-0 grow">{dish.name}</span>
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-red-deep text-lg leading-none text-white">+</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* floating pieces */}
      <div aria-hidden="true" className="drift absolute bottom-3 end-0 w-[112px] rotate-3 rounded-2xl bg-white p-3 text-center text-wine shadow-[0_14px_30px_rgba(94,14,25,.18)] sm:bottom-2 sm:end-10 sm:w-[132px]" style={{ '--dur': '5.5s' }}>
        <span className="display h3 block">{d.table}</span>
        <QrCode className="mx-auto my-1.5 w-full" />
        <span className="text-xs font-bold">{d.qr}</span>
      </div>
      <div aria-hidden="true" className="drift absolute bottom-[206px] end-0 hidden items-center gap-3 rounded-2xl bg-red-deep p-3 pe-4 text-white shadow-[0_14px_30px_rgba(94,14,25,.25)] min-[390px]:flex max-sm:max-w-[150px] sm:bottom-[216px] sm:-end-4" style={{ '--dur': '4.5s', '--dly': '-2s' }}>
        <BellRinging size={24} weight="fill" className="shrink-0 max-sm:hidden" />
        <span className="text-[0.85rem] leading-snug"><b className="block">{d.notification.title}</b><span className="max-sm:hidden">{d.notification.text}</span></span>
      </div>

      {flights.map((f) => <Flight key={f.id} flight={f} onLand={land} />)}
    </div>
  );
}
