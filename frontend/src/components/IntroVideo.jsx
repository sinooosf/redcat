import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const PORTRAIT_QUERY = '(max-width: 767px), (orientation: portrait)';
export const INTRO_SRC = { desktop: '/videos/intro-desktop.mp4', mobile: '/videos/intro-mobile.mp4' };

/**
 * Full-screen intro. Picks the portrait video on phones/portrait tablets and the
 * landscape video elsewhere. `object-contain` + the video's own background colour
 * means it is never stretched or cropped. Calls onFinish when it ends, is skipped,
 * fails to autoplay, or fails to load, so the site can never get stuck behind it.
 */
export default function IntroVideo({ onFinish }) {
  const [portrait] = useState(() => (window.matchMedia ? window.matchMedia(PORTRAIT_QUERY).matches : false));
  const videoRef = useRef(null);
  const started = useRef(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onFinish();
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const v = videoRef.current;
    const attempt = v?.play?.();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(finish); // autoplay blocked
    const watchdog = setTimeout(() => { if (!started.current) finish(); }, 6000); // never loaded
    const onKey = (e) => { if (e.key === 'Escape') finish(); };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(watchdog);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      data-testid="intro"
      role="dialog"
      aria-label="REDCAT introduction"
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'var(--intro-bg)' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
    >
      <video
        ref={videoRef}
        data-testid="intro-video"
        src={portrait ? INTRO_SRC.mobile : INTRO_SRC.desktop}
        className="h-full w-full object-contain"
        autoPlay
        muted
        playsInline
        preload="auto"
        onPlaying={() => { started.current = true; }}
        onEnded={finish}
        onError={finish}
      />
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-6 right-6 rounded-full bg-white/80 px-5 py-2 text-sm font-bold text-wine shadow-[0_6px_20px_rgba(242,13,46,.18)] backdrop-blur transition hover:bg-white"
        style={{ bottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
      >
        Skip intro
      </button>
    </motion.div>
  );
}
