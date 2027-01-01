import { EnvelopeSimple, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import t, { contact } from '../content.js';
import { instagramProfile, whatsappLink } from '../lib/whatsapp.js';
import { Logo } from '../components/ui.jsx';

export default function Footer() {
  const f = t.footer;
  const icons = [
    { Icon: EnvelopeSimple, label: f.email, href: `mailto:${contact.email}` },
    { Icon: WhatsappLogo, label: f.whatsapp, href: whatsappLink(f.message) },
    { Icon: InstagramLogo, label: f.instagram, href: instagramProfile },
  ];
  const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});
  return (
    <footer className="on-dark bg-wine text-white">
      <div className="wrap flex flex-col items-center gap-6 py-9 lg:flex-row lg:justify-between">
        <a href="#top" aria-label="Redcat" className="text-white no-underline"><Logo className="text-[1.5rem]" /></a>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-1 lg:gap-x-9">
          {t.nav.links.map((l) => <a key={l.id} href={`#${l.id}`} className="py-2.5 font-semibold text-white no-underline hover:underline">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-1 lg:border-s lg:border-white/25 lg:ps-8">
          {icons.map(({ Icon, label, href }) => <a key={label} href={href} {...ext(href)} aria-label={label} className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10"><Icon size={26} weight="fill" /></a>)}
          <a href={whatsappLink(f.message)} target="_blank" rel="noreferrer" className="ms-2 py-2.5 font-semibold text-white no-underline hover:underline">{f.contact}</a>
        </div>
      </div>
      <p className="m-0 border-t border-white/15 py-5 text-center text-sm text-cream">{f.copyright}</p>
    </footer>
  );
}
