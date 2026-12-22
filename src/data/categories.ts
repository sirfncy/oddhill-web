/** Artikelkategorierna. Nyckeln är adressen och det som skrivs i artiklarnas `categories`. */
export const categories = {
  teknologi: 'Teknologi',
  'projektledning-strategi': 'Projektledning/strategi',
  'design-ux-ui': 'Design/UX/UI',
  tillganglighet: 'Tillgänglighet',
  ovrigt: 'Övrigt',
  insikter: 'Insikter',
};
export type Category = keyof typeof categories;
