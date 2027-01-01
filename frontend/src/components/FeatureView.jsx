import { BellRinging, CalendarBlank, Check, Globe, Minus, Plus, WifiMedium } from '@phosphor-icons/react';

/* Small drawn screens, used until a real screenshot is set in content.js. They hold no statistics. */

const Row = ({ children, className = '' }) => <div className={`flex items-center justify-between gap-2 rounded-xl bg-canvas px-3 py-2 ${className}`}>{children}</div>;
const Title = ({ children }) => <div className="font-extrabold text-wine">{children}</div>;
const Pill = ({ children, className = 'bg-red-deep text-white' }) => <div className={`rounded-full px-4 py-2 text-center font-bold ${className}`}>{children}</div>;

const views = {
  tracking: () => (
    <>
      <Title>Your order, Table 4</Title>
      <div className="grid grid-cols-3 gap-1.5 text-center text-[0.72rem] font-bold leading-tight">
        {['Received', 'Preparing', 'Almost ready'].map((s, i) => (
          <div key={s}><div className={`mb-1 h-2 rounded-full ${i < 2 ? 'bg-red-brand' : 'bg-blush'}`} />{s}</div>
        ))}
      </div>
      {['Smash burger', 'Iced coffee'].map((n) => (
        <Row key={n}><span className="font-semibold">{n}</span><span className="flex items-center gap-2 font-bold text-red-deep"><Minus weight="bold" />1<Plus weight="bold" /></span></Row>
      ))}
      <div className="text-center text-xs text-muted">You can still edit your order</div>
    </>
  ),
  chatbot: () => (
    <>
      <div className="flex items-center justify-between"><Title>Demo Bistro</Title><span className="flex items-center gap-1 text-xs font-bold text-red-deep"><Globe weight="bold" size={16} />3 languages</span></div>
      <div className="max-w-[80%] self-end rounded-2xl rounded-ee-md bg-red-deep px-3 py-2 text-white">Do you deliver?</div>
      <div className="max-w-[85%] self-start rounded-2xl rounded-es-md bg-canvas px-3 py-2">Yes. Open the delivery link and send your order from there.</div>
      <div className="max-w-[80%] self-end rounded-2xl rounded-ee-md bg-red-deep px-3 py-2 text-white">Thank you!</div>
    </>
  ),
  'waiter-call': () => (
    <>
      <Title>Table 4</Title>
      <div className="grid place-items-center gap-2 rounded-2xl bg-canvas py-5 text-red-deep"><BellRinging size={44} weight="fill" /><span className="font-bold text-wine">Need some help?</span></div>
      <Pill>Call waiter</Pill>
    </>
  ),
  notes: () => (
    <>
      <Title>Smash burger</Title>
      <div className="rounded-2xl bg-canvas p-3"><div className="text-xs font-bold text-muted">Your note</div><div className="mt-1 min-h-12 font-semibold">No onions, sauce on the side please</div></div>
      <Pill>Add to order</Pill>
    </>
  ),
  tables: () => (
    <>
      <Title>Tables</Title>
      <div className="grid grid-cols-3 gap-1.5 text-center text-[0.72rem] font-semibold leading-tight">
        {['Open', 'Open', 'Cleaning', 'Open', 'Out of service', 'Open'].map((s, i) => (
          <div key={i} className={`grid min-h-[62px] content-center rounded-xl px-1 ${s === 'Open' ? 'bg-canvas' : s === 'Cleaning' ? 'bg-red-deep text-white' : 'bg-wine text-canvas'}`}><b className="text-base">{i + 1}</b>{s}</div>
        ))}
      </div>
    </>
  ),
  reports: () => (
    <>
      <div className="flex items-center justify-between"><Title>Best sellers</Title><span className="flex items-center gap-1 rounded-full bg-canvas px-2.5 py-1 text-xs font-bold text-red-deep"><CalendarBlank weight="bold" size={15} />Choose dates</span></div>
      {[['Smash burger', '100%'], ['Margherita', '72%'], ['Chicken bowl', '48%'], ['Iced coffee', '30%']].map(([n, w]) => (
        <div key={n}><div className="mb-1 text-[0.82rem] font-semibold">{n}</div><div className="h-2.5 rounded-full bg-blush"><div className="h-full rounded-full bg-red-brand" style={{ width: w }} /></div></div>
      ))}
    </>
  ),
  'waiter-order': () => (
    <>
      <Title>New order, Table 7</Title>
      {['Margherita', 'Iced coffee'].map((n) => <Row key={n}><span className="font-semibold">{n}</span><Check weight="bold" className="text-red-deep" /></Row>)}
      <Pill>Send to the kitchen</Pill>
    </>
  ),
  'weak-internet': () => (
    <>
      <div className="flex items-center gap-2 rounded-xl bg-wine px-3 py-2.5 font-bold text-canvas"><WifiMedium size={22} weight="bold" />Weak connection</div>
      {[['Table 4', 'Smash burger'], ['Table 2', 'Chicken bowl']].map(([a, b]) => <Row key={a}><b className="text-wine">{a}</b><span>{b}</span></Row>)}
    </>
  ),
};

export default function FeatureView({ id }) {
  const View = views[id];
  return View ? <div className="flex w-full max-w-[290px] flex-col md:[zoom:1.2] gap-2.5 rounded-[24px] bg-white p-4 text-[0.88rem] text-ink shadow-[0_16px_36px_rgba(61,17,24,.16)]" aria-hidden="true"><View /></div> : null;
}
