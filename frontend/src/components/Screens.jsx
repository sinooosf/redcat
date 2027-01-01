import { ChartLineUp, ClipboardText, CurrencyDollar, ForkKnife, GearSix, Moped, PicnicTable, Receipt, SquaresFour } from '@phosphor-icons/react';
import t from '../content.js';
import { Mark } from './ui.jsx';
import burger from '../assets/burger-thumb.webp';
import sushi from '../assets/sushi.webp';
import pizza from '../assets/pizza.webp';

const MENU_ICONS = [SquaresFour, ClipboardText, ForkKnife, PicnicTable, ChartLineUp, GearSix];
const DISHES = { burger, sushi, pizza };

/** A device frame with the Redcat sidebar. All sizes inside are in em (see .screen in the CSS). */
function Device({ active, label, className = '', children }) {
  return (
    <div role="img" aria-label={label} className={`screen ${className}`}>
      <div className="screen-body rounded-[1.5em] bg-ink p-[0.75em] shadow-device">
        <div aria-hidden="true" className="flex overflow-hidden rounded-[0.9em] bg-warm text-ink">
          <div className="flex shrink-0 flex-col bg-[#2b0a12] px-[0.8em] py-[1.5em] text-cream">
            <Mark className="mx-auto mt-[0.5em] w-[2.7em]" />
            <span className="side-label mb-[1em] mt-[0.3em] text-center text-[1em] font-bold">Redcat</span>
            <div className="mt-[0.8em] grid gap-[0.35em]">
              {t.sidebar.map((name, i) => {
                const Icon = MENU_ICONS[i];
                return <span key={name} className={`flex items-center gap-[0.6em] rounded-[0.55em] px-[0.75em] py-[0.55em] text-[0.86em] font-semibold ${i === active ? 'bg-red-brand text-white' : 'text-cream/80'}`}><Icon size="1.25em" weight="bold" /><span className="side-label pe-[0.6em]">{name}</span></span>;
              })}
            </div>
          </div>
          <div className="min-w-0 grow p-[1.5em]">{children}</div>
        </div>
      </div>
    </div>
  );
}

const Panel = ({ className = '', children }) => <div className={`rounded-[0.8em] border border-line bg-white ${className}`}>{children}</div>;
const STATUS = { Preparing: 'bg-blush text-burgundy', 'On the way': 'bg-[#fff0d6] text-[#7a4300]', Served: 'bg-[#dcf3e4] text-[#17603a]' };
const pill = (i) => Object.values(STATUS)[i];

export function KitchenScreen({ className }) {
  const k = t.kitchen;
  const icons = [Receipt, PicnicTable, Moped, CurrencyDollar];
  return (
    <Device active={0} label={k.label} className={className}>
      <div className="mb-[1.1em] flex items-center justify-between">
        <span className="text-[1.5em] font-extrabold tracking-tight">{k.title}</span>
        <Panel className="flex items-center gap-[0.5em] px-[0.9em] py-[0.45em] text-[0.85em] font-semibold"><i className="live-dot size-[0.65em] rounded-full bg-[#2e9e5b]" />{k.live}</Panel>
      </div>
      <div className="grid grid-cols-4 gap-[0.7em]">
        {k.stats.map((s, i) => {
          const Icon = icons[i];
          return (
            <Panel key={s.label} className="p-[0.8em]">
              <span className="grid size-[1.9em] place-items-center rounded-[0.5em] bg-blush text-red-brand"><Icon size="1.2em" weight="bold" /></span>
              <span className="mt-[0.35em] block text-[1.5em] font-extrabold leading-tight tracking-tight">{s.value}</span>
              <span className="block whitespace-nowrap text-[0.78em] text-muted">{s.label}</span>
            </Panel>
          );
        })}
      </div>
      <div className="mb-[0.6em] mt-[1.2em] text-[1.05em] font-bold">{k.recent}</div>
      <Panel>
        {k.orders.map((o, i) => (
          <div key={o.id} className={`flex items-center gap-[1.1em] px-[1em] py-[0.72em] text-[0.9em] ${i ? 'border-t border-line' : ''}`}>
            <b>{o.id}</b><span className="font-semibold">{o.place}</span><span className="text-muted">{o.time}</span>
            <span className={`ms-auto whitespace-nowrap rounded-full px-[0.9em] py-[0.25em] text-[0.88em] font-bold ${pill(i)}`}>{o.status}</span>
          </div>
        ))}
      </Panel>
    </Device>
  );
}

const POINTS = [[0, 86], [50, 78], [100, 58], [150, 60], [200, 36], [250, 47], [300, 12]];
const LINE = `M${POINTS.map((p) => p.join(' ')).join('L')}`;

export function AnalyticsScreen({ className }) {
  const a = t.analytics;
  const icons = [CurrencyDollar, Receipt, ChartLineUp];
  return (
    <Device active={4} label={a.label} className={className}>
      <div className="mb-[1.1em] flex items-center justify-between">
        <span className="text-[1.5em] font-extrabold tracking-tight">{a.title}</span>
        <Panel className="px-[0.9em] py-[0.45em] text-[0.85em] font-semibold">{a.period}</Panel>
      </div>
      <div className="grid grid-cols-3 gap-[0.7em]">
        {a.stats.map((s, i) => {
          const Icon = icons[i];
          return (
            <Panel key={s.label} className="flex items-center gap-[0.7em] p-[0.8em]">
              <span className="side-label shrink-0 rounded-[0.55em] bg-blush p-[0.42em] text-red-brand"><Icon size="1.25em" weight="bold" className="block" /></span>
              <span className="min-w-0"><span className="block text-[1.3em] font-extrabold leading-tight tracking-tight">{s.value}</span><span className="block whitespace-nowrap text-[0.76em] text-muted">{s.label}</span></span>
            </Panel>
          );
        })}
      </div>
      <div className="mt-[0.7em] grid grid-cols-[1.75fr_1fr] gap-[0.7em]">
        <Panel className="flex flex-col p-[0.9em]">
          <span className="text-[0.95em] font-bold">{a.chart}</span>
          <svg viewBox="-4 0 308 100" className="mt-[0.6em] w-full grow overflow-visible">
            {[10, 40, 70, 100].map((y) => <path key={y} d={`M0 ${y}H300`} stroke="#f0d9d0" strokeWidth="1" />)}
            <path className="chart-fill" d={`${LINE}L300 100L0 100Z`} fill="#c8102e" fillOpacity=".09" />
            <path className="chart-line" pathLength="1" d={LINE} fill="none" stroke="#c8102e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <g className="chart-fill">{POINTS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#c8102e" strokeWidth="2.5" />)}</g>
          </svg>
          <span className="mt-[0.5em] flex justify-between text-[0.72em] text-muted">{a.days.map((d) => <span key={d}>{d}</span>)}</span>
        </Panel>
        <Panel className="p-[0.9em]">
          <span className="text-[0.95em] font-bold">{a.top}</span>
          <div className="mt-[0.5em] grid gap-[0.55em]">
            {a.dishes.map((d) => (
              <span key={d.id} className="flex items-center gap-[0.6em] text-[0.88em] font-semibold"><img src={DISHES[d.id]} alt="" width="144" height="144" loading="lazy" className="size-[2.9em] rounded-[0.55em] object-cover" />{d.name}<span className="ms-auto text-muted">{d.share}</span></span>
            ))}
          </div>
        </Panel>
      </div>
    </Device>
  );
}
