import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { InstagramLogo, WhatsappLogo, EnvelopeSimple } from '@phosphor-icons/react';
import { useLayout, px, Abs } from '../components/Layout.jsx';
import logo from '../assets/logo.png';

// Wave layers (viewBox 0 0 W footerH). Stretched edge-to-edge of the screen.
const WAVES = {
  desktop: {
    vb: '0 0 955 274',
    layers: [
      ['M0,30 C120,6 260,52 420,30 S760,-6 955,22 L955,274 L0,274 Z', '#fde4e2', 'wave-drift'],
      ['M0,72 C160,40 320,98 500,66 S800,32 955,52 L955,274 L0,274 Z', '#fbcdcc', 'wave-drift-slow'],
      ['M0,104 C140,82 300,128 480,102 S780,68 955,80 L955,274 L0,274 Z', '#f3a2a8', 'wave-drift'],
      ['M0,126 C110,100 250,92 380,118 C480,138 570,108 700,80 S880,58 955,50 L955,274 L0,274 Z', 'url(#burg)', ''],
    ],
  },
  mobile: {
    vb: '0 0 266 165',
    layers: [
      ['M0,6 C60,-2 120,14 180,6 S240,-2 266,4 L266,165 L0,165 Z', '#fde4e2', 'wave-drift'],
      ['M0,18 C50,8 110,26 170,16 S236,6 266,12 L266,165 L0,165 Z', '#fbcdcc', 'wave-drift-slow'],
      ['M0,31 C46,22 100,38 160,28 S232,20 266,22 L266,165 L0,165 Z', '#f3a2a8', 'wave-drift'],
      ['M0,42 C40,30 90,28 130,38 C170,48 220,36 266,26 L266,165 L0,165 Z', 'url(#burg)', ''],
    ],
  },
};

const CONTACTS = [
  { label: 'Instagram', text: 'redcat_3345', Icon: InstagramLogo, href: 'https://www.instagram.com/redcat_3345' },
  // tel: link until we know the country code (a wa.me link needs the international number)
  { label: 'WhatsApp', text: '0559250196', Icon: WhatsappLogo, href: 'tel:0559250196' },
  { label: 'Email', text: 'sinooosf@gmail.com', Icon: EnvelopeSimple, href: 'mailto:sinooosf@gmail.com' },
];

export default function Footer() {
  const L = useLayout();
  const f = L.footer;
  const w = WAVES[L.name];
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '120px' });
  return (
    <footer ref={ref}>
      {/* edge-to-edge waves */}
      <svg
        aria-hidden="true" viewBox={w.vb} preserveAspectRatio="none"
        className={`pointer-events-none absolute ${inView ? '' : 'waves-idle'}`}
        style={{ left: 'calc(50% - 50vw)', width: '100vw', top: px(L.footerTop), height: px(L.footerH), zIndex: 2 }}
      >
        <defs>
          <linearGradient id="burg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b1119" />
            <stop offset="0.5" stopColor="#68101a" />
            <stop offset="1" stopColor="#5b0c15" />
          </linearGradient>
        </defs>
        {w.layers.map(([d, fill, cls], i) => <path key={i} d={d} fill={fill} className={cls} />)}
      </svg>

      <Abs r={{ x: f.word.x, y: L.footerTop + f.word.y, w: f.word.w, fs: f.word.fs }} style={{ zIndex: 4 }}>
        <div role="img" aria-label="REDCAT" className="flex font-extrabold text-white"
          style={{ lineHeight: 1, letterSpacing: '-0.01em', width: '100%', fontFamily: 'var(--font-brand)', fontWeight: 800 }}>
          {'RED'.split('').map((c) => <span key={c} aria-hidden="true">{c}</span>)}
          <span aria-hidden="true" className="relative">
            C
            <img src={logo} alt="" loading="lazy" className="absolute" style={{ width: '0.72em', left: '50%', top: '50%', transform: 'translate(-50%, -48%)' }} />
          </span>
          {'AT'.split('').map((c) => <span key={c} aria-hidden="true">{c}</span>)}
        </div>
      </Abs>

      <Abs r={{ x: f.copy.x, y: L.footerTop + f.copy.y, fs: f.copy.fs }} className="m-0 whitespace-nowrap font-medium" style={{ zIndex: 4, color: '#f3dcd9' }}>
        <p className="m-0">© 2027 REDCAT. All rights reserved.</p>
      </Abs>

      <Abs r={{ x: f.contact.x, y: L.footerTop + f.contact.y }} style={{ zIndex: 4 }}>
        <ul className="m-0 flex list-none p-0" style={{ flexDirection: f.contact.column ? 'column' : 'row', gap: px(f.contact.gap), fontSize: px(f.contact.fs) }}>
          {CONTACTS.map(({ label, text, Icon, href }) => (
            <li key={label}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={`${label}: ${text}`}
                className="flex items-center font-semibold text-white no-underline transition-transform duration-200 hover:-translate-y-0.5"
                style={{ gap: px(f.contact.icon * 0.4), whiteSpace: 'nowrap' }}>
                <Icon weight="fill" style={{ width: px(f.contact.icon), height: px(f.contact.icon), flexShrink: 0 }} aria-hidden="true" />
                {text}
              </a>
            </li>
          ))}
        </ul>
      </Abs>
    </footer>
  );
}
