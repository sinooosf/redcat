import { CaretRight } from '@phosphor-icons/react';
import { useLayout, px, RevealAbs } from '../components/Layout.jsx';
import Chip from '../components/Chip.jsx';
import baImg from '../assets/before-after.webp';

export default function BeforeAfter() {
  const { ba: t } = useLayout();
  return (
    <section aria-label="Before and after">
      <Chip r={t.chip} n="06">Before &amp; After</Chip>
      <RevealAbs r={{ x: t.title.x, y: t.title.y, fs: t.title.fs }} delay={0.06} style={{ zIndex: 5 }}>
        <h2 className="m-0 whitespace-nowrap font-extrabold text-wine" style={{ lineHeight: 1.04, letterSpacing: '-0.01em' }}>
          <span className="block">From chaos</span>
          <span className="block">to control.</span>
        </h2>
      </RevealAbs>
      <RevealAbs r={{ x: t.sub.x, y: t.sub.y, fs: t.sub.fs }} delay={0.12} style={{ zIndex: 5 }}>
        <p className={`m-0 whitespace-nowrap font-bold ${t.sub.red ? 'text-red-brand' : ''}`} style={t.sub.red ? undefined : { color: '#2e1a1e' }}>
          A smoother kitchen.
        </p>
      </RevealAbs>

      <RevealAbs
        r={{ x: t.media.x, y: t.media.y, w: t.media.w, h: t.media.h }} delay={0.1}
        style={{ zIndex: 4, borderRadius: px(t.media.r), overflow: 'hidden', boxShadow: '0 14px 34px rgba(242,13,46,.18)' }}
      >
        <img src={baImg} alt="Before: a stressed restaurant owner at the counter. After: a smiling chef in an organised kitchen using REDCAT."
          width="1387" height="1043" loading="lazy" decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <span className="absolute grid place-items-center rounded-full bg-white/90 font-bold text-wine shadow"
          style={{ left: px(t.before.x), top: px(t.before.y), width: px(t.before.w), height: px(t.before.h), fontSize: px(t.before.fs) }}>
          Before
        </span>
        <span className="absolute grid place-items-center rounded-full bg-red-brand font-bold text-white shadow"
          style={{ left: px(t.after.x), top: px(t.after.y), width: px(t.after.w), height: px(t.after.h), fontSize: px(t.after.fs) }}>
          After
        </span>
        <span aria-hidden="true" className="absolute grid place-items-center rounded-full bg-red-brand text-white"
          style={{ left: `calc(51% - ${px(t.knob / 2)})`, top: `calc(50% - ${px(t.knob / 2)})`, width: px(t.knob), height: px(t.knob), border: `${px(2.5)} solid #fff`, boxShadow: '0 4px 12px rgba(0,0,0,.25)' }}>
          <CaretRight weight="bold" style={{ width: px(t.knob * 0.45), height: px(t.knob * 0.45) }} />
        </span>
      </RevealAbs>
    </section>
  );
}
