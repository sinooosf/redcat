import { createContext, useContext } from 'react';
import { motion } from 'framer-motion';

export const LayoutContext = createContext(null);
export const useLayout = () => useContext(LayoutContext);

/** n design pixels as a CSS length. */
export const px = (n) => `calc(var(--u) * ${n})`;

function placement(r) {
  const s = { position: 'absolute', left: px(r.x), top: px(r.y) };
  if (r.w != null) s.width = px(r.w);
  if (r.h != null) s.height = px(r.h);
  if (r.fs != null) s.fontSize = px(r.fs);
  return s;
}

/** Absolutely positioned box, placed in design pixels. */
export function Abs({ r, as: Tag = 'div', style, ...rest }) {
  return <Tag style={{ ...placement(r), ...style }} {...rest} />;
}

const ease = [0.22, 1, 0.36, 1];

/** Same as Abs, but fades/slides in once when scrolled into view. */
export function RevealAbs({ r, delay = 0, rotate, style, children, ...rest }) {
  return (
    <motion.div
      style={{ ...placement(r), rotate: rotate ?? r.rot ?? 0, ...style }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
