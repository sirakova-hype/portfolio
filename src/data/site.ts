// Main info about you. Edit the text between the quotes.
export const site = {
  name: 'Mihaela Sirakova',
  role: 'Product & Web Designer',
  intro: 'I design websites and digital products that turn complex offers into clear next steps.',
  location: 'Sofia, Bulgaria',
  // Email and phone are stored scrambled and put together only when a visitor clicks,
  // so bots reading the page source or this public repo can't harvest them.
  // To change one: node scripts/encode-contact.mjs "<new value>" and paste the result here.
  contact: { key: 'sirakova', email: 'BBwCWAMCAB8OMwABAAAAAAAATxcDDgAaAB4=', phone: 'WlFKWkZZTlhTWEdaWA==' },
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mihaela-sirakova/' },
  ],
};
