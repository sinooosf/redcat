import { useState } from 'react';
import { InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import t from '../content.js';
import { instagramDm, openWhatsapp } from '../lib/whatsapp.js';
import { Burst, Button } from '../components/ui.jsx';

const AUTOCOMPLETE = { restaurant: 'organization', city: 'address-level2', phone: 'tel' };
const isValid = (name, value) => (name === 'phone' ? value.replace(/\D/g, '').length >= 8 : value.trim().length > 0);

export default function Demo() {
  const d = t.demo;
  const names = Object.keys(d.fields);
  const [values, setValues] = useState({ restaurant: '', city: '', phone: '' });
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const bad = names.filter((n) => !isValid(n, values[n]));
    setErrors(Object.fromEntries(bad.map((n) => [n, d.fields[n].error])));
    if (bad.length) { document.getElementById(`demo-${bad[0]}`)?.focus(); return; }
    openWhatsapp(d.message({ restaurant: values.restaurant.trim(), city: values.city.trim(), phone: values.phone.trim() }));
  };

  return (
    <section id="demo" className="on-dark px-2 md:px-4">
      <div className="relative mx-auto max-w-[1360px] overflow-clip rounded-[44px] bg-red-deep py-14 text-white md:rounded-[90px] md:py-24">
        <Burst className="drift absolute -end-8 -top-8 w-32 text-wine md:end-[44%] md:top-auto md:-bottom-14 md:w-44" />
        <div className="wrap relative grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-14">
          <div>
            <h2 className="display h2 m-0 max-lg:pe-10">{d.title}</h2>
            <p className="mb-0 mt-5 max-w-[30em] text-[1.1rem] leading-relaxed">{d.text}</p>
          </div>
          <form onSubmit={submit} noValidate aria-label={t.nav.cta} className="grid gap-4 rounded-[32px] bg-canvas p-5 text-ink md:p-8" style={{ '--focus': '#d60a27' }}>
            {names.map((n) => (
              <div key={n}>
                <label htmlFor={`demo-${n}`} className="mb-1.5 block font-bold text-wine">{d.fields[n].label}</label>
                <input id={`demo-${n}`} name={n} type={n === 'phone' ? 'tel' : 'text'} autoComplete={AUTOCOMPLETE[n]} maxLength={80} required
                  value={values[n]} onChange={(e) => setValues((v) => ({ ...v, [n]: e.target.value }))}
                  aria-invalid={!!errors[n]} aria-describedby={errors[n] ? `demo-${n}-error` : undefined}
                  className={`h-13 w-full rounded-2xl border-2 bg-white px-4 text-base ${errors[n] ? 'border-red-deep' : 'border-muted/50'}`} />
                {errors[n] && <p id={`demo-${n}-error`} className="mb-0 mt-1.5 text-sm font-bold text-red-deep">{errors[n]}</p>}
              </div>
            ))}
            <Button as="button" type="submit" className="mt-1 w-full"><WhatsappLogo size={24} weight="fill" aria-hidden="true" />{d.button}</Button>
            <a href={instagramDm} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center gap-2 font-bold text-wine"><InstagramLogo size={22} weight="bold" aria-hidden="true" />{d.instagram}</a>
          </form>
        </div>
      </div>
    </section>
  );
}
