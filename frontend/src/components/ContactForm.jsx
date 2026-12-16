import { useRef, useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { useLayout, px, RevealAbs } from './Layout.jsx';
import { validateContact } from '../lib/validation.js';
import { submitContact } from '../lib/api.js';

const EMPTY = { name: '', restaurant_name: '', phone: '', message: '' };
const ORDER = ['name', 'restaurant_name', 'phone', 'message'];

export default function ContactForm() {
  const L = useLayout();
  const f = L.contact.form;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [notice, setNotice] = useState('');
  const [trap, setTrap] = useState('');
  const lock = useRef(false);
  const formRef = useRef(null);
  const errFs = Math.max(f.fs - 2.5, 6.5);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status !== 'submitting') { setStatus('idle'); setNotice(''); }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (lock.current) return; // never submit twice while a request is in flight
    const { values: clean, errors: found, valid } = validateContact(values);
    setErrors(found);
    if (!valid) {
      setStatus('error');
      setNotice('Please fix the highlighted fields.');
      const first = ORDER.find((k) => found[k]);
      formRef.current?.elements[first]?.focus();
      return;
    }
    lock.current = true;
    setStatus('submitting');
    setNotice('');
    try {
      await submitContact({ ...clean, website: trap });
      setValues(EMPTY);
      setStatus('success');
      setNotice('Thank you! Your message was sent — we will get back to you very soon.');
    } catch (err) {
      if (err.fields) setErrors(err.fields);
      setStatus('error');
      setNotice(err.message || 'Something went wrong. Please try again.');
    } finally {
      lock.current = false;
    }
  };

  const field = (name, placeholder, { tall = false, type = 'text', inputMode, autoComplete, area = false } = {}) => {
    const h = tall ? f.tallH : f.fieldH;
    const err = errors[name];
    const common = {
      id: `contact-${name}`, name, value: values[name], onChange, placeholder,
      'aria-label': placeholder, 'aria-invalid': err ? 'true' : 'false',
      'aria-describedby': err ? `contact-${name}-error` : undefined, className: 'field', autoComplete,
    };
    return (
      <div style={{ minWidth: 0 }}>
        {area ? (
          <textarea {...common} style={{ height: px(h), display: 'block', fontSize: px(f.fs) }} />
        ) : (
          <input {...common} type={type} inputMode={inputMode}
            style={{ height: px(h), paddingBottom: tall ? px(h - 22) : undefined, display: 'block', fontSize: px(f.fs) }} />
        )}
        {err && (
          <p id={`contact-${name}-error`} role="alert" className="font-semibold text-red-brand"
            style={{ fontSize: px(errFs), margin: `${px(1.5)} ${px(3)} 0`, lineHeight: 1.25 }}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <RevealAbs
      id="contact"
      r={{ x: f.x, y: L.contact.form.y, w: f.w }}
      className="rounded-[14px]"
      style={{
        zIndex: 5, borderRadius: px(14), padding: px(f.pad),
        background: 'linear-gradient(160deg, rgba(255,255,255,.78), rgba(255,240,238,.7))',
        boxShadow: '0 12px 34px rgba(242,13,46,.10), inset 0 0 0 1px rgba(255,255,255,.9)',
      }}
    >
      <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Contact REDCAT">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: px(f.gap), alignItems: 'start' }}>
          {field('name', 'Your Name', { autoComplete: 'name' })}
          {field('restaurant_name', 'Restaurant Name', { autoComplete: 'organization' })}
          {field('phone', 'Phone / WhatsApp', { tall: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
          {field('message', 'Your Message', { tall: true, area: true })}
        </div>
        <input type="text" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1}
          autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="mt-0 flex w-full items-center justify-center rounded-full font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-75"
          style={{
            height: px(f.btnH), marginTop: px(f.gap + 3), fontSize: px(f.fs + 1.5), gap: px(5),
            background: 'linear-gradient(180deg, #f8213d, #e00b29)', boxShadow: '0 6px 16px rgba(242,13,46,.35)',
          }}
        >
          {status === 'submitting' ? 'Sending…' : 'Send Message'}
          {status !== 'submitting' && <ArrowRight weight="bold" style={{ width: px(f.fs + 1.5), height: px(f.fs + 1.5) }} aria-hidden="true" />}
        </button>
        <p
          role={status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={status === 'success' ? 'font-semibold text-emerald-700' : 'font-semibold text-red-brand'}
          style={{ fontSize: px(Math.max(f.fs - 1.5, 7)), margin: notice ? `${px(4)} ${px(4)} 0` : 0, lineHeight: 1.3, textAlign: 'center' }}
        >
          {notice}
        </p>
      </form>
    </RevealAbs>
  );
}
