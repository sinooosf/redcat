import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import t from '../content.js';
import { Button, Wordmark } from './ui.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="on-dark fixed inset-x-0 top-3 z-50 px-3">
      <div className="mx-auto max-w-[1100px] rounded-[30px] bg-burgundy text-canvas shadow-[0_12px_30px_rgba(94,14,25,.28)]">
        <div className="flex h-[60px] items-center justify-between gap-3 ps-5 pe-2">
          <a href="#top" className="text-canvas no-underline" aria-label="Redcat"><Wordmark className="text-[1.05rem]" /></a>
          <nav aria-label="Main" className="hidden gap-7 md:flex">
            {t.nav.links.map((l) => <a key={l.href} href={l.href} className="py-2 text-[0.95rem] font-semibold text-canvas no-underline hover:underline">{l.label}</a>)}
          </nav>
          <div className="flex items-center gap-1.5">
            <Button href="#demo" kind="small" className="whitespace-nowrap max-[389px]:px-4 max-[339px]:hidden">{t.nav.cta}</Button>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.close : t.nav.open}
              className="grid size-11 place-items-center rounded-full text-canvas md:hidden">
              {open ? <X size={22} weight="bold" /> : <List size={24} weight="bold" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="grid px-5 pb-4 md:hidden">
            {t.nav.links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-bold text-canvas no-underline">{l.label}</a>)}
          </nav>
        )}
      </div>
    </header>
  );
}
