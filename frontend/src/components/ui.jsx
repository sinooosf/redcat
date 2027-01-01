import logo from '../assets/logo-256.webp';

export function Wordmark({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 font-brand font-extrabold tracking-tight ${className}`}>
      <img src={logo} alt="" width="256" height="207" className="h-[1.35em] w-auto" />
      REDCAT
    </span>
  );
}

const styles = {
  // 18.7px bold counts as large text, which the main red needs to stay readable
  primary: 'bg-red-brand text-white hover:bg-red-deep text-[1.17rem] font-extrabold px-7 py-4',
  quiet: 'bg-white text-wine hover:bg-blush text-[1.05rem] font-bold px-7 py-4',
  small: 'bg-red-deep text-white hover:bg-red-brand text-[0.95rem] font-bold px-5 py-3',
  light: 'bg-canvas text-wine hover:bg-white text-[1.05rem] font-bold px-7 py-4',
};

/** A link by default, or a button when `as="button"`. */
export function Button({ as: As = 'a', kind = 'primary', className = '', ...props }) {
  return <As className={`inline-flex items-center justify-center gap-2 rounded-full text-center leading-tight no-underline transition-colors ${styles[kind]} ${className}`} {...props} />;
}

/** The sticker shape: a rounded burst, drawn with the brand colors. */
export function Burst({ className = '' }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" fill="currentColor">
      {[0, 45, 90, 135].map((r) => <rect key={r} x="-11" y="-48" width="22" height="96" rx="11" transform={`rotate(${r})`} />)}
    </svg>
  );
}
