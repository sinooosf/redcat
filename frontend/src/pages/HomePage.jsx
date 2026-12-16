import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { desktop, mobile } from '../lib/layouts.js';
import { LayoutContext, px } from '../components/Layout.jsx';
import Backdrop from '../components/Backdrop.jsx';
import GuideLine from '../animations/GuideLine.jsx';
import Hero, { Header } from '../sections/Hero.jsx';
import { TableOrdering, HomeOrdering, CentralDashboard, MenuControl } from '../sections/Features.jsx';
import Contact from '../sections/Contact.jsx';
import BeforeAfter from '../sections/BeforeAfter.jsx';
import Footer from '../sections/Footer.jsx';
import Decor from '../components/Decor.jsx';
import { trackVisit } from '../lib/visit.js';

export const DESKTOP_QUERY = '(min-width: 900px)';

export default function HomePage() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const L = isDesktop ? desktop : mobile;
  const compRef = useRef(null);
  const mainRef = useRef(null);
  useEffect(() => { trackVisit(); }, []);

  return (
    <LayoutContext.Provider value={L}>
      <div
        className="relative overflow-x-clip"
        style={{
          background: 'linear-gradient(180deg,#fddcda 0%,#ffeeec 9%,#fff9f7 38%,#fff3f1 68%,#fde3e1 100%)',
          backgroundColor: '#6a1016',
        }}
      >
        <main
          ref={compRef}
          key={L.name}
          className={`comp comp--${L.name}`}
          // aspect-ratio (not cqw): a container cannot resolve cqw against itself
          style={{ width: `min(100%, ${isDesktop ? 1280 : 600}px)`, aspectRatio: `${L.W} / ${L.footerTop + L.footerH}` }}
        >
          <div ref={mainRef} className="absolute left-0 top-0 w-full" style={{ height: px(L.H) }} aria-hidden="true" />
          <Backdrop />
          <Decor layer="clouds" />
          <GuideLine triggerRef={mainRef} />
          <Decor layer="shapes" />
          <Header />
          <Hero />
          <TableOrdering />
          <HomeOrdering />
          <CentralDashboard />
          <MenuControl />
          <Contact />
          <BeforeAfter />
          <Footer />
        </main>
      </div>
    </LayoutContext.Provider>
  );
}
