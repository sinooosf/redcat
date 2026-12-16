import { Phone, ChatCircleDots, ForkKnife, Bell } from '@phosphor-icons/react';
import { useLayout, px, Abs, RevealAbs } from '../components/Layout.jsx';
import Chip from '../components/Chip.jsx';
import tableImg from '../assets/table-qr.webp';
import homeImg from '../assets/home-ordering.webp';
import dashImg from '../assets/dashboard.webp';

function Copy({ r, delay = 0, children }) {
  return <RevealAbs r={r} delay={delay} style={{ zIndex: 5 }}>{children}</RevealAbs>;
}

function Title({ lines, r }) {
  return (
    <Copy r={{ x: r.x, y: r.y, fs: r.fs }} delay={0.06}>
      <h2 className="m-0 whitespace-nowrap font-extrabold text-wine" style={{ lineHeight: 1.04, letterSpacing: '-0.01em' }}>
        {lines.map((l, i) => <span key={i} className="block">{l}</span>)}
      </h2>
    </Copy>
  );
}

function Desc({ lines, r }) {
  return (
    <Copy r={{ x: r.x, y: r.y, fs: r.fs }} delay={0.12}>
      <p className="m-0 whitespace-nowrap font-medium" style={{ lineHeight: 1.3, color: r.dark ? '#2e1a1e' : 'var(--redcat-muted)' }}>
        {lines.map((l, i) => <span key={i} className="block">{l}</span>)}
      </p>
    </Copy>
  );
}

function Photo({ r, src, alt, w, h, pos = 'center', fit = 'cover', bg }) {
  return (
    <RevealAbs
      r={{ x: r.x, y: r.y, w: r.w, h: r.h }} delay={0.1}
      style={{ zIndex: 4, borderRadius: px(r.r), overflow: 'hidden', boxShadow: '0 14px 34px rgba(242,13,46,.16)', background: bg }}
    >
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async"
        style={{ width: '100%', height: '100%', objectFit: fit, objectPosition: pos, display: 'block' }} />
    </RevealAbs>
  );
}

export function TableOrdering() {
  const { table: t } = useLayout();
  return (
    <section aria-label="Table ordering">
      <Abs r={{ x: 0, y: t.chip.y - 14, w: 1, h: 1 }} id="table-ordering" aria-hidden="true" />
      <Chip r={t.chip} n="01">Table Ordering</Chip>
      <Title r={t.title} lines={['Scan. Order. Done.']} />
      <Desc r={t.desc} lines={['A simple QR code for', 'your customers.']} />
      <Photo r={t.media} src={tableImg} w={1536} h={878} alt="A REDCAT table stand with a QR code while a customer scans it with their phone" pos="center bottom" fit="contain" bg="linear-gradient(180deg,#f6e6da 0%,#f1d7c5 62%,#b07048 100%)" />
    </section>
  );
}

export function HomeOrdering() {
  const { home: t } = useLayout();
  return (
    <section aria-label="Home ordering">
      <Chip r={t.chip} n="02">Home Ordering</Chip>
      <Title r={t.title} lines={['Order from', 'anywhere.']} />
      <Desc r={t.desc} lines={['A beautiful online menu', 'for your customers.']} />
      <Photo r={t.media} src={homeImg} w={1415} h={1099} alt="A customer ordering a burger from the REDCAT online menu on her phone at home" pos="40% 50%" />
    </section>
  );
}

export function CentralDashboard() {
  const { dash: t } = useLayout();
  const shadow = 'drop-shadow(0 16px 26px rgba(110,10,25,.28))';
  return (
    <section aria-label="Central dashboard">
      <Chip r={t.chip} n="03">Central Dashboard</Chip>
      <Title r={t.title} lines={['All orders.', 'In one place.']} />
      <Desc r={t.desc} lines={['Receive and manage', 'orders in real time.']} />
      {t.media.h ? (
        <RevealAbs r={{ x: t.media.x, y: t.media.y, w: t.media.w, h: t.media.h }} delay={0.1}
          style={{ zIndex: 4, borderRadius: px(t.media.r), overflow: 'hidden', background: '#1a1213', boxShadow: '0 14px 30px rgba(110,10,25,.3)' }}>
          <img src={dashImg} alt="The REDCAT dashboard showing all orders in real time" width="1482" height="957" loading="lazy" decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '38% 40%', display: 'block' }} />
        </RevealAbs>
      ) : (
        <RevealAbs r={{ x: t.media.x, y: t.media.y, w: t.media.w }} delay={0.1} style={{ zIndex: 4 }}>
          <img src={dashImg} alt="The REDCAT dashboard showing all orders in real time" width="1482" height="957" loading="lazy" decoding="async"
            style={{ width: '100%', height: 'auto', display: 'block', filter: shadow }} />
        </RevealAbs>
      )}
    </section>
  );
}

const CARDS = {
  call: { label: 'Call Waiter', Icon: Phone, bg: 'linear-gradient(150deg,#fde8e6,#fbd2d1)', color: '#e8112d' },
  chat: { label: 'Chatbot', Icon: ChatCircleDots, bg: 'linear-gradient(150deg,#efe9fb,#e2d8f6)', color: '#6b46c1' },
  edit: { label: 'Edit Menu', Icon: ForkKnife, bg: 'linear-gradient(150deg,#fdece4,#fbdccf)', color: '#e8112d' },
  live: { label: 'Live Updates', Icon: Bell, bg: 'linear-gradient(150deg,#ece4f8,#dfd3f3)', color: '#6b46c1' },
};

export function MenuControl() {
  const { menu: t } = useLayout();
  return (
    <section aria-label="Menu control">
      <Chip r={t.chip} n="04">Menu Control</Chip>
      <Title r={t.title} lines={['Everything', 'you need.']} />
      <Desc r={t.desc} lines={['Smart tools to run', 'your restaurant better.']} />
      <ul className="m-0 list-none p-0">
        {t.cards.map((c, i) => {
          const { label, Icon, bg, color } = CARDS[c.key];
          return (
            <RevealAbs
              key={c.key} r={c} delay={0.08 + i * 0.07} as="li" whileHover={{ y: -4 }}
              className="flex flex-col items-center justify-center font-bold text-wine"
              style={{
                zIndex: 5, borderRadius: px(10), background: bg, gap: px(t.iconPx * 0.22), fontSize: px(t.cardFs),
                boxShadow: '0 10px 24px rgba(242,13,46,.12), inset 0 1px 0 rgba(255,255,255,.85)', textAlign: 'center', lineHeight: 1.1,
              }}
            >
              <Icon weight="fill" style={{ width: px(t.iconPx), height: px(t.iconPx), color }} aria-hidden="true" />
              <span>{label}</span>
            </RevealAbs>
          );
        })}
      </ul>
    </section>
  );
}
