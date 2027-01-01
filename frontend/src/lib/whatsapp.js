import { contact } from '../content.js';

export const whatsappLink = (text) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
export const instagramProfile = `https://www.instagram.com/${contact.instagram}`;
export const instagramDm = `https://ig.me/m/${contact.instagram}`;

/** Opens WhatsApp in a new tab, or in the same tab where new tabs are blocked (some in-app browsers). */
export function openWhatsapp(text) {
  const url = whatsappLink(text);
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url;
}
