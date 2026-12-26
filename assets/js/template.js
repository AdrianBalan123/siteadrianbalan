// Șabloanele HTML ale site-ului. Sunt folosite de:
//  - scripts/genereaza.mjs (generează toate paginile, rulat cu Node)
//  - admin/admin.js (generează pagina unui articol când e salvat din admin)
import { NAV, SERVICES, SITE, TESTIMONIALS, TOPICS } from './content.js';
import { ABOUT_EN, CONTACT_EN, HOME_EN, PRIVACY_EN, ROLE_EN, SERVICES_EN, SERVICES_EN_PAGE, TESTIMONIALS_EN, TOPICS_EN, WHATSAPP_TEXT_EN } from './content-en.js';
import { V } from './version.js';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Lucide (lucide.dev), outline
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  menu: '<path d="M4 12h16M4 6h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  quote: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  sunrise: '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  // Servicii: one icon per item (Lucide)
  cloudRain: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  fileCheck: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  compass: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
  lifeBuoy: '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  // accessibility menu (Lucide 'accessibility')
  accessibility: '<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>',
  anchor: '<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
};

export function icon(name) {
  if (name === 'whatsapp') {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.95 3.85Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.23.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.13.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.23-.17-.47-.29Z"/></svg>';
  }
  if (name === 'facebook') {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.9v-7.1h2.4l.36-2.8H13.5v-1.78c0-.81.23-1.36 1.38-1.36h1.47V6.35a19.7 19.7 0 0 0-2.15-.11c-2.13 0-3.59 1.3-3.59 3.69V12H8.2v2.8h2.4v7.1a10 10 0 1 1 2.9 0Z"/></svg>';
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

// Logo: monograma AB
export const archMark = () =>
  '<svg viewBox="200 15 570 925" aria-hidden="true"><path d="M444 22 583 403h-27L444 90 268 580h-26zM207 432h214v20H207z" fill="currentColor"/><path d="M467 442h88c105 0 165 58 165 126 0 47-20 72-70 102 60 20 100 60 100 125 0 80-60 125-175 125H467z" fill="none" stroke="currentColor" stroke-width="20"/></svg>';

/* ---------- languages: Romanian (the whole site) and English (the main pages) ---------- */
// The same page in both languages (for the language switch and hreflang). Articles exist only in Romanian.
export const PAGES = {
  home: { ro: '/', en: '/en' },
  about: { ro: '/despre', en: '/en/about' },
  services: { ro: '/servicii', en: '/en/services' },
  contact: { ro: '/contact', en: '/en/contact' },
  privacy: { ro: '/confidentialitate', en: '/en/privacy' },
  articles: { ro: '/articole', en: '/en' },
};

// Texts shared by every page (header, footer, buttons, form, accessibility menu)
const UI = {
  ro: {
    htmlLang: 'ro', ogLocale: 'ro_RO', role: SITE.role, siteName: `${SITE.name}, ${SITE.role.toLowerCase()}`,
    nav: NAV,
    skip: 'Sari la conținut', mainNav: 'Navigare principală', footNav: 'Navigare în subsol', homeLabel: 'pagina principală',
    contactMe: 'Contactează-mă', menuOpen: 'Deschide meniul', menuClose: 'Închide meniul',
    call: 'Sună', callMe: 'Sună-mă', callAt: 'Sună la', callColon: 'Sună:', waWrite: 'Scrie pe WhatsApp', waMe: 'Scrie-mi pe WhatsApp',
    mapWord: 'hartă', cabinet: 'Cabinet', privacy: 'Confidențialitate', emergency: 'Pentru urgențe medicale sau psihiatrice, sună la 112.', toTop: 'Înapoi sus',
    ctaH: 'Vrei să vorbim?', ctaP: (p) => `Pentru o discuție preliminară sau o programare, lasă-mi un mesaj sau sună-mă la ${p}.`,
    contactH: 'Contact', cabinetTitle: 'Cabinet psihologic', openMaps: 'Deschide în Google Maps', mapShield: 'Atinge harta ca s-o folosești',
    form: {
      h: 'Trimite-mi un mesaj', lead: 'Spune-mi pe scurt cu ce te pot ajuta. Îți răspund și, dacă vrei, stabilim împreună o ședință.',
      name: 'Nume', required: 'obligatoriu', optional: 'opțional', topic: 'Temă', later: 'Aleg mai târziu', unsure: 'Nu sunt sigur, aș vrea o discuție preliminară',
      where: 'Unde?', formats: [['Fizic (Timișoara)', 'pin'], ['Online', 'video']],
      when: 'Când îți este mai ușor?', days: [['Luni', 'Lun'], ['Marți', 'Mar'], ['Miercuri', 'Mie'], ['Joi', 'Joi'], ['Vineri', 'Vin'], ['Sâmbătă', 'Sâm']],
      times: [['Dimineața', 'sunrise'], ['După-amiaza', 'sun'], ['Seara', 'moon']],
      msg: 'Mesaj', msgPh: 'Câteva rânduri sunt suficiente, nu e nevoie de detalii.', send: 'Trimite pe WhatsApp',
      trust: 'Mesajul se deschide în WhatsApp, gata de trimis. Nimic nu se salvează pe site.',
    },
    a11y: {
      open: 'Accesibilitate și limbă', title: 'Accesibilitate', close: 'Închide', language: 'Limba', theme: 'Aspect',
      light: 'Luminos', dark: 'Întunecat', auto: 'Ca sistemul', text: 'Mărimea textului', textSizes: ['Normal', 'Mare', 'Foarte mare'],
      contrast: 'Contrast ridicat', motion: 'Oprește animațiile', links: 'Subliniază linkurile', spacing: 'Spațiere mai mare pentru citire',
      reset: 'Revino la setările inițiale', note: 'Setările se păstrează doar pe acest dispozitiv.',
      enNote: '', roOnly: '',
    },
  },
  en: {
    htmlLang: 'en', ogLocale: 'en_GB', role: ROLE_EN, siteName: `${SITE.name}, ${ROLE_EN.toLowerCase()}`,
    nav: [
      { href: '/en', label: 'Home' },
      { href: '/articole', label: 'Articles (RO)', lang: 'ro' },
      { href: '/en/about', label: 'About me' },
      { href: '/en/services', label: 'Services' },
      { href: '/en/contact', label: 'Contact' },
    ],
    skip: 'Skip to content', mainNav: 'Main navigation', footNav: 'Footer navigation', homeLabel: 'home page',
    contactMe: 'Contact me', menuOpen: 'Open the menu', menuClose: 'Close the menu',
    call: 'Call', callMe: 'Call me', callAt: 'Call', callColon: 'Call:', waWrite: 'Message on WhatsApp', waMe: 'Message me on WhatsApp',
    mapWord: 'map', cabinet: 'Practice', privacy: 'Privacy', emergency: 'For medical or psychiatric emergencies, call 112.', toTop: 'Back to top',
    ctaH: 'Would you like to talk?', ctaP: (p) => `For an initial conversation or an appointment, send me a message or call me on ${p}.`,
    contactH: 'Contact', cabinetTitle: 'Psychology practice', openMaps: 'Open in Google Maps', mapShield: 'Tap the map to use it',
    form: {
      h: 'Send me a message', lead: 'Tell me briefly how I can help. I will reply and, if you wish, we can arrange a session together.',
      name: 'Name', required: 'required', optional: 'optional', topic: 'Topic', later: 'I’ll choose later', unsure: 'I’m not sure, I’d like an initial conversation',
      where: 'Where?', formats: [['In person (Timișoara)', 'pin'], ['Online', 'video']],
      when: 'When suits you best?', days: [['Monday', 'Mon'], ['Tuesday', 'Tue'], ['Wednesday', 'Wed'], ['Thursday', 'Thu'], ['Friday', 'Fri'], ['Saturday', 'Sat']],
      times: [['Morning', 'sunrise'], ['Afternoon', 'sun'], ['Evening', 'moon']],
      msg: 'Message', msgPh: 'A few lines are enough, no need for details.', send: 'Send on WhatsApp',
      trust: 'The message opens in WhatsApp, ready to send. Nothing is saved on the site.',
    },
    a11y: {
      open: 'Accessibility and language', title: 'Accessibility', close: 'Close', language: 'Language', theme: 'Appearance',
      light: 'Light', dark: 'Dark', auto: 'Like my device', text: 'Text size', textSizes: ['Normal', 'Large', 'Extra large'],
      contrast: 'High contrast', motion: 'Stop animations', links: 'Underline links', spacing: 'Wider spacing for reading',
      reset: 'Back to the default settings', note: 'Your settings are kept only on this device.',
      enNote: 'The articles are written in Romanian.', roOnly: '',
    },
  },
};
const ui = (lang) => UI[lang] || UI.ro;

// WhatsApp with a ready-made first message (the visitor can still change it)
const waLink = (lang = 'ro') => `${SITE.whatsapp}?text=${encodeURIComponent(lang === 'en' ? WHATSAPP_TEXT_EN : SITE.whatsappText)}`;
// "Contactează-mă" leads to the Contact page, which starts with the phone, WhatsApp and the address
const contactPath = (lang = 'ro') => PAGES.contact[lang] || PAGES.contact.ro;

const logo = (lang = 'ro') => {
  const t = ui(lang);
  return `<a href="${PAGES.home[lang]}" class="logo" aria-label="${esc(SITE.name)}, ${esc(t.role.toLowerCase())}: ${esc(t.homeLabel)}">${archMark()}<span><span class="logo-name">${esc(SITE.name)}</span><span class="logo-role">${esc(t.role)}</span></span></a>`;
};

export const contactActions = (cls = 'hero-actions', lang = 'ro') => {
  const t = ui(lang);
  return `<div class="${cls}"><a class="btn btn-primary" href="${contactPath(lang)}">${icon('message')} ${esc(t.contactMe)}</a><span class="contact-pair"><a class="btn btn-ghost" href="tel:${SITE.phoneTel}" aria-label="${esc(t.callAt)} ${esc(SITE.phoneDisplay)}">${icon('phone')} ${esc(t.call)}</a><a class="btn btn-ghost" href="${waLink(lang)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp</a></span></div>`;
};

// The calm half of the thread on the home page: even lines, side by side (decoration for the dark panels)
const calmLines = () =>
  `<svg class="calm-lines" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => {
    const y = 60 + i * 36;
    return `<path d="M0 ${y + 46}C260 ${y + 86} 420 ${y - 34} 700 ${y - 8}S1040 ${y + 34} 1200 ${y - 30}"/>`;
  }).join('')}</svg>`;

export const ctaBox = (lang = 'ro') => {
  const t = ui(lang);
  return `<aside class="cta-box">${calmLines()}<div><h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP(SITE.phoneDisplay))}</p></div>${contactActions('cta-actions', lang)}</aside>`;
};

// Images go through Vercel's image CDN: it serves WebP/AVIF at the width each screen needs.
// If that fails (local preview, limits reached), main.js drops srcset and the original loads.
const IMG_WIDTHS = [384, 640, 828, 1200, 1600];
export const cdnImg = (src, { sizes = '100vw', alt = '', eager = false, attrs = '' } = {}) => {
  const ok = /^\/(uploads|assets\/img)\//.test(src) && !src.endsWith('.svg');
  const set = ok ? ` srcset="${IMG_WIDTHS.map((w) => `/_vercel/image?url=${encodeURIComponent(src)}&amp;w=${w}&amp;q=75 ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img src="${esc(src)}"${set} alt="${esc(alt)}"${load} decoding="async"${attrs}>`;
};

export function thumb(src) {
  return src
    ? cdnImg(src, { sizes: '(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 620px' })
    : `<div class="thumb-fallback">${archMark()}</div>`;
}

export function card(a) {
  return `<a href="/articole/${esc(a.slug)}" class="card" data-search="${esc(`${a.title} ${a.excerpt}`.toLowerCase())}"><div class="thumb">${thumb(a.thumbnail)}<span class="card-arrow" aria-hidden="true">${icon('arrowUpRight')}</span></div><div class="card-body"><h3>${esc(a.title)}</h3><span class="meta">${icon('book')} ${Number(a.readingMinutes) || 1} min de citit</span></div></a>`;
}

// Datele cabinetului pentru Google (căutări locale: „psiholog Timișoara”), pe paginile principale.
// Doar informații reale de pe site; fără program sau coordonate inventate.
const LOCAL_PAGES = ['/', '/despre', '/servicii', '/contact', '/en', '/en/about', '/en/services', '/en/contact'];
const businessSchema = () =>
  jsonLd({
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': `${SITE.url}/#cabinet`,
    name: 'Adrian Bălan - Cabinet Individual de Psihologie Clinică',
    description: 'Cabinet de psihologie clinică în Timișoara: psihoterapie pentru depresie, anxietate, traume, relaționare, sexualitate și identitate, evaluări psihologice.',
    url: `${SITE.url}/`,
    telephone: SITE.phoneTel,
    image: `${SITE.url}/assets/img/adrian-balan.jpg`,
    hasMap: SITE.mapsUrl,
    sameAs: [SITE.mapsUrl],
    address: { '@type': 'PostalAddress', streetAddress: 'Strada Aristide Demetriade nr. 1/3', postalCode: '300088', addressLocality: 'Timișoara', addressRegion: 'Timiș', addressCountry: 'RO' },
    areaServed: { '@type': 'City', name: 'Timișoara' },
    knowsLanguage: 'ro',
    availableService: SERVICES.map((sv) => ({ '@type': 'MedicalTherapy', name: sv.title })),
    founder: { '@type': 'Person', '@id': `${SITE.url}/#adrian`, name: 'Adrian Bălan', jobTitle: SITE.role, url: `${SITE.url}/despre` , image: `${SITE.url}/assets/img/adrian-balan.jpg` },
  });

// Accessibility menu: language, appearance (light / dark / like the device), text size and a few
// reading aids. early.js applies the saved choices before the page shows; main.js runs the panel.
const a11yPanel = (lang, alt) => {
  const t = ui(lang).a11y;
  const seg = (key, opts) => `<div class="a11y-seg" role="group" data-set="${key}">${opts.map(([v, label]) => `<button type="button" data-v="${v}" aria-pressed="false">${esc(label)}</button>`).join('')}</div>`;
  const sw = (key, label) => `<label class="a11y-switch"><input type="checkbox" role="switch" data-set="${key}"><span class="a11y-track" aria-hidden="true"></span><span>${esc(label)}</span></label>`;
  const ro = alt ? alt.ro : PAGES.home.ro;
  const en = alt ? alt.en : PAGES.home.en;
  return `<div class="a11y-panel" id="a11y-panel" role="dialog" aria-labelledby="a11y-t" hidden>
<div class="a11y-head"><h2 id="a11y-t">${esc(t.title)}</h2><button type="button" class="a11y-close" aria-label="${esc(t.close)}">${icon('close')}</button></div>
<div class="a11y-group"><p class="a11y-label">${esc(t.language)}</p><div class="a11y-seg a11y-lang"><a href="${ro}" hreflang="ro" lang="ro"${lang === 'ro' ? ' aria-current="true"' : ''}>Română</a><a href="${en}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>English</a></div>${t.enNote ? `<p class="a11y-hint">${esc(t.enNote)}</p>` : ''}</div>
<div class="a11y-group"><p class="a11y-label">${esc(t.theme)}</p>${seg('theme', [['light', t.light], ['dark', t.dark], ['auto', t.auto]])}</div>
<div class="a11y-group"><p class="a11y-label">${esc(t.text)}</p>${seg('text', [['1', t.textSizes[0]], ['2', t.textSizes[1]], ['3', t.textSizes[2]]])}</div>
<div class="a11y-group a11y-switches">${sw('contrast', t.contrast)}${sw('motion', t.motion)}${sw('links', t.links)}${sw('spacing', t.spacing)}</div>
<button type="button" class="a11y-reset">${esc(t.reset)}</button>
<p class="a11y-hint">${esc(t.note)}</p>
</div>`;
};

// `alt`: the same page in the other language ({ ro, en }), for hreflang and the language switch.
// `fabs`: the floating call / WhatsApp buttons (off on Contact, which starts with those two buttons).
// `noindex`: pages that must stay out of Google (the 404 page): a robots noindex instead of a canonical.
export function layout({ title, description, path = '/', current = '', ogImage = '/assets/img/adrian-balan.jpg', body, type = 'website', head = '', footer = true, lang = 'ro', alt = null, fabs = true, noindex = false }) {
  const t = ui(lang);
  const nav = t.nav.map((n) => `<a href="${n.href}"${n.lang && n.lang !== lang ? ` hreflang="${n.lang}"` : ''}${n.href === current ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
  const hreflang = alt ? `
<link rel="alternate" hreflang="ro" href="${esc(SITE.url + alt.ro)}">
<link rel="alternate" hreflang="en" href="${esc(SITE.url + alt.en)}">
<link rel="alternate" hreflang="x-default" href="${esc(SITE.url + alt.ro)}">` : '';
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(SITE.url + path)}">`}${hreflang}
<meta property="og:type" content="${type}">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:site_name" content="${esc(t.siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(SITE.url + ogImage)}">
<meta name="theme-color" content="#FBF9F5">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/assets/img/icon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/lexend-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
<script src="/assets/js/main.js?v=${V}" defer blocking="render"></script>
<script src="/assets/js/early.js?v=${V}"></script>${head}${LOCAL_PAGES.includes(path) ? businessSchema() : ''}
</head>
<body>
<a href="#continut" class="skip">${esc(t.skip)}</a>
<header class="site-header" data-open="false" data-scrolled="false">
<div class="wrap header-inner">
${logo(lang)}
<nav class="nav" id="main-nav" aria-label="${esc(t.mainNav)}">${nav}<a class="nav-call" href="${contactPath(lang)}">${esc(t.contactMe)}</a></nav>
<div class="header-cta"><a class="btn btn-primary btn-sm btn-arrow" href="${contactPath(lang)}">${esc(t.contactMe)} ${icon('arrow')}</a><button class="a11y-btn" type="button" aria-expanded="false" aria-controls="a11y-panel" aria-label="${esc(t.a11y.open)}" title="${esc(t.a11y.open)}">${icon('accessibility')}</button><button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="${esc(t.menuOpen)}" data-open-label="${esc(t.menuOpen)}" data-close-label="${esc(t.menuClose)}"><span class="i-open">${icon('menu')}</span><span class="i-close" hidden>${icon('close')}</span></button></div>
</div>
${a11yPanel(lang, alt)}
</header>
<main id="continut">
${body}
</main>
${footer ? `<footer class="site-footer">
<div class="wrap">
<div class="footer-top">
${logo(lang)}
<nav aria-label="${esc(t.footNav)}"><ul class="footer-pages">${t.nav.map((n) => `<li><a href="${n.href}"${n.lang && n.lang !== lang ? ` hreflang="${n.lang}"` : ''}>${esc(n.label)}</a></li>`).join('')}</ul></nav>
<ul class="footer-contact" aria-label="Contact">
<li><a href="tel:${SITE.phoneTel}" aria-label="${esc(t.callColon)} ${esc(SITE.phoneDisplay)}" data-tip="${esc(SITE.phoneDisplay)}">${icon('phone')}</a></li>
<li><a href="${waLink(lang)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t.waWrite)}" data-tip="WhatsApp">${icon('whatsapp')}</a></li>
<li><a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t.cabinet)}: ${esc(SITE.address)} (${esc(t.mapWord)})" data-tip="${esc(SITE.address)}">${icon('pin')}</a></li>
<li class="footer-up"><button type="button" aria-label="${esc(t.toTop)}">${icon('arrowUp')}</button></li>
</ul>
</div>
<div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}<span class="footer-role">, ${esc(t.role.toLowerCase())}</span> · <a href="${PAGES.privacy[lang]}">${esc(t.privacy)}</a></span><span>${esc(t.emergency)}</span></div>
</div>
</footer>` : ''}
${fabs ? `<a class="fab" href="${waLink(lang)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t.waWrite)}">${icon('whatsapp')}</a>
<a class="fab fab-phone" href="tel:${SITE.phoneTel}" aria-label="${esc(t.callColon)} ${esc(SITE.phoneDisplay)}">${icon('phone')}</a>` : ''}
${footer ? `<button class="to-top" type="button" aria-label="${esc(t.toTop)}">${icon('arrowUp')}</button>` : ''}
</body>
</html>
`;
}

const QUOTE = 'Cred cu tărie că fiecare persoană poartă în sine resursele necesare pentru vindecare, sens și transformare, iar rolul meu este să creez cadrul sigur, conținător și empatic în care aceste procese pot avea loc.';

// a tile the visitor ticks; `label` is what shows (a short day name), `v` goes into the WhatsApp message
const choice = (v, label = v, ic = '', type = 'checkbox', name = '') => `<label class="choice"><input type="${type}"${name ? ` name="${name}"` : ''} value="${esc(v)}"><span>${ic ? icon(ic) : ''}${esc(label)}</span></label>`;

// Formularul compune mesajul și îl deschide în WhatsApp (site static, fără server).
// Fără JavaScript, trimite doar câmpul „text” direct la wa.me.
export const bookingForm = (lang = 'ro') => {
  const f = ui(lang).form;
  const titles = lang === 'en' ? SERVICES_EN.map((s) => s.title) : SERVICES.map((s) => s.title);
  return `<form class="booking-form" id="programare" action="${SITE.whatsapp}" method="get" target="_blank">
<h2>${esc(f.h)}</h2>
<p class="form-lead">${esc(f.lead)}</p>
<div class="field-row"><div class="field"><label for="f-nume">${esc(f.name)} <span>(${esc(f.required)})</span></label><input id="f-nume" autocomplete="name" required></div><div class="field"><label for="f-tema">${esc(f.topic)} <span>(${esc(f.optional)})</span></label><select id="f-tema"><option value="">${esc(f.later)}</option>${titles.map((x) => `<option>${esc(x)}</option>`).join('')}<option>${esc(f.unsure)}</option></select></div></div>
<fieldset class="field"><legend>${esc(f.where)} <span>(${esc(f.optional)})</span></legend>
<div class="choices choices-format" data-group="format">${f.formats.map(([z, ic]) => choice(z, z, ic, 'radio', 'format')).join('')}</div>
</fieldset>
<fieldset class="field"><legend>${esc(f.when)} <span>(${esc(f.optional)})</span></legend>
<div class="choices choices-days" data-group="zile">${f.days.map(([z, s]) => choice(z, s)).join('')}</div>
<div class="choices choices-time" data-group="interval">${f.times.map(([z, ic]) => choice(z, z, ic)).join('')}</div>
</fieldset>
<div class="field"><label for="f-mesaj">${esc(f.msg)} <span>(${esc(f.required)})</span></label><textarea id="f-mesaj" name="text" rows="3" placeholder="${esc(f.msgPh)}" required></textarea></div>
<button class="btn btn-primary" type="submit">${icon('whatsapp')} ${esc(f.send)}</button>
<p class="trust-note">${icon('lock')} ${esc(f.trust)}</p>
</form>`;
};

// Contact: the direct ways to reach the cabinet (phone, WhatsApp, address); the framed map goes under it, the form beside them
const contactInfo = (lang = 'ro') => {
  const t = ui(lang);
  return `<section class="contact-card contact-direct" aria-labelledby="contact-t">
<h2 id="contact-t" class="label">${esc(t.contactH)}</h2>
<a class="phone-big" href="tel:${SITE.phoneTel}">${esc(SITE.phoneDisplay)}</a>
<div class="actions"><a class="btn btn-primary" href="tel:${SITE.phoneTel}">${icon('phone')} ${esc(t.callMe)}</a><a class="btn btn-ghost" href="${waLink(lang)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} ${esc(t.waMe)}</a></div>
<div class="contact-address"><span class="map-pin">${icon('pin')}</span><div><p class="map-title">${esc(t.cabinetTitle)}</p><address>${esc(SITE.address)}</address><a class="text-link" href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer">${esc(t.openMaps)}</a></div></div>
</section>`;
};

/* ---------- blocks regenerated by the admin inside existing pages ---------- */
export const MARK = {
  listStart: '<!-- LISTA-ARTICOLE:START (generat automat, nu edita) -->',
  listEnd: '<!-- LISTA-ARTICOLE:END -->',
};

export const published = (list) => list.filter((a) => a.published !== false);

export function listBlock(list) {
  return `<div class="cards article-list">${published(list).map(card).join('\n')}</div>`;
}

export function replaceBetween(html, start, end, inner) {
  const i = html.indexOf(start);
  const j = html.indexOf(end);
  if (i === -1 || j === -1 || j < i) throw new Error(`Nu găsesc marcajul ${start} în pagină.`);
  return html.slice(0, i + start.length) + '\n' + inner + '\n' + html.slice(j);
}

export function sitemap(list) {
  const urls = ['/', '/articole', '/despre', '/servicii', '/contact', '/confidentialitate', '/en', '/en/about', '/en/services', '/en/contact', '/en/privacy', ...published(list).map((a) => `/articole/${a.slug}`)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url + u)}</loc></url>`).join('\n')}\n</urlset>\n`;
}

/* ---------- full pages ---------- */
// Distribuie articolul: WhatsApp, Facebook, copiere link (main.js pune adresa paginii curente).
// `top`: varianta mică din dreptul autorului, fără eticheta „Distribuie articolul”
const shareBar = (a, top = false) => {
  const url = `${SITE.url}/articole/${a.slug}`;
  const u = encodeURIComponent(url);
  return `<div class="share${top ? ' share-top' : ''}" data-share-title="${esc(a.title)}">
${top ? '' : '<span class="share-label">Distribuie articolul</span>'}
<div class="share-btns">
<a class="share-btn" data-share="whatsapp" href="https://wa.me/?text=${encodeURIComponent(`${a.title} ${url}`)}" target="_blank" rel="noopener noreferrer" aria-label="Distribuie pe WhatsApp">${icon('whatsapp')}</a>
<a class="share-btn" data-share="facebook" href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener noreferrer" aria-label="Distribuie pe Facebook">${icon('facebook')}</a>
<button class="share-btn" type="button" data-share="copy" aria-label="Copiază linkul">${icon('link')}<span class="share-copied" role="status"></span></button>
</div>
</div>`;
};

// Întrebări frecvente la finalul articolului: vizibile ca acordeon + date structurate (FAQPage) pentru Google și AI
const faqList = (a) => (Array.isArray(a.faq) ? a.faq.filter((f) => f && String(f.q || '').trim() && String(f.a || '').trim()) : []);
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const articleFaq = (faq) =>
  faq.length
    ? `<section class="article-faq" aria-labelledby="faq-t">
<h2 id="faq-t">Întrebări frecvente</h2>
${faq.map((f, i) => `<details class="faq-item"${i ? '' : ' open'}><summary><span>${esc(f.q)}</span>${icon('chevronDown')}</summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`).join('\n')}
</section>`
    : '';

const articleSchema = (a, faq) => {
  const url = `${SITE.url}/articole/${a.slug}`;
  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#articol`,
      headline: a.title,
      description: a.excerpt,
      url,
      mainEntityOfPage: url,
      inLanguage: 'ro-RO',
      ...(a.date ? { datePublished: a.date } : {}),
      ...(a.thumbnail ? { image: SITE.url + a.thumbnail } : {}),
      author: { '@type': 'Person', name: 'Adrian Bălan', jobTitle: SITE.role, url: `${SITE.url}/despre` },
      publisher: { '@type': 'Person', name: 'Adrian Bălan', url: SITE.url },
    },
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#intrebari`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return jsonLd({ '@context': 'https://schema.org', '@graph': graph });
};

export function articlePage(a, content) {
  const faq = faqList(a);
  const body = `<article>
<div class="wrap">
<header class="article-head">
<a href="/articole" class="back">Înapoi la articole</a>
<h1>${esc(a.title)}</h1>
<div class="article-meta"><span class="article-author">${archMark()} Adrian Bălan</span><span class="article-time">${icon('book')} ${Number(a.readingMinutes) || 1} min</span>${shareBar(a, true)}</div>
</header>
${a.thumbnail ? `<div class="article-cover">${cdnImg(a.thumbnail, { sizes: '(max-width: 1060px) 100vw, 1000px', eager: true })}</div>` : ''}
<div class="prose">
${content.replace(/<img (?![^>]*loading=)/g, '<img loading="lazy" decoding="async" ')}
</div>
${articleFaq(faq)}
${shareBar(a)}
<div style="max-width:1000px">${ctaBox()}</div>
</div>
<section class="section" id="alte-articole" data-slug="${esc(a.slug)}" hidden aria-labelledby="alte-articole-t"><div class="wrap"><div class="section-head"><h2 id="alte-articole-t">Alte articole</h2><a href="/articole" class="text-link">Toate articolele</a></div><div class="cards"></div></div></section>
</article>`;
  return layout({
    title: `${a.title} | Adrian Bălan, psiholog Timișoara`,
    description: a.excerpt,
    path: `/articole/${a.slug}`,
    current: '/articole',
    ogImage: a.thumbnail || undefined,
    type: 'article',
    head: articleSchema(a, faq),
    body,
  });
}

// Carusel de recenzii (prima pagină și Despre), cu textul complet al fiecărei recenzii
const reviews = (lang = 'ro') => {
  const en = lang === 'en';
  const texts = en ? TESTIMONIALS_EN : TESTIMONIALS.map((x) => x.text);
  const L = en
    ? { h: ABOUT_EN.reviewsH, p: ABOUT_EN.reviewsLead, carousel: 'carousel', review: 'review', of: 'of', prev: 'Previous review', next: 'Next review', n: 'Review', note: ABOUT_EN.reviewsNote }
    : { h: 'Ce spun cei cu care am lucrat', p: 'Câteva gânduri primite de la pacienți după ședințe.', carousel: 'carusel', review: 'recenzie', of: 'din', prev: 'Recenzia precedentă', next: 'Recenzia următoare', n: 'Recenzia', note: 'Pentru confidențialitate, recenziile sunt anonime.' };
  return `<section class="section quote-carousel" aria-labelledby="recenzii" aria-roledescription="${L.carousel}">
<div class="wrap quote-grid">
<div class="quote-head"><h2 id="recenzii">${esc(L.h)}</h2><p>${esc(L.p)}</p></div>
<div class="quote-card"><div class="quote-stage" aria-live="polite">${texts.map((x, i) => `<figure class="quote-slide${i ? '' : ' is-active'}" role="group" aria-roledescription="${L.review}" aria-label="${i + 1} ${L.of} ${texts.length}"${i ? ' aria-hidden="true"' : ''}><blockquote>${esc(x)}</blockquote></figure>`).join('')}</div></div>
<div class="quote-controls" hidden><button type="button" class="quote-arrow" data-dir="-1" aria-label="${esc(L.prev)}">${icon('chevronLeft')}</button><div class="quote-dots">${texts.map((x, i) => `<button type="button" data-i="${i}" aria-label="${esc(L.n)} ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div><button type="button" class="quote-arrow" data-dir="1" aria-label="${esc(L.next)}">${icon('chevronRight')}</button></div>
<p class="trust-note">${icon('lock')} ${esc(L.note)}</p>
</div>
</section>`;
};

// The themes on the home page are links: in Romanian to the articles on that theme,
// in English to the services (the articles are Romanian only)
const TOPIC_LINKS = { Depresie: 'depresi', Anxietate: 'anxiet', Traume: 'traum', Relaționare: 'relati', Sexualitate: 'sexual', 'Dificultăți de identitate': 'identit' };

const HOME_RO = {
  h1: 'De la simptom la soluție. Psihologie clinică explicată pe înțelesul tău.',
  from: 'De la', symptom: 'simptom', to: 'la', solution: 'soluție.',
  sub: 'Psihologie clinică explicată pe înțelesul tău.',
  lead: 'Evaluări clinice riguroase și ghidaj psihoterapeutic specializat pentru parcursul tău personal sau de cuplu. Fără jargon inutil, doar pași clari spre binele tău.',
  howHelp: 'Cum te pot ajuta',
  more: 'Află mai multe despre mine',
};

// each word is its own span: they fill in one by one as you scroll (home.js); without JavaScript they are simply all there
const fillWords = (text) => {
  const words = text.split(' ');
  return `<p class="belief-text" style="--n:${words.length}">${words.map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join(' ')}</p>`;
};

// Prima pagină: „simptom” | creierul 3D (brain.js) | „soluție”, peste firul care se descurcă (home.js),
// apoi Adrian și convingerea lui, temele, serviciile, recenziile, ultimele articole și contactul.
export function homePage(list = [], lang = 'ro') {
  const en = lang === 'en';
  const H = en ? HOME_EN : HOME_RO;
  const X = en
    ? { photo: 'Adrian Bălan, clinical psychologist', topics: 'Common topics', topicsHint: 'Choose a topic to see how I can help.', all: 'All services' }
    : { photo: 'Adrian Bălan, psiholog clinician', topics: 'Teme frecvente', topicsHint: 'Alege o temă și citește articolele despre ea.', all: 'Toate serviciile' };
  const topics = en
    ? TOPICS_EN.map((x) => `<li><a href="${PAGES.services.en}">${esc(x)}</a></li>`).join('')
    : TOPICS.map((x) => `<li><a href="/articole?tema=${TOPIC_LINKS[x] || ''}">${esc(x)}</a></li>`).join('');
  const services = SERVICES.map((s, i) => (en ? { ...s, ...SERVICES_EN[i] } : s));
  const latest = en ? [] : published(list).slice(0, 3);
  const body = `<section class="opening">
<canvas class="thread" aria-hidden="true"></canvas>
<h1 class="sr-only">${esc(H.h1)}</h1>
<div class="stage" aria-hidden="true">
<span class="stage-word stage-from"><small>${esc(H.from)}</small>${esc(H.symptom)}</span>
<div class="core"><canvas class="brain"></canvas></div>
<span class="stage-word stage-to"><small>${esc(H.to)}</small><b>${esc(H.solution)}</b></span>
</div>
<div class="opening-foot">
<div class="opening-text"><p class="opening-sub" aria-hidden="true">${esc(H.sub)}</p><p>${esc(H.lead)}</p></div>
<span class="opening-rule" aria-hidden="true"></span>
<div class="opening-actions"><a class="btn btn-primary" href="${contactPath(lang)}">${icon('message')} ${esc(ui(lang).contactMe)}</a><a class="btn btn-ghost" href="${PAGES.services[lang]}">${esc(H.howHelp)}</a></div>
</div>
</section>
<section class="belief" aria-label="${esc(en ? ABOUT_EN.h1 : 'Despre mine')}">
<div class="wrap belief-grid"><div class="belief-photo">${cdnImg('/assets/img/adrian-balan.jpg', { sizes: '(max-width: 860px) 210px, 330px', alt: X.photo, attrs: ' width="880" height="890"' })}</div>
<div>${fillWords(en ? ABOUT_EN.quote : QUOTE)}
<a class="go" href="${PAGES.about[lang]}">${esc(H.more)} <span class="go-pill">${icon('arrow')}</span></a></div></div>
</section>
<section class="mind" aria-labelledby="teme">
<h2 id="teme">${esc(X.topics)}</h2><p>${esc(X.topicsHint)}</p><ul class="themes">${topics}</ul>
</section>
<section class="section help" aria-labelledby="ajutor">
<div class="wrap help-grid">
<div class="help-head"><h2 id="ajutor">${esc(H.howHelp)}</h2><a class="btn btn-ghost" href="${PAGES.services[lang]}">${esc(X.all)}</a></div>
<ul class="help-list">${services.map((s) => `<li><a href="${PAGES.services[lang]}#${s.id}"><span><h3>${esc(s.title)}</h3><span class="help-sum">${esc(s.summary)}</span></span><span class="go-pill">${icon('arrow')}</span></a></li>`).join('')}</ul>
</div>
</section>
${reviews(lang)}
${latest.length ? `<section class="section" id="alte-articole" data-slug="" aria-labelledby="ultimele"><div class="wrap"><div class="section-head"><h2 id="ultimele">Ultimele articole</h2><a href="/articole" class="btn btn-ghost">Toate articolele</a></div><div class="cards">${latest.map(card).join('')}</div></div></section>` : ''}
<div class="wrap">${ctaBox(lang)}</div>`;
  const head = `
<link rel="stylesheet" href="/assets/css/home.css?v=${V}">
<script src="/assets/js/home.js?v=${V}" defer></script>
<script src="/assets/js/brain.js?v=${V}" defer></script>`;
  return layout(en
    ? { title: HOME_EN.title, description: HOME_EN.description, path: '/en', current: '/en', body, head, lang, alt: PAGES.home }
    : { title: 'Adrian Bălan, psiholog clinician în Timișoara', description: 'Psiholog clinician în Timișoara: terapie pentru depresie, anxietate, ADHD și traumă, evaluări psihologice, suport pentru persoane LGBTQIA+. Programări la 0720 754 920.', path: '/', current: '/', body, head, alt: PAGES.home });
}

// Filtre rapide pe pagina Articole: eticheta și rădăcina căutată în titlu și rezumat
const TOPIC_FILTERS = [
  ['Depresie', 'depresi'],
  ['Anxietate', 'anxiet'],
  ['ADHD', 'adhd'],
  ['Traumă', 'traum'],
  ['Identitate', 'identit'],
  ['Relații', 'relati'],
  ['Sexualitate', 'sexual'],
];

export function articlesPage(list) {
  const body = `<div class="wrap page-head page-head-compact"><h1>Articole</h1><p>Gânduri, explicații și ghiduri practice despre emoții, relații și sănătate mintală. Le poți citi în ritmul tău, oricând ai nevoie.</p></div>
<div class="wrap">
<div class="article-tools">
<div class="search-row"><label for="cauta" class="sr-only">Caută în articole</label><input id="cauta" type="search" class="search" placeholder="Caută un articol" autocomplete="off"><p class="results-count" id="numar-articole" aria-live="polite"></p></div>
<div class="topic-filters" role="group" aria-label="Filtrează după temă"><button type="button" aria-pressed="true" data-q="">Toate</button>${TOPIC_FILTERS.map(([label, q]) => `<button type="button" aria-pressed="false" data-q="${q}">${esc(label)}</button>`).join('')}</div>
</div>
${MARK.listStart}
${listBlock(list)}
${MARK.listEnd}
<nav class="pagination" id="paginare" aria-label="Pagini cu articole" hidden></nav>
<p id="fara-rezultate" class="empty" hidden>Niciun articol nu se potrivește. Încearcă un alt cuvânt sau alege „Toate”.</p>
</div>`;
  return layout({ title: 'Articole | Adrian Bălan, psiholog Timișoara', description: 'Articole despre depresie, anxietate, ADHD, traumă, relații, identitate și sexualitate, scrise de psihologul Adrian Bălan.', path: '/articole', current: '/articole', body, alt: PAGES.articles });
}

export function aboutPage(lang = 'ro') {
  const en = lang === 'en';
  const A = en
    ? ABOUT_EN
    : {
        tags: ['CBT și psihoterapii experiențiale', 'Adolescenți și adulți', 'Abordare integrativă'],
        h1: 'Despre mine',
        lead: `Mă numesc Adrian Bălan și sunt ${SITE.role.toLowerCase()}, dedicat înțelegerii profunde a oamenilor și a modului în care aceștia se raportează la sine, la ceilalți și la lume.`,
        quote: QUOTE,
        who: 'Lucrez cu adolescenți și adulți care se confruntă cu depresie, anxietate, traume, sexualitate, relaționare și dificultăți de identitate.',
        orWhatsapp: 'sau scrie-mi pe WhatsApp',
        howH: 'Cum lucrez',
        how: [
          'Abordarea mea este integrativă, îmbinând elemente din terapia cognitiv-comportamentală (CBT) cu elemente din psihoterapii experiențiale, adaptată nevoilor și ritmului fiecărui pacient. În centrul practicii mele se află relația terapeutică autentică, bazată pe empatie, încredere și respect profund pentru experiența unică a fiecărui om.',
          'Cred într-un demers terapeutic care respectă diversitatea și individualitatea, indiferent de orientare, identitate de gen, istoric personal sau stil de viață. În cabinetul meu, creez un spațiu sigur, incluziv și lipsit de judecată, în care oricine poate explora, cu blândețe și curaj, propriile emoții, frici, dorințe și limite.',
        ],
        values: [
          ['heart', 'Relația terapeutică', 'Bazată pe empatie, încredere și respect profund pentru experiența fiecărui om.'],
          ['clock', 'Ritmul tău', 'Abordarea se adaptează nevoilor și ritmului fiecărui pacient, fără presiune.'],
          ['shield', 'Fără judecată', 'Indiferent de orientare, identitate de gen, istoric personal sau stil de viață.'],
        ],
        essenceH: 'În esență',
        essence: 'Misiunea mea este să ajut oamenii să se înțeleagă, să se accepte și să-și reconstruiască relația cu sine. Terapia nu este doar despre a „rezolva” o problemă, ci despre a descoperi o formă mai autentică de a trăi: cu sens, cu grijă și cu o mai mare libertate interioară.',
      };
  const body = `<section class="about-hero">
<div class="wrap about-hero-grid">
<div class="about-photo"><div class="arch">${cdnImg('/assets/img/adrian-balan.jpg', { sizes: '(max-width: 860px) 280px, 420px', alt: 'Adrian Bălan', eager: true, attrs: ' width="880" height="890"' })}</div><ul class="tags about-tags">${A.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
<div class="about-intro">
<h1>${esc(A.h1)}</h1>
<p class="lead">${esc(A.lead)}</p>
<figure class="about-quote"><blockquote>${esc(A.quote)}</blockquote></figure>
<p>${esc(A.who)}</p>
<div class="hero-actions about-actions"><a class="btn btn-primary" href="${contactPath(lang)}">${icon('message')} ${esc(ui(lang).contactMe)}</a><a class="quiet-link" href="${waLink(lang)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} ${esc(A.orWhatsapp)}</a></div>
</div>
</div>
</section>
<section class="section about-how" aria-labelledby="cum-lucrez">
<div class="wrap">
<div class="about-how-grid">
<div class="about-how-text">
<h2 id="cum-lucrez">${esc(A.howH)}</h2>
${A.how.map((p) => `<p>${esc(p)}</p>`).join('\n')}
</div>
<ul class="values">${A.values.map(([ic, h, d]) => `<li class="value"><span class="value-icon">${icon(ic)}</span><div><h3>${esc(h)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ul>
</div>
<aside class="essence-card" aria-labelledby="in-esenta"><h2 id="in-esenta">${esc(A.essenceH)}</h2><p>${esc(A.essence)}</p></aside>
</div>
</section>
${reviews(lang)}
<div class="wrap">${ctaBox(lang)}</div>`;
  return layout(en
    ? { title: ABOUT_EN.title, description: ABOUT_EN.description, path: '/en/about', current: '/en/about', body, lang, alt: PAGES.about }
    : { title: 'Despre mine | Adrian Bălan, psiholog Timișoara', description: 'Adrian Bălan, psiholog clinician în Timișoara. Abordare integrativă (CBT și psihoterapii experiențiale), într-un spațiu sigur, incluziv și lipsit de judecată.', path: '/despre', current: '/despre', body, alt: PAGES.about });
}

export function servicesPage(lang = 'ro') {
  const en = lang === 'en';
  // each service is a closed row (title, one line) that opens to the full details;
  // the English texts come from SERVICES_EN, in the same order, with the icons of SERVICES
  const list = SERVICES.map((s, i) => (en ? { ...s, ...SERVICES_EN[i], items: s.items.map((it, k) => [it[0], SERVICES_EN[i].items[k]]) } : s));
  const item = (it) => {
    const [ic, text] = Array.isArray(it) ? it : ['check', it];
    return `<li><span class="item-icon">${icon(ic)}</span><span>${esc(text)}</span></li>`;
  };
  const ask = en ? SERVICES_EN_PAGE.ask : 'Scrie-mi despre acest serviciu';
  const body = `<div class="wrap page-head page-head-compact">
<h1>${en ? SERVICES_EN_PAGE.h1 : 'Servicii'}</h1>
</div>
<div class="wrap">
<div class="services">
${list.map((s) => `<details class="service" id="${s.id}">
<summary><span class="svc-head"><h2>${esc(s.title)}</h2><span class="svc-summary">${esc(s.summary || '')}</span></span><span class="svc-toggle">${icon('chevronDown')}</span></summary>
<div class="service-body"><div class="svc-left"><p class="intro">${esc(s.intro)}</p>${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}</div><div class="svc-right"><ul class="checklist">${s.items.map(item).join('')}</ul><a class="btn btn-primary svc-book" href="${contactPath(lang)}?tema=${encodeURIComponent(s.title)}#programare">${icon('message')} ${esc(ask)}</a></div></div>
</details>`).join('\n')}
</div>
${ctaBox(lang)}
</div>`;
  return layout(en
    ? { title: SERVICES_EN_PAGE.title, description: SERVICES_EN_PAGE.description, path: '/en/services', current: '/en/services', body, lang, alt: PAGES.services }
    : { title: 'Servicii | Adrian Bălan, psiholog Timișoara', description: 'Terapie pentru depresie, anxietate, ADHD și traumă, evaluări psihologice, consiliere pentru afirmarea identității, psihoeducație și intervenție în criză, în Timișoara.', path: '/servicii', current: '/servicii', body, alt: PAGES.services });
}

export function contactPage(lang = 'ro') {
  const en = lang === 'en';
  // Google's final embed address (the short /maps?output=embed form answers with a redirect first)
  const mapSrc = `https://www.google.com/maps/embed?origin=mfe&amp;pb=!1m3!2m1!1s${encodeURIComponent(SITE.mapsQuery).replace(/%20/g, '+')}!6i16`;
  const mapTitle = en ? CONTACT_EN.mapTitle : 'Harta: cabinetul de pe strada Aristide Demetriade 1/3, Timișoara';
  // touch screens: a light cover over the map, so a finger scrolling the page doesn't get caught by it;
  // one tap removes it (main.js)
  const body = `<h1 class="sr-only">${en ? CONTACT_EN.h1 : 'Contact și programări'}</h1>
<div class="wrap contact-grid"><div class="contact-side">${contactInfo(lang)}<div class="map contact-map"><iframe src="${mapSrc}" title="${esc(mapTitle)}" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><button type="button" class="map-shield">${icon('map')} ${esc(ui(lang).mapShield)}</button></div></div>
${bookingForm(lang)}</div>`;
  const head = `<link rel="preconnect" href="https://www.google.com">
<link rel="preconnect" href="https://maps.gstatic.com" crossorigin>
<link rel="preconnect" href="https://maps.googleapis.com" crossorigin>`;
  return layout(en
    ? { title: CONTACT_EN.title, description: CONTACT_EN.description, path: '/en/contact', current: '/en/contact', body, head, lang, alt: PAGES.contact, fabs: false }
    : { title: 'Contact și programări | Adrian Bălan, psiholog Timișoara', description: 'Contact și programări la 0720 754 920, telefonic, pe WhatsApp sau prin formular. Cabinet pe strada Aristide Demetriade nr. 1/3, Timișoara.', path: '/contact', current: '/contact', body, head, alt: PAGES.contact, fabs: false });
}

// Confidențialitate: ce date ajung unde (site, WhatsApp, servicii externe) și drepturile din GDPR
export function privacyPage(lang = 'ro') {
  if (lang === 'en') {
    const P = PRIVACY_EN;
    const html = P.body.replace(/\{tel\}/g, SITE.phoneTel).replace(/\{phone\}/g, esc(SITE.phoneDisplay)).replace(/\{wa\}/g, SITE.whatsapp);
    const body = `<div class="wrap page-head"><h1>${esc(P.h1)}</h1><p>${esc(P.lead)}</p></div>
<div class="wrap"><div class="prose prose-plain">
${html}
</div></div>`;
    return layout({ title: P.title, description: P.description, path: '/en/privacy', body, lang, alt: PAGES.privacy });
  }
  const body = `<div class="wrap page-head"><h1>Confidențialitate</h1><p>Cum sunt tratate informațiile tale, atât pe acest site, cât și în cabinet.</p></div>
<div class="wrap"><div class="prose prose-plain">
<h2>Ce discutăm rămâne între noi</h2>
<p>Tot ce discuți în ședințe este confidențial. Ca psiholog, am obligația legală și deontologică de a păstra secretul profesional. Excepțiile sunt doar cele prevăzute de lege, de exemplu atunci când există un risc grav și iminent pentru viața ta sau a altcuiva.</p>
<h2>Ce date colectează site-ul</h2>
<p>Site-ul nu folosește cookie-uri, reclame sau servicii de urmărire ale altor companii și nu are conturi de utilizator.</p>
<p>Pentru a ști ce articole sunt utile, site-ul numără vizitele în mod anonim: ce pagină a fost deschisă, de pe ce tip de dispozitiv, de unde a venit vizita (de exemplu Google) și câteva clickuri (de exemplu pe butonul de WhatsApp). Adresa IP nu este salvată. Vizitatorii unici sunt numărați printr-un cod care se schimbă în fiecare zi, așa că nu pot fi recunoscuți de la o zi la alta și nici identificați. Datele sunt păstrate cel mult 13 luni.</p>
<p>Formularul de contact nu trimite nimic pe un server: ce completezi este pus într-un mesaj pe care îl trimiți tu, din aplicația WhatsApp. Mesajele de pe WhatsApp sunt criptate end-to-end.</p>
<p>Setările din meniul de accesibilitate (limba, modul întunecat, mărimea textului și altele) se păstrează doar în browserul tău.</p>
<h2>Datele pe care mi le trimiți</h2>
<p>Numele, numărul de telefon și ce îmi scrii prin telefon sau WhatsApp le folosesc doar ca să îți răspund și să stabilim programarea. Nu le vând și nu le transmit altor persoane.</p>
<h2>Servicii externe</h2>
<ul>
<li><strong>Găzduirea</strong> site-ului este asigurată de Vercel. Ca orice server, poate înregistra date tehnice (de exemplu adresa IP și tipul de browser), necesare pentru funcționare și securitate.</li>
<li><strong>Statisticile anonime</strong> de vizitare sunt stocate la Upstash, într-un centru de date din Uniunea Europeană (Frankfurt).</li>
<li><strong>Harta</strong> de pe pagina Contact este oferită de Google Maps. Când se încarcă, Google poate folosi propriile cookie-uri.</li>
<li><strong>Butoanele de distribuire</strong> ale articolelor deschid WhatsApp sau Facebook doar dacă le apeși.</li>
</ul>
<h2>Drepturile tale</h2>
<p>Conform Regulamentului general privind protecția datelor (GDPR), ai dreptul să ceri acces la datele tale, corectarea sau ștergerea lor, restricționarea prelucrării, să te opui prelucrării și să le primești într-un format portabil. Dacă ai o nemulțumire, te poți adresa Autorității Naționale de Supraveghere a Prelucrării Datelor cu Caracter Personal (<a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">dataprotection.ro</a>).</p>
<p>Pentru orice întrebare sau cerere legată de datele tale, sună-mă la <a href="tel:${SITE.phoneTel}">${esc(SITE.phoneDisplay)}</a> sau scrie-mi pe <a href="${SITE.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
</div></div>`;
  return layout({ title: 'Confidențialitate | Adrian Bălan, psiholog Timișoara', description: 'Cum sunt tratate datele tale pe site și în cabinet: secret profesional, fără cookie-uri, statistici anonime, drepturile tale conform GDPR.', path: '/confidentialitate', body, alt: PAGES.privacy });
}

export function notFoundPage() {
  return layout({
    title: 'Pagina nu există | Adrian Bălan, psiholog Timișoara',
    description: 'Pagina căutată nu există.',
    path: '/404',
    noindex: true,
    body: '<div class="wrap page-head"><h1>Pagina nu există</h1><p>Linkul poate fi greșit sau articolul a fost mutat. Poți merge la <a class="text-link" href="/articole">articole</a> sau la <a class="text-link" href="/">pagina principală</a>.</p><p lang="en">This page does not exist. Go to the <a class="text-link" href="/en">English home page</a>.</p></div>',
  });
}
