import { useEffect, useRef } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import logo from '../assets/logo-256.webp';

/** The Redcat face with its chef hat. */
export function Mark({ className = '' }) {
  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <img src={logo} alt="" width="256" height="207" className="block w-full" />
      <svg viewBox="0 0 100 62" className="absolute start-[26%] top-[-33%] w-[56%] rotate-[3deg]">
        <path d="M22 58V41C6 41 2 20 20 16 24 2 44-1 52 7 62-2 82 4 82 17 100 21 96 42 80 42V58Q50 64 22 58Z" fill="#fff" stroke="#570014" strokeWidth="4" strokeLinejoin="round" />
        <path d="M22 46Q50 52 80 46" fill="none" stroke="#570014" strokeWidth="3" />
      </svg>
    </span>
  );
}

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-extrabold tracking-[-0.03em] ${className}`}>
      <Mark className="mt-[0.3em] w-[1.75em]" />Redcat
    </span>
  );
}

const styles = {
  red: 'bg-red-brand text-white hover:bg-burgundy',
  light: 'bg-warm text-ink hover:bg-white',
};

/** A link when it has `href`, otherwise a button. */
export function Button({ kind = 'red', size = 'px-7 py-4', arrow = true, className = '', children, ...props }) {
  const As = props.href ? 'a' : 'button';
  return (
    <As {...(props.href ? {} : { type: 'button' })} {...props} className={`btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold leading-tight no-underline ${styles[kind]} ${size} ${className}`}>
      {children}{arrow && <ArrowRight size={18} weight="bold" aria-hidden="true" />}
    </As>
  );
}

/** Fades in and rises slightly, once, when it enters the screen. */
export function Reveal({ as: As = 'div', wait = 0, className = '', style, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <As ref={ref} className={`reveal ${className}`} style={{ ...style, '--wait': `${wait}s` }} {...props} />;
}
