// Tutti i dati della barberia in un unico posto.
// I campi segnati DA CONFERMARE vanno verificati con Kevin.

export const shop = {
  name: 'Temple Barbershop',
  city: 'Rivoli',
  tagline: 'Il tuo taglio, senza attese.',
  subtitle:
    'Temple Barbershop, Rivoli. Prenota in un minuto, scegli giorno e orario: ti ricordiamo noi l’appuntamento su WhatsApp.',

  // Link alla pagina di prenotazione di Pronto (DA CONFERMARE quando Pronto è online)
  bookingUrl: 'https://temple.milk-studio.it/book/temple-barbershop-rivoli',

  address: {
    street: 'Corso XXV Aprile 12/8',
    cap: '10098',
    city: 'Rivoli (TO)',
  },
  mapsQuery: 'Temple Barbershop, Corso XXV Aprile 12, Rivoli',
  whatsapp: '393713885446',
  phoneDisplay: '+39 371 388 5446',
  instagram: 'https://www.instagram.com/templebarbershop_rivoli/',
  instagramHandle: '@templebarbershop_rivoli',

  // Recensioni Google: dati reali dalla scheda (aggiornare nel tempo)
  google: {
    rating: '5,0',
    count: 10,
    reviewsUrl: 'https://g.page/r/CQqKEEENrlnSEBM/review',
  },

  // DA CONFERMARE con Kevin
  hours: [
    { days: 'Martedì – Venerdì', time: '9:00 – 19:30' },
    { days: 'Sabato', time: '9:00 – 18:00' },
    { days: 'Domenica – Lunedì', time: 'Chiuso' },
  ],

  // DA CONFERMARE con Kevin: nomi, durate e prezzi sono di esempio
  services: [
    { name: 'Taglio', desc: 'Sforbiciata e rifinitura su misura.', duration: '30 min', price: '18 €' },
    { name: 'Taglio e barba', desc: 'Il pacchetto completo.', duration: '45 min', price: '25 €' },
    { name: 'Barba', desc: 'Rifinitura, contorni e panno caldo.', duration: '20 min', price: '10 €' },
    { name: 'Sfumatura', desc: 'Fade preciso, dal basso o alto.', duration: '30 min', price: '20 €' },
  ],

  team: [
    {
      name: 'Kevin',
      role: 'Fondatore',
      bio: 'Ogni taglio è fatto su misura, con calma e attenzione al dettaglio.', // DA CONFERMARE
    },
  ],
} as const

export const waLink = `https://wa.me/${shop.whatsapp}`
