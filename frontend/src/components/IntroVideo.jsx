import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SpeakerHigh } from '@phosphor-icons/react';

const PORTRAIT_QUERY = '(max-width: 767px), (orientation: portrait)';
export const INTRO_SRC = { desktop: '/videos/intro-desktop.mp4', mobile: '/videos/intro-mobile.mp4' };

/**
 * Full-screen intro with its original sound.
 * - Picks the portrait video on phones/portrait tablets, the landscape one elsewhere.
 * - Browsers only allow sound at page load if the visitor has interacted with the site before.
 *   So we first try WITH sound; if the browser refuses we play it muted instead and turn the
 *   sound on at the visitor's first tap / key press (a small hint tells them).
 * - Calls onFinish when the video ends, fails to load or cannot play at all, so the site can
 *   never get stuck behind it.
 */
export default function IntroVideo({ onFinish }) {
  const [portrait] = useState(() => (window.matchMedia ? window.matchMedia(PORTRAIT_QUERY).matches : false));
  const [needsSound, setNeedsSound] = useState(false);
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
    let cancelled = false;

    const unlockSound = () => {
      if (!v) return;
      v.muted = false;
      v.volume = 1;
      setNeedsSound(false);
      v.play?.()?.catch?.(() => {});
    };

    const start = async () => {
      if (!v) return;
      v.muted = false;
      v.volume = 1;
      try {
        await v.play();
      } catch {
        if (cancelled) return;
        v.muted = true; // autoplay with sound refused: play silently, offer sound on first gesture
        try {
          await v.play();
          if (cancelled) return;
          setNeedsSound(true);
          window.addEventListener('pointerdown', unlockSound, { once: true });
          window.addEventListener('keydown', unlockSound, { once: true });
        } catch {
          finish(); // cannot play at all
        }
      }
    };
    start();

    const watchdog = setTimeout(() => { if (!started.current) finish(); }, 6000); // never loaded
    return () => {
      cancelled = true;
      clearTimeout(watchdog);
      window.removeEventListener('pointerdown', unlockSound);
      window.removeEventListener('keydown', unlockSound);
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
      transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
    >
      <video
        ref={videoRef}
        data-testid="intro-video"
        src={portrait ? INTRO_SRC.mobile : INTRO_SRC.desktop}
        className="h-full w-full object-contain"
        playsInline
        preload="auto"
        onPlaying={() => { started.current = true; }}
        onEnded={finish}
        onError={finish}
      />
      {needsSound && (
        <p
          data-testid="sound-hint"
          role="status"
          className="pointer-events-none absolute m-0 flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-wine shadow-[0_6px_20px_rgba(242,13,46,.18)] backdrop-blur"
          style={{ bottom: 'max(1.5rem, env(safe-area-inset-bottom))', right: '1.5rem' }}
        >
          <SpeakerHigh weight="fill" className="text-red-brand" aria-hidden="true" /> Tap anywhere for sound
        </p>
      )}
    </motion.div>
  );
}
