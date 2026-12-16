import { ArrowDown, ChartBar, ForkKnife } from '@phosphor-icons/react';
import { useLayout, px, RevealAbs } from '../components/Layout.jsx';
import Sparkle from '../components/Sparkle.jsx';
import { prefersReducedMotion } from '../hooks/useMediaQuery.js';
import heroImg from '../assets/hero-workspace.webp';
import logo from '../assets/logo.png';

export function Header() {
  const L = useLayout();
  return (
    <header>
      <RevealAbs r={{ x: L.logo.x, y: L.logo.y, w: L.logo.w }} style={{ zIndex: 5 }}>
        <img src={logo} alt={L.wordmark ? '' : 'REDCAT'} width="1200" height="961" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </RevealAbs>
      {L.wordmark && (
        <RevealAbs r={L.wordmark} className="font-extrabold text-burgundy" style={{ zIndex: 5, lineHeight: 1.3, fontFamily: 'var(--font-brand)', fontWeight: 800 }}>
          REDCAT
        </RevealAbs>
      )}
    </header>
  );
}

const ICONS = { bars: ChartBar, fork: ForkKnife };

export default function Hero() {
  const L = useLayout();
  const discover = () => {
    document.getElementById('table-ordering')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <section aria-labelledby="hero-title">
      <RevealAbs r={L.h1} style={{ zIndex: 5 }}>
        <h1 id="hero-title" className="m-0 whitespace-nowrap font-extrabold" style={{ lineHeight: 0.89, letterSpacing: '-0.015em' }}>
          <span className="block text-wine">Two Channels.</span>
          <span className="block text-red-brand">One Kitchen.</span>
        </h1>
      </RevealAbs>
      <RevealAbs r={L.sub} delay={0.1} className="font-semibold" style={{ zIndex: 5, lineHeight: 1.22, color: '#4a1b22', whiteSpace: 'nowrap' }}>
        <p className="m-0">Orders from your tables,<br />and from home — automatically.</p>
      </RevealAbs>
      <RevealAbs r={L.btn} delay={0.18} style={{ zIndex: 5 }}>
        <button
          type="button"
          onClick={discover}
          className="flex h-full w-full items-center justify-center rounded-full font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          style={{ gap: px(14), background: 'linear-gradient(180deg,#f8213d,#e00b29)', boxShadow: '0 8px 18px rgba(242,13,46,.35)', fontSize: px(L.btn.fs) }}
        >
          Discover How
          <ArrowDown weight="bold" style={{ width: px(13), height: px(13) }} aria-hidden="true" />
        </button>
      </RevealAbs>

      <RevealAbs r={{ x: L.hero.x, y: L.hero.y, w: L.hero.w }} delay={0.1} style={{ zIndex: 3 }}>
        <img
          src={heroImg}
          alt="REDCAT dashboard on a laptop next to the customer ordering app on a phone"
          width="1484" height="984" fetchPriority="high" decoding="async"
          style={{ width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 14px 22px rgba(110,10,25,.22))' }}
        />
      </RevealAbs>

      {L.floats.map((c, i) => {
        const Icon = ICONS[c.icon];
        return (
          <RevealAbs
            key={c.key} r={c} delay={0.2 + i * 0.08}
            className="flex items-center rounded-[14px] font-bold text-wine"
            whileHover={{ y: -3 }}
            style={{
              zIndex: 6, borderRadius: px(14), gap: px(9), paddingLeft: px(14), whiteSpace: 'nowrap',
              background: 'linear-gradient(155deg, rgba(255,255,255,.92), rgba(255,240,238,.8))',
              boxShadow: '0 10px 26px rgba(242,13,46,.14), inset 0 0 0 1px rgba(255,255,255,.9)',
            }}
          >
            <Icon weight="fill" className="shrink-0 text-red-brand" style={{ width: px(22), height: px(22) }} aria-hidden="true" />
            {c.label}
          </RevealAbs>
        );
      })}
      {L.sparkles.map((s, i) => <Sparkle key={i} {...s} />)}
    </section>
  );
}
