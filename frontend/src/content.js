/*
  ALL the text, prices and contacts of the website live in this file.

  - Text between quotes can be changed freely.
  - ASK_ME marks information that is still missing. Visitors never see it:
    the line stays hidden until you replace ASK_ME with your text in quotes.
  - To add French later: copy the whole `en` block, name it `fr`, translate it,
    add it to `languages`, then set `language` to 'fr'.
*/

export const ASK_ME = '[ASK ME]';
export const isMissing = (v) => v === null || v === undefined || v === '' || String(v).includes(ASK_ME);

export const contact = {
  whatsapp: '213559250196', // international format, no + and no leading 0
  instagram: 'redcat_3345',
  email: 'sinooosf@gmail.com',
};

// Numbers only, for example: setup: 100, monthly: 20. While they are null, no price is shown.
export const prices = {
  dineIn: { USD: { setup: null, monthly: null }, DZD: { setup: null, monthly: null } },
  online: { USD: { setup: null, monthly: null }, DZD: { setup: null, monthly: null } },
};

const en = {
  lang: 'en',
  dir: 'ltr',

  seo: {
    url: 'https://redcat-eta.vercel.app',
    title: 'Redcat: one smarter system for your restaurant',
    description: 'QR table ordering and online orders, managed from one kitchen dashboard. Get a free demo with your own menu.',
  },

  nav: {
    links: [
      { label: 'Features', id: 'features' },
      { label: 'How it works', id: 'how' },
      { label: 'Pricing', id: 'pricing' },
      { label: 'FAQ', id: 'faq' },
    ],
    open: 'Open menu',
    close: 'Close menu',
  },

  cta: 'Get a free demo',

  hero: {
    line1: 'Your restaurant.',
    line2: 'One smarter system.',
    text: 'QR table ordering and online orders, managed from one kitchen dashboard.',
    secondary: 'See how it works',
  },

  // The numbers inside the two dashboards are made-up examples.
  exampleNote: 'Example data',
  sidebar: ['Dashboard', 'Orders', 'Menu', 'Tables', 'Analytics', 'Settings'],
  kitchen: {
    label: 'Example of the Redcat kitchen dashboard with recent orders',
    title: 'Dashboard',
    live: 'Live',
    stats: [
      { label: 'Total orders', value: '12' },
      { label: 'Dine-in', value: '8' },
      { label: 'Delivery', value: '4' },
      { label: 'Sales today', value: '$632' },
    ],
    recent: 'Recent orders',
    orders: [
      { id: '#1042', place: 'Table 7', time: '2 min ago', status: 'Preparing' },
      { id: '#1041', place: 'Delivery', time: '3 min ago', status: 'On the way' },
      { id: '#1040', place: 'Table 3', time: '5 min ago', status: 'Served' },
    ],
  },
  analytics: {
    label: 'Example of the Redcat analytics screen with sales and top dishes',
    title: 'Analytics',
    period: 'This week',
    stats: [
      { label: 'Total sales', value: '$2,840' },
      { label: 'Total orders', value: '186' },
      { label: 'Average order', value: '$15.27' }, // 2,840 / 186
    ],
    chart: 'Sales performance',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    top: 'Top dishes',
    dishes: [
      { id: 'burger', name: 'Burger', share: '42%' },
      { id: 'sushi', name: 'Sushi', share: '35%' },
      { id: 'pizza', name: 'Pizza', share: '23%' },
    ],
  },

  how: {
    title: 'From the table to',
    titleRed: 'the kitchen',
    text: 'A seamless journey for every order.',
    addToCart: 'Add to cart',
    steps: [
      { id: 'scan', title: 'Scan', text: 'Scan the QR code on your table.' },
      { id: 'order', title: 'Order', text: 'Choose your dishes from your phone.' },
      { id: 'prepare', title: 'Prepare', text: 'Your kitchen gets the order instantly.' },
      { id: 'serve', title: 'Serve', text: 'Deliver the best experience.' },
    ],
  },

  features: {
    notes: {
      title: 'Guest dish notes',
      text: 'Let your guests add special requests or notes for their dishes.',
      field: 'Special instructions',
      example: 'Less salt please',
      button: 'Add note',
    },
    tables: {
      title: 'Table status management',
      text: 'Track table status in real time and manage your dining room.',
      items: [
        { name: 'Table 1', status: 'Dining', color: '#2e9e5b' },
        { name: 'Table 2', status: 'Ready', color: '#e88a1a' },
        { name: 'Table 3', status: 'Occupied', color: '#c8102e' },
        { name: 'Table 4', status: 'Available', color: '#a39a96' },
      ],
    },
  },

  dashboard: {
    line1: 'One dashboard.',
    line2: 'Total control.',
    text: 'Manage your menu, track orders, and monitor your restaurant’s performance, all in one place.',
    list: ['Edit menu and prices', 'Track orders and earnings', 'Manage tables'],
  },

  pricing: {
    title: 'Restaurant package',
    text: 'Choose the perfect plan for your business.',
    currency: 'Currency',
    setup: 'setup',
    monthly: 'per month',
    button: 'Get a quote',
    message: (name, currency) => `Hi Redcat! Can I get a quote for ${name}, in ${currency}?`,
    orderNow: 'Order now',
    cards: [
      { id: 'dineIn', title: 'Dine-in', text: 'Let your guests order directly from their table with QR codes.' },
      { id: 'online', title: 'Online ordering', text: 'Accept online orders from anywhere, anytime.' },
    ],
  },

  faq: {
    title: 'Good to know',
    // a question stays hidden while its answer is ASK_ME
    items: [
      { q: 'Do I have to replace my current cash system?', a: 'No, Redcat runs on its own screen next to it.' },
      { q: 'Do customers need to install an app?', a: 'No, the menu opens in the browser.' },
      { q: 'What do I need?', a: 'Internet, a screen or tablet in the kitchen, and printed QR codes.' },
      { q: 'How long does setup take?', a: ASK_ME },
    ],
  },

  final: {
    line1: 'Let’s put your menu',
    line2: 'on the table.',
    text: 'Get a free demo and see Redcat in action.',
  },

  // The window that opens from every "Get a free demo" button
  demo: {
    title: 'Get a free demo with your menu',
    text: 'Ready in 48 hours. WhatsApp opens with your message written, and you attach your menu and logo in the chat.',
    close: 'Close',
    fields: {
      restaurant: { label: 'Restaurant name', error: 'Write your restaurant’s name.' },
      city: { label: 'City', error: 'Write your city.' },
      phone: { label: 'WhatsApp number', error: 'Write a phone number with at least 8 digits.' },
    },
    button: 'Send on WhatsApp',
    instagram: 'Or send us a DM on Instagram',
    message: ({ restaurant, city, phone }) =>
      `Hi Redcat! I would like a free demo with my menu.\n\nRestaurant: ${restaurant}\nCity: ${city}\nWhatsApp: ${phone}\n\nI will attach my menu and my logo here in this chat.`,
  },

  footer: {
    email: 'Email',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    contact: 'Contact us',
    message: 'Hi Redcat! I have a question about your restaurant ordering system.',
    copyright: '© 2027 Redcat. All rights reserved.',
  },
};

const languages = { en };
const language = 'en';

export default languages[language];
