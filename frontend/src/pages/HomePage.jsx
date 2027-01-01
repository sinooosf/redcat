import { useCallback, useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import DemoDialog from '../components/DemoDialog.jsx';
import Hero from '../sections/Hero.jsx';
import How from '../sections/How.jsx';
import Dashboard from '../sections/Dashboard.jsx';
import Pricing from '../sections/Pricing.jsx';
import Faq from '../sections/Faq.jsx';
import Final from '../sections/Final.jsx';
import Footer from '../sections/Footer.jsx';
import { trackVisit } from '../lib/visit.js';

export default function HomePage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = useCallback(() => setDemoOpen(true), []);
  const closeDemo = useCallback(() => setDemoOpen(false), []);
  useEffect(() => { trackVisit(); }, []);
  return (
    <div className="overflow-x-clip">
      <Navbar onDemo={openDemo} />
      <main>
        <Hero onDemo={openDemo} />
        <How />
        <Dashboard />
        <Pricing />
        <Faq />
        <Final onDemo={openDemo} />
      </main>
      <Footer />
      <DemoDialog open={demoOpen} onClose={closeDemo} />
    </div>
  );
}
