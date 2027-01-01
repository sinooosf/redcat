import t from '../content.js';
import { Button, Reveal } from '../components/ui.jsx';
import cat from '../assets/cat-ok.webp';

export default function Final({ onDemo }) {
  const f = t.final;
  return (
    <section className="on-dark px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative mx-auto max-w-[1400px] overflow-clip rounded-[28px] bg-burgundy bg-[radial-gradient(60%_120%_at_82%_60%,#9c0a25_0%,#780018_55%,#570014_100%)] text-white">
        <div className="wrap grid items-end gap-2 lg:grid-cols-[58fr_42fr]">
          <Reveal className="pt-12 lg:self-center lg:py-16">
            <h2 className="h2 lg:text-[3.4rem]">{f.line1}<br /><span className="text-rose">{f.line2}</span></h2>
            <p className="mb-7 mt-4 text-[1.1rem] text-cream lg:text-[1.2rem]">{f.text}</p>
            <Button kind="light" onClick={onDemo} size="px-8 py-[1.1rem] text-[1.05rem]">{t.cta}</Button>
          </Reveal>
          <div className="relative mx-auto h-[270px] w-[290px] sm:h-[330px] sm:w-[350px] lg:h-[400px] lg:w-[410px]">
            <img src={cat} alt="The Redcat mascot giving an OK sign" width="720" height="889" loading="lazy" className="absolute inset-x-0 top-5 w-full drop-shadow-[0_10px_30px_rgba(40,0,8,.45)]" />
            <svg viewBox="0 0 40 46" aria-hidden="true" className="absolute start-[1%] top-[22%] w-9 text-cream lg:w-11"><path d="M5 34L22 40M12 14L27 28M31 4L35 21" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
          </div>
        </div>
      </div>
    </section>
  );
}
