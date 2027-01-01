import { ChartLineUp, ClipboardText, CurrencyDollar, ForkKnife, GearSix, Moped, PicnicTable, Receipt, SquaresFour } from '@phosphor-icons/react';
import t from '../content.js';
import logo from '../assets/logo-256.webp';

const MENU_ICONS = [SquaresFour, ClipboardText, ForkKnife, PicnicTable, ChartLineUp, GearSix];

/** A device frame with the Redcat sidebar. All sizes inside are in em (see .screen in the CSS). */
function Device({ active, label, className = '', children }) {
  return (
    <div role="img" aria-label={label} className={`screen ${className}`}>
      <div className="screen-body rounded-[1.5em] bg-ink p-[0.75em] shadow-[0_24px_50px_rgba(61,17,24,.35)]">
        <div aria-hidden="true" className="flex overflow-hidden rounded-[0.9em] bg-warm text-ink">
          <div className="flex shrink-0 flex-col bg-wine px-[0.8em] py-[1.5em] text-canvas">
            <img src={logo} alt="" className="mx-auto w-[2.7em]" />
            <span className="side-label mb-[1em] mt-[0.3em] text-center text-[1em] font-bold">Redcat</span>
            <div className="mt-[0.8em] grid gap-[0.35em]">
              {t.sidebar.map((name, i) => {
                const Icon = MENU_ICONS[i];
                return <span key={name} className={`flex items-center gap-[0.6em] rounded-[0.55em] px-[0.75em] py-[0.55em] text-[0.86em] font-semibold ${i === active ? 'bg-red-deep text-white' : 'text-canvas/80'}`}><Icon size="1.25em" weight="bold" /><span className="side-label pe-[0.6em]">{name}</span></span>;
              })}
            </div>
          </div>
          <div className="min-w-0 grow p-[1.5em]">{children}</div>
        </div>
      </div>
    </div>
  );
}

const Panel = ({ className = '', children }) => <div className={`rounded-[0.8em] border border-blush bg-white ${className}`}>{children}</div>;
const STATUS = { Preparing: 'bg-blush text-burgundy', 'On the way': 'bg-wine text-canvas', Served: 'bg-canvas text-muted' };
const pill = (i) => Object.values(STATUS)[i];

export default function KitchenDashboard({ className }) {
  const k = t.kitchen;
  const icons = [Receipt, PicnicTable, Moped, CurrencyDollar];
  return (
    <Device active={0} label={k.label} className={className}>
      <div className="mb-[1.1em] flex items-center justify-between">
        <span className="text-[1.5em] font-extrabold tracking-tight">{k.title}</span>
        <Panel className="flex items-center gap-[0.5em] px-[0.9em] py-[0.45em] text-[0.85em] font-semibold"><i className="size-[0.65em] rounded-full bg-red-brand" />{k.live}</Panel>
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
          <div key={o.id} className={`flex items-center gap-[1.1em] px-[1em] py-[0.72em] text-[0.9em] ${i ? 'border-t border-blush' : ''}`}>
            <b>{o.id}</b><span className="font-semibold">{o.place}</span><span className="text-muted">{o.time}</span>
            <span className={`ms-auto whitespace-nowrap rounded-full px-[0.9em] py-[0.25em] text-[0.88em] font-bold ${pill(i)}`}>{o.status}</span>
          </div>
        ))}
      </Panel>
    </Device>
  );
}
