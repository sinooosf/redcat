import { useLayout, Abs } from './Layout.jsx';
import blob from '../assets/blob.webp';
import s1 from '../assets/sphere1.webp';
import s2 from '../assets/sphere2.webp';
import s3 from '../assets/sphere3.webp';
import s4 from '../assets/sphere4.webp';
import s5 from '../assets/sphere5.webp';
import cloud from '../assets/cloud.webp';

const SRC = { blob, s1, s2, s3, s4, s5, cloud };
const SIZE = { blob: [551, 586], s1: [90, 90], s2: [81, 81], s3: [48, 48], s4: [40, 40], s5: [38, 38], cloud: [568, 286] };

/**
 * Decorative floating pieces: glossy red 3D shapes and soft brand-pink clouds.
 * Pure CSS transform animations (cheap, GPU-composited); they stop for reduced motion.
 */
export default function Decor({ layer }) {
  const L = useLayout();
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {L.decor.filter((d) => (d.k === 'cloud') === (layer === 'clouds')).map((d, i) => (
        <Abs key={i} r={{ x: d.x, y: d.y, w: d.w }} style={{ zIndex: d.k === 'cloud' ? 1 : 3, opacity: d.o ?? 1 }}>
          <img
            src={SRC[d.k]} alt="" width={SIZE[d.k][0]} height={SIZE[d.k][1]} loading="lazy" decoding="async"
            className={d.k === 'cloud' ? 'decor-drift' : 'decor-float'}
            style={{
              width: '100%', height: 'auto', display: 'block',
              '--dur': `${d.dur ?? 8}s`, '--dly': `${d.dly ?? 0}s`, '--amp': d.amp ?? 8, '--rot0': `${d.rot ?? 0}deg`,
              transform: d.flip ? 'scaleX(-1)' : undefined,
            }}
          />
        </Abs>
      ))}
    </div>
  );
}
