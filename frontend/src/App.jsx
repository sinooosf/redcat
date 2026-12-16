import { Suspense, lazy, useCallback, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomePage from './pages/HomePage.jsx';
import IntroVideo from './components/IntroVideo.jsx';
import { prefersReducedMotion } from './hooks/useMediaQuery.js';

const AdminPage = lazy(() => import('./pages/AdminPage.jsx')); // keeps the admin code out of the marketing bundle
const SEEN_KEY = 'redcat:intro-seen';

function introAlreadySeen() {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
}
function markIntroSeen() {
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage unavailable: fine */ }
}

export default function App() {
  const { pathname } = useLocation();
  // The intro plays once per visit, only on the marketing page, and never with reduced motion.
  const [showIntro, setShowIntro] = useState(() => !pathname.startsWith('/admin') && !prefersReducedMotion() && !introAlreadySeen());
  const finish = useCallback(() => {
    markIntroSeen();
    setShowIntro(false);
    // the page was laid out underneath the intro, so just re-measure the scroll animation
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  // The website is already rendered (and its entrance animations already played) underneath
  // the intro. When the video ends the intro simply fades away, as if it was never there.
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
      <AnimatePresence>{showIntro && <IntroVideo key="intro" onFinish={finish} />}</AnimatePresence>
    </MotionConfig>
  );
}
