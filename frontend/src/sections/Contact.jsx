import { useLayout, RevealAbs } from '../components/Layout.jsx';
import Chip from '../components/Chip.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function Contact() {
  const L = useLayout();
  const t = L.contact;
  const lines = L.name === 'mobile' ? ['Let’s grow together.'] : ['Let’s grow', 'together.'];
  return (
    <section aria-label="Get in touch">
      <Chip r={t.chip} n="05">Get in Touch</Chip>
      <RevealAbs r={{ x: t.title.x, y: t.title.y, fs: t.title.fs }} delay={0.06} style={{ zIndex: 5 }}>
        <h2 className="m-0 whitespace-nowrap font-extrabold text-wine" style={{ lineHeight: 1.04, letterSpacing: '-0.01em' }}>
          {lines.map((l) => <span key={l} className="block">{l}</span>)}
        </h2>
      </RevealAbs>
      <RevealAbs r={{ x: t.desc.x, y: t.desc.y, fs: t.desc.fs }} delay={0.12} style={{ zIndex: 5 }}>
        <p className="m-0 whitespace-nowrap font-medium" style={{ color: t.desc.dark ? '#2e1a1e' : 'var(--redcat-muted)' }}>Tell us about your restaurant.</p>
      </RevealAbs>
      <ContactForm />
    </section>
  );
}
