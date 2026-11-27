// Jedno miejsce na dane firmy. Wszystko, co oznaczone TODO, uzupełnij przed publikacją.
// Nazwa, adres i telefon (NAP) muszą być identyczne jak w Profilu Firmy w Google.

export const site = {
  url: 'https://wuko-hydraulik.pl',
  // TODO: wpisz dokładnie taką nazwę, jaka jest w Profilu Firmy w Google
  name: 'WUKO Hydraulik Kalisz',
  tagline: 'Pogotowie kanalizacyjne i hydrauliczne 24/7',
  // TODO: pełna nazwa działalności i NIP (stopka, polityka prywatności, schema)
  legalName: '',
  nip: '',
  // Imię fachowca pojawia się w opiniach klientów – buduje zaufanie
  owner: 'Krzysztof', // TODO: potwierdź / dopisz nazwisko, jeśli chce je pokazać

  phones: {
    main: { display: '793 149 951', tel: '+48793149951', label: 'Hydraulik i WUKO, całą dobę' },
    second: { display: '793 301 330', tel: '+48793301330', label: 'Udrażnianie WUKO' },
  },
  email: '', // TODO: adres e-mail firmy (jeśli ma być widoczny)

  address: {
    street: 'Pułaskiego 31',
    postalCode: '62-800',
    city: 'Kalisz',
    region: 'wielkopolskie',
    country: 'PL',
  },
  // TODO: współrzędne pinezki z Google Maps (prawy klik na pinezce → skopiuj liczby)
  geo: { lat: 51.75713, lng: 18.089518 } as null | { lat: number; lng: number },

  mapsUrl: 'https://goo.gl/maps/jT5fXWRQ28MzUkF39',
  // Wizytówka w Mapach Google (place_id). Ten sam identyfikator jest w linku do wystawiania opinii.
  googlePlaceId: 'ChIJixWtZLLHGkcR9WcnbhSLkOA',
  googleProfileUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJixWtZLLHGkcR9WcnbhSLkOA',
  // Krótki link do wystawienia opinii (przekierowanie w public/_redirects) – do SMS-ów i kodu QR
  reviewPath: '/opinia/',
  // TODO: Facebook, Oferteo, Fixly itd. – każdy profil z tym samym NAP wzmacnia lokalną widoczność
  sameAs: [] as string[],

  hours: 'Całą dobę, 7 dni w tygodniu',

  areas: ['Kalisz', 'Ostrów Wielkopolski'],
  // TODO: dopisz miejscowości, do których faktycznie jeździcie (tylko prawdziwe!)
  nearbyTowns: [] as string[],

  // Zdjęcia realizacji: src/assets/realizacje/ + opisy w src/data/photos.ts
};

export type Site = typeof site;
