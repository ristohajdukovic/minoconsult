// Only confirmed services receive Service nodes; leave unconfirmed services off until the client confirms them.
export const schemaServices = Object.freeze({
  '/buchhaltung-wien': Object.freeze({ name: 'Buchhaltung' }),
  '/hr/knjigovodstvo-bec': Object.freeze({ name: 'Knjigovodstvo' }),
  '/steuerberatung-wien': Object.freeze({ name: 'Steuerberatung' }),
  '/hr/porezni-savjetnik-bec': Object.freeze({ name: 'Porezno savjetovanje' }),
});
