import { useLayout, px } from './Layout.jsx';

/** Soft pink glows and swirls behind the content (decorative). */
export default function Backdrop() {
  const L = useLayout();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0" style={{ zIndex: 0 }}>
      {L.blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: px(b.x), top: px(b.y), width: px(b.w), height: px(b.h),
            background: `radial-gradient(closest-side, ${b.c} 55%, transparent 100%)`,
            opacity: b.o, filter: `blur(${b.b ? `calc(var(--u) * ${b.b})` : 0})`, borderRadius: '50%',
          }}
        />
      ))}
    </div>
  );
}
