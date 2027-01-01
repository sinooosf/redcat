/*
  ALL the text, prices, contacts and reviews of the website live in this file.

  - Text between quotes can be changed freely.
  - ASK_ME marks information that is still missing. The website never shows
    "[ASK ME]" to visitors: it hides the line, or shows a neutral sentence.
    Replace ASK_ME with your real text in quotes, for example: '3 days'.
  - To add French later: copy the whole `en` block, name it `fr`, translate it,
    add it to `languages`, then set `language` to 'fr'.
*/

export const ASK_ME = '[ASK ME]';
export const isMissing = (v) => v === null || v === undefined || v === '' || String(v).includes(ASK_ME);

// Shared by every language
export const contact = {
  whatsapp: '213559250196', // international format, no + and no leading 0
  whatsappLabel: '+213 559 250 196',
  instagram: 'redcat_3345',
  email: 'sinooosf@gmail.com',
};

// Numbers only, for example: setup: 100, monthly: 20. null shows "Get a quote".
export const prices = {
  dineIn: { USD: { setup: null, monthly: null }, DZD: { setup: null, monthly: null } },
  both: { USD: { setup: null, monthly: null }, DZD: { setup: null, monthly: null } },
  complete: { USD: { setup: null, monthly: null }, DZD: { setup: null, monthly: null } },
};

// Real reviews only. The section stays hidden while this list is empty.
// Example: { quote: 'What they said', name: 'Full name', restaurant: 'Restaurant, City' }
export const reviews = [];

// Put the files in the `public` folder, then write their names here, for example '/demo.mp4'.
export const video = { src: null, poster: null, captions: null };

const en = {
  lang: 'en',
  dir: 'ltr',

  seo: {
    url: 'https://redcat-eta.vercel.app',
    title: 'Redcat: QR table ordering and online ordering for restaurants',
    description: 'QR table ordering and online ordering for restaurants, with every order in one dashboard. Get a free demo with your own menu.',
  },

  nav: {
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Features', href: '#features' },
      { label: 'Offers', href: '#offers' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Get free demo',
    open: 'Open menu',
    close: 'Close menu',
  },

  hero: {
    line1: 'Two channels.',
    line2: 'One kitchen.',
    text: 'QR table ordering and online ordering for restaurants, with every order in one dashboard.',
    primary: 'Get my free demo',
    secondary: 'Watch how it works',
  },

  miniDemo: {
    label: 'Try it: order a dish and see it arrive in the kitchen',
    restaurant: 'Demo Bistro',
    table: 'Table 4',
    hint: 'Tap a dish to order it',
    add: 'Order',
    dishes: [
      { id: 'burger', name: 'Smash burger' },
      { id: 'pizza', name: 'Margherita' },
      { id: 'sushi', name: 'Salmon sushi' },
    ],
    kitchen: 'Kitchen screen',
    waiting: 'Your order will land here',
    delivery: { place: 'Delivery', item: 'Margherita', phone: '0500 00 00 00' },
    other: { place: 'Table 2', item: 'Salmon sushi' },
    // what the kitchen taps next, and what the customer then reads on the phone
    steps: [
      { status: 'New', action: 'Start cooking', customer: 'Your order is in the kitchen' },
      { status: 'Preparing', action: 'Almost ready', customer: 'Your order is being prepared' },
      { status: 'Almost ready', action: 'Done', customer: 'Your order is almost ready' },
    ],
    notification: { title: 'New online order', text: 'Phone number and location included' },
    qr: 'Scan to order',
  },

  offer: {
    title: 'Every order ends up in the same place',
    text: 'Guests order from their table or from home. Your kitchen only watches one screen.',
    cards: [
      { id: 'table', title: 'At the table', text: 'Each table has a QR code. It opens the menu on the customer’s phone, and the order arrives with the table number.', order: 'Table 4', detail: 'Smash burger' },
      { id: 'online', title: 'Online', text: 'Share one delivery link. Orders arrive with the customer’s phone number and location.', order: 'Delivery', detail: 'Margherita' },
    ],
    dashboard: 'One dashboard',
    dashboardText: 'Tables, menu editing, orders and weekly earnings.',
    example: 'Example data',
    orderNow: 'Order now',
  },

  // The picture of the kitchen dashboard. Its numbers are made-up examples.
  sidebar: ['Dashboard', 'Orders', 'Menu', 'Tables', 'Analytics', 'Settings'],
  kitchen: {
    label: 'Example of the Redcat dashboard, with table and delivery orders together',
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
      { id: '#1042', place: 'Table 4', time: '2 min ago', status: 'Preparing' },
      { id: '#1041', place: 'Delivery', time: '3 min ago', status: 'On the way' },
      { id: '#1040', place: 'Table 2', time: '5 min ago', status: 'Served' },
    ],
  },

  how: {
    addToCart: 'Add to cart',
    title: 'From the table to the kitchen in four steps',
    text: 'No app to install, and nothing new for your guests to learn.',
    steps: [
      { id: 'scan', title: 'Scan', text: 'The guest scans the QR code on the table. The menu opens in the browser.' },
      { id: 'order', title: 'Order', text: 'They choose their dishes and send the order from their phone.' },
      { id: 'kitchen', title: 'Kitchen receives it', text: 'The order shows on the kitchen screen with the table number.' },
      { id: 'track', title: 'Customer tracks it', text: 'They follow the order, and can edit it until it is almost ready.' },
    ],
  },

  video: {
    title: 'See it in under a minute',
    text: 'A real screen recording of Redcat, from the scan to the kitchen.',
    play: 'Play the video',
    placeholder: 'The video is coming soon',
    placeholderText: 'Until then, ask for a free demo and try Redcat with your own menu.',
    captions: 'English',
  },

  features: {
    title: 'Everything inside one app',
    text: 'Tap a card to see it on the phone.',
    example: 'Example screen',
    // image: null shows the drawn example. To use your own screenshot, put it in
    // the `public` folder and write its name, for example image: '/tracking.webp'
    items: [
      { id: 'tracking', title: 'Order tracking and editing', text: 'Guests follow their order, and can change it until the kitchen marks it “almost ready”.', image: null },
      { id: 'chatbot', title: 'A chatbot in 3 languages', text: 'It answers your customers’ questions, so your staff can stay with the tables.', image: null },
      { id: 'waiter-call', title: 'Call waiter button', text: 'Guests ask for a waiter from their phone, without waving across the room.', image: null },
      { id: 'notes', title: 'A note on each dish', text: 'Guests write what they want changed, and the kitchen reads it with the order.', image: null },
      { id: 'tables', title: 'Table status', text: 'Mark a table as being cleaned or out of service.', image: null },
      { id: 'reports', title: 'Reports and best sellers', text: 'Choose the dates, then see your report and which dishes sell the most.', image: null },
      { id: 'waiter-order', title: 'Waiters can order too', text: 'If a guest prefers to talk, the waiter places the order for the table.', image: null },
      { id: 'weak-internet', title: 'Keeps working on weak internet', text: 'A poor connection does not stop the service.', image: null },
    ],
  },

  demo: {
    title: 'We build a demo with your menu in 48 hours. Free.',
    text: 'Fill in three details. WhatsApp opens with your message ready, and you attach your menu and logo in the chat.',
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

  offers: {
    title: 'Pick what your restaurant needs',
    text: 'Start with the tables, add online orders when you are ready.',
    currency: 'Currency',
    setup: 'Setup',
    monthly: 'Monthly',
    quote: 'Get a quote',
    button: 'Get free demo',
    quoteMessage: (name, currency) => `Hi Redcat! Can I get a quote for the “${name}” offer, in ${currency}?`,
    cards: [
      { id: 'dineIn', name: 'Dine-in', text: 'For orders at the table.', includes: ['QR menus', 'Kitchen screen', 'Order tracking', 'Menu editing'] },
      { id: 'both', name: 'Dine-in + online', text: 'For orders at the table and from home.', badge: 'Recommended', recommended: true, includes: ['Everything in Dine-in', 'Delivery link', 'Full dashboard'] },
      {
        id: 'complete', name: 'Complete', text: 'For restaurants that want it all.',
        includes: ['Everything in Dine-in + online', 'Chatbot in 3 languages', 'Call waiter button', 'Note on each dish', 'Table cleaning and out-of-service status', 'Date reports and best sellers', 'Waiter places the order', 'Keeps working on weak internet'],
      },
    ],
  },

  founding: {
    title: 'Be one of our first 5 restaurants',
    discount: ASK_ME, // for example: '50% off the setup price'
    withDiscount: (discount) => `${discount}, in return for your honest feedback.`,
    withoutDiscount: 'Ask us about the founding offer, in return for your honest feedback.',
    button: 'Ask about the founding offer',
    message: 'Hi Redcat! I would like to be one of your first 5 restaurants. What is the founding offer?',
  },

  reviews: { title: 'What restaurants say' },

  faq: {
    title: 'Questions owners ask',
    // a question stays hidden while its answer is ASK_ME
    items: [
      { q: 'Do I have to replace my current cash system?', a: 'No, Redcat runs on its own screen next to it.' },
      { q: 'Do customers need to install an app?', a: 'No, the menu opens in the browser.' },
      { q: 'What do I need?', a: 'Internet, a screen or tablet in the kitchen, and printed QR codes.' },
      { q: 'How long does setup take?', a: ASK_ME },
    ],
  },

  footer: {
    title: 'Let’s put your menu on the table',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    email: 'Email',
    message: 'Hi Redcat! I have a question about your restaurant ordering system.',
    copyright: '© 2027 Redcat. All rights reserved.',
  },
};

const languages = { en };
const language = 'en';

export default languages[language];
