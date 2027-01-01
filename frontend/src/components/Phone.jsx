import burger from '../assets/burger.webp';
import t from '../content.js';

/** A small phone showing a dish in the customer menu. Decorative: the text next to it says the same. */
export default function Phone({ action, compact = false, className = '' }) {
  return (
    <div aria-hidden="true" className={`rounded-[22px] bg-ink p-[5px] shadow-[0_14px_30px_rgba(60,20,10,.28)] ${className}`}>
      <div className="overflow-hidden rounded-[17px] bg-warm pb-3">
        <img src={burger} alt="" width="400" height="530" loading="lazy" className={`${compact ? 'aspect-[10/9] sm:aspect-square' : 'aspect-square'} w-full object-cover`} />
        <div className="px-2.5 pt-2">
          <span className={`block text-[0.72rem] font-bold text-ink ${compact ? 'max-sm:hidden' : ''}`}>{t.analytics.dishes[0].name}</span>
          <span className={`mt-2 block whitespace-nowrap rounded-full bg-red-brand py-1.5 text-center font-semibold text-white ${compact ? '-mx-1 text-[0.58rem] max-sm:mt-0 max-sm:py-1 sm:max-lg:text-[0.55rem] lg:mx-0 lg:text-[0.68rem]' : 'text-[0.68rem]'}`}>{action}</span>
        </div>
      </div>
    </div>
  );
}
