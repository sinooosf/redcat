import { EnvelopeSimple, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import t, { contact } from '../content.js';
import { instagramProfile, whatsappLink } from '../lib/whatsapp.js';
import { Button, Wordmark } from '../components/ui.jsx';

export default function Footer() {
  const f = t.footer;
  const links = [
    { Icon: WhatsappLogo, label: f.whatsapp, text: contact.whatsappLabel, href: whatsappLink(f.message) },
    { Icon: InstagramLogo, label: f.instagram, text: contact.instagram, href: instagramProfile },
    { Icon: EnvelopeSimple, label: f.email, text: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <footer id="contact" className="on-dark overflow-clip rounded-t-[44px] bg-burgundy pt-16 text-canvas md:rounded-t-[90px] md:pt-24">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="display h2 mb-7 mt-0">{f.title}</h2>
            <Button href="#demo" kind="light">{t.hero.primary}</Button>
          </div>
          <ul className="m-0 grid list-none content-start gap-2 p-0">
            {links.map(({ Icon, label, text, href }) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="flex min-h-14 items-center gap-4 text-canvas no-underline hover:underline">
                  <Icon size={30} weight="fill" aria-hidden="true" className="shrink-0" />
                  <span><span className="block text-sm">{label}</span><b className="text-[1.15rem]">{text}</b></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="mt-14 flex justify-center md:mt-20"><Wordmark className="text-[14.5vw] leading-none min-[1200px]:text-[11.2rem]" /></div>
        <p className="mb-0 mt-8 pb-7 text-center text-sm">{f.copyright}</p>
      </div>
    </footer>
  );
}
