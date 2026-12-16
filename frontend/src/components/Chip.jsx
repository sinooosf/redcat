import { px, RevealAbs } from './Layout.jsx';

/** Numbered pill label ("01 Table Ordering"). */
export default function Chip({ r, n, children }) {
  return (
    <RevealAbs
      r={{ x: r.x, y: r.y, h: r.h, fs: r.fs }}
      className="flex items-center whitespace-nowrap rounded-full font-bold text-red-brand"
      style={{
        background: 'linear-gradient(90deg, #fde7e5, #fbdedc 70%, rgba(251,222,220,.6))',
        boxShadow: '0 2px 10px rgba(242,13,46,.07)',
        paddingLeft: px(4), paddingRight: px(18), gap: px(r.h * 0.34),
      }}
    >
      <span
        className="grid place-items-center rounded-full bg-red-brand font-extrabold text-white"
        style={{ width: px(r.h - 8), height: px(r.h - 8), fontSize: px(r.fs * 0.78) }}
        aria-hidden="true"
      >
        {n}
      </span>
      {children}
    </RevealAbs>
  );
}
