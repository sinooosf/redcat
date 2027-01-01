import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import t from '../content.js';
import { Button, Logo } from './ui.jsx';

/** The id of the section just below the navbar. */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id);
      else setActive((cur) => (cur === e.target.id ? '' : cur));
    }), { rootMargin: '-110px 0px -78% 0px' });
    t.nav.links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Navbar({ onDemo }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const link = (l) => ({ href: `#${l.id}`, 'aria-current': active === l.id ? 'true' : undefined });

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${open ? 'bg-cream' : scrolled ? 'bg-cream/95' : ''} ${scrolled || open ? 'shadow-[0_1px_0_#f0d9d0,0_8px_24px_rgba(87,0,20,.06)]' : ''}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="text-burgundy no-underline" aria-label="Redcat"><Logo className="text-[1.55rem]" /></a>
        <nav aria-label="Main" className={`hidden gap-1 md:flex lg:gap-3 ${scrolled ? '' : 'rounded-full lg:bg-warm/75 lg:px-2'}`}>
          {t.nav.links.map((l) => (
            <a key={l.id} {...link(l)} className="whitespace-nowrap rounded-full px-2.5 py-2.5 text-[0.95rem] lg:px-3.5 font-semibold text-ink no-underline transition-colors hover:text-red-brand aria-[current]:text-red-brand">{l.label}</a>
          ))}
        </nav>
        <Button onClick={onDemo} size="px-5 py-3 text-[0.95rem]" className="max-md:hidden">{t.cta}</Button>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.close : t.nav.open} className="-me-2 grid size-12 place-items-center rounded-full text-burgundy md:hidden">
          {open ? <X size={26} weight="bold" /> : <List size={28} weight="bold" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="menu-open wrap grid gap-1 pb-6 md:hidden">
          {t.nav.links.map((l) => <a key={l.id} {...link(l)} onClick={() => setOpen(false)} className="border-b border-line py-3.5 text-lg font-bold text-ink no-underline aria-[current]:text-red-brand">{l.label}</a>)}
          <Button onClick={() => { setOpen(false); onDemo(); }} className="mt-4">{t.cta}</Button>
        </nav>
      )}
    </header>
  );
}
