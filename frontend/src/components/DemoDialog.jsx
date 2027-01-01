import { useEffect, useRef, useState } from 'react';
import { InstagramLogo, WhatsappLogo, X } from '@phosphor-icons/react';
import t from '../content.js';
import { instagramDm, openWhatsapp } from '../lib/whatsapp.js';
import { Button } from './ui.jsx';

const AUTOCOMPLETE = { restaurant: 'organization', city: 'address-level2', phone: 'tel' };
const isValid = (name, value) => (name === 'phone' ? value.replace(/\D/g, '').length >= 8 : value.trim().length > 0);

/** The free demo form. It opens WhatsApp with the message already written. */
export default function DemoDialog({ open, onClose }) {
  const ref = useRef(null);
  const d = t.demo;
  const names = Object.keys(d.fields);
  const [values, setValues] = useState({ restaurant: '', city: '', phone: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    const bad = names.filter((n) => !isValid(n, values[n]));
    setErrors(Object.fromEntries(bad.map((n) => [n, d.fields[n].error])));
    if (bad.length) { document.getElementById(`demo-${bad[0]}`)?.focus(); return; }
    openWhatsapp(d.message({ restaurant: values.restaurant.trim(), city: values.city.trim(), phone: values.phone.trim() }));
  };

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="demo-title" className="m-auto max-h-[calc(100dvh-24px)] w-[min(480px,calc(100vw-24px))] overflow-y-auto rounded-[24px] border-0 bg-warm p-0 text-ink shadow-device">
      <form onSubmit={submit} noValidate className="grid gap-4 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="demo-title" className="m-0 text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]">{d.title}</h2>
          <button type="button" onClick={onClose} aria-label={d.close} className="-me-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-burgundy hover:bg-blush"><X size={22} weight="bold" /></button>
        </div>
        <p className="m-0 leading-relaxed text-muted">{d.text}</p>
        {names.map((n) => (
          <div key={n}>
            <label htmlFor={`demo-${n}`} className="mb-1.5 block font-semibold">{d.fields[n].label}</label>
            <input id={`demo-${n}`} name={n} type={n === 'phone' ? 'tel' : 'text'} autoComplete={AUTOCOMPLETE[n]} maxLength={80} required
              value={values[n]} onChange={(e) => setValues((v) => ({ ...v, [n]: e.target.value }))}
              aria-invalid={!!errors[n]} aria-describedby={errors[n] ? `demo-${n}-error` : undefined}
              className={`h-12 w-full rounded-[14px] border bg-white px-4 text-base ${errors[n] ? 'border-red-brand' : 'border-[#9a8c86]'}`} />
            {errors[n] && <p id={`demo-${n}-error`} className="mb-0 mt-1.5 text-sm font-semibold text-red-brand">{errors[n]}</p>}
          </div>
        ))}
        <Button type="submit" arrow={false} className="mt-1 w-full"><WhatsappLogo size={22} weight="fill" aria-hidden="true" />{d.button}</Button>
        <a href={instagramDm} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center gap-2 font-semibold text-burgundy"><InstagramLogo size={21} weight="bold" aria-hidden="true" />{d.instagram}</a>
      </form>
    </dialog>
  );
}
