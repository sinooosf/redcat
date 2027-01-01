import { useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../sections/Hero.jsx';
import Offer from '../sections/Offer.jsx';
import How from '../sections/How.jsx';
import Video from '../sections/Video.jsx';
import Features from '../sections/Features.jsx';
import Demo from '../sections/Demo.jsx';
import Offers from '../sections/Offers.jsx';
import { Founding, Reviews } from '../sections/Founding.jsx';
import Faq from '../sections/Faq.jsx';
import Footer from '../sections/Footer.jsx';
import { trackVisit } from '../lib/visit.js';

export default function HomePage() {
  useEffect(() => { trackVisit(); }, []);
  return (
    // clip (not hidden) keeps position: sticky working for the feature cards
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <div className="bg-burgundy"><Hero /></div>
        <Offer />
        {/* the light page rises over the dark section with big round corners */}
        <div className="bg-burgundy"><div className="h-11 rounded-t-[44px] bg-canvas md:h-20 md:rounded-t-[90px]" /></div>
        <How />
        <Video />
        <Features />
        <Demo />
        <Offers />
        <Founding />
        <Reviews />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
