import { Suspense, lazy, useCallback, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomePage from './pages/HomePage.jsx';
const AdminPage = lazy(() => import('./pages/AdminPage.jsx')); // keeps the admin code out of the marketing bundle
import IntroVideo from './components/IntroVideo.jsx';
import { prefersReducedMotion } from './hooks/useMediaQuery.js';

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
  const finish = useCallback(() => { markIntroSeen(); setShowIntro(false); }, []);

  return (
    <MotionConfig reducedMotion="user">
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => ScrollTrigger.refresh()}
        >
          <Suspense fallback={null}>
            <Routes>
              <Route path="/admin/*" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </motion.div>
      )}
      <AnimatePresence>{showIntro && <IntroVideo key="intro" onFinish={finish} />}</AnimatePresence>
    </MotionConfig>
  );
}
