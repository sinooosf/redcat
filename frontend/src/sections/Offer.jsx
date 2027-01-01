import t from '../content.js';
import KitchenDashboard from '../components/KitchenDashboard.jsx';
import Phone from '../components/Phone.jsx';
import stand from '../assets/qr-stand.webp';
import restaurant from '../assets/restaurant-small.webp';

const photo = 'absolute inset-0 size-full object-cover';
const PICTURES = {
  table: () => <img src={stand} alt="A Redcat QR code card standing on a restaurant table" width="640" height="640" loading="lazy" className={`${photo} object-[50%_33%]`} />,
  online: () => (
    <>
      <img src={restaurant} alt="" width="800" height="533" loading="lazy" className={`${photo} object-right`} />
      <Phone action={t.offer.orderNow} className="absolute inset-x-0 top-5 mx-auto w-[150px] lg:top-8 lg:w-[180px] rotate-[5deg]" />
    </>
  ),
};

export default function Offer() {
  const o = t.offer;
  return (
    <section className="on-dark bg-burgundy py-20 text-canvas md:py-28">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-14">
          <h2 className="display h2 m-0">{o.title}</h2>
          <p className="m-0 max-w-[32em] text-[1.1rem] leading-relaxed">{o.text}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {o.cards.map((c) => {
            const Picture = PICTURES[c.id];
            return (
              <article key={c.id} className="flex flex-col overflow-hidden rounded-[32px] bg-canvas text-ink">
                <div className="relative h-[250px] shrink-0 overflow-hidden lg:h-[340px]"><Picture /></div>
                <div className="p-6 md:p-8">
                  <h3 className="display h2 mb-3 mt-0 text-wine">{c.title}</h3>
                  <p className="m-0 max-w-[30em] text-[1.05rem] leading-relaxed text-muted">{c.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        {/* both channels flow into the dashboard */}
        <svg viewBox="0 0 1000 90" preserveAspectRatio="none" className="block h-[70px] w-full md:h-[90px]" aria-hidden="true">
          <path d="M250 0 C250 60 490 30 490 90 M750 0 C750 60 510 30 510 90" fill="none" stroke="#f20d2e" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="grid items-center gap-6 rounded-[32px] bg-red-deep p-5 text-white md:p-8 lg:grid-cols-[32fr_68fr] lg:gap-10 lg:p-10">
          <div>
            <h3 className="display h2 m-0">{o.dashboard}</h3>
            <p className="mb-0 mt-3 text-[1.05rem] leading-relaxed">{o.dashboardText}</p>
          </div>
          <figure className="m-0">
            <KitchenDashboard />
            <figcaption className="mt-3 text-end text-xs font-semibold">{o.example}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
