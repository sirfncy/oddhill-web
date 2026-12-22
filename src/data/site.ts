export const nav = [
  { label: 'Tjänster', href: '/tjanster' },
  { label: 'Process', href: '/process' },
  { label: 'Cases', href: '/cases' },
  { label: 'Om oss', href: '/om-oss' },
  { label: 'Kontakt', href: '/kontakta-oss' },
];

export const secondaryNav = [
  { label: 'Karriär', href: 'https://karriar.oddhill.se/' },
  { label: 'Artiklar', href: '/artiklar' },
  { label: 'LIA-praktik', href: '/lia' },
];

export const company = {
  name: 'Odd Hill',
  street: 'Humlegatan 4',
  postalCode: '211 27',
  city: 'Malmö',
  email: 'info@oddhill.se',
  linkedin: 'https://www.linkedin.com/company/odd-hill/',
  instagram: 'https://www.instagram.com/oddhill.se',
  facebook: 'https://www.facebook.com/oddhill/',
};

/** Så många år har Odd Hill funnits. Räknas ut när sajten byggs. */
export const years = new Date().getFullYear() - 2009;

/** Visar Google Search Console att sajten är er. */
export const searchConsole = 'xzjfs73p3W7hZUKGhGHwAp2KFYBBnaWpkTxdmS8KBdI';

/** Mätning. Laddas bara på den riktiga sajten, och bara om besökaren har sagt ja. */
export const tracking = { host: 'oddhill.se', google: 'G-FNRLXKCGW0', linkedin: '9815722' };

export const contact = {
  name: 'Eva Kronfält Thorvinger',
  firstName: 'Eva',
  title: 'VD',
  email: 'eva.kronfalt@oddhill.se',
  phone: '+46704357997',
};
