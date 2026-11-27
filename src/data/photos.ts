// Zdjęcia realizacji pogrupowane według usług.
// Pliki leżą w src/assets/realizacje/. Opis (alt) czytają Google, czytniki ekranu i modele AI,
// więc piszemy konkretnie: co zostało zrobione i jaką metodą. Bez wymyślania miejscowości.
// Nowe zdjęcie: wrzuć plik do folderu i dopisz go do właściwej grupy poniżej.

// pos: który fragment zdjęcia pokazać w kadrze 4:3 (CSS object-position), domyślnie środek
export type Photo = { file: string; alt: string; pos?: string };
export type PhotoGroup = { id: string; title: string; text: string; link?: { href: string; label: string }; photos: Photo[] };

export const photoGroups: PhotoGroup[] = [
  {
    id: 'udraznianie',
    title: 'Udrażnianie kanalizacji',
    text: 'Zatory z chusteczek nawilżanych, tłuszczu i osadu usuwamy spiralą elektryczną albo metodą WUKO. Przed pracą zabezpieczamy podłogę folią.',
    link: { href: '/uslugi/udraznianie-rur-spirala/', label: 'Udrażnianie rur spiralą' },
    photos: [
      { file: 'udraznianie-zlew-spirala.jpg', pos: 'center 38%', alt: 'Udrażnianie odpływu zlewu spiralą elektryczną, podłoga zabezpieczona folią' },
      { file: 'zator-chusteczki-toaleta.jpg', pos: 'center 40%', alt: 'Zator z chusteczek nawilżanych wyciągnięty spiralą z toalety' },
      { file: 'zator-z-pionu-kanalizacyjnego.jpg', pos: 'center 55%', alt: 'Zator ze szmat i osadu wyciągnięty spiralą z rury kanalizacyjnej' },
      { file: 'tluszcz-na-spirali.jpg', pos: 'center 45%', alt: 'Końcówka spirali oblepiona tłuszczem wyciągniętym z odpływu' },
      { file: 'osad-tluszczu-spirala.jpg', alt: 'Spirala z osadem tłuszczu usuniętym z rury kanalizacyjnej' },
    ],
  },
  {
    id: 'zadymianie',
    title: 'Zadymianie kanalizacji',
    text: 'Do instalacji wpuszczamy dym. Wydobywa się tam, gdzie rura albo studzienka jest nieszczelna, więc od razu widać miejsce przecieku lub źródło przykrego zapachu.',
    link: { href: '/uslugi/inspekcja-kamera/', label: 'Diagnostyka kanalizacji' },
    photos: [
      { file: 'zadymianie-kanalizacji-rura.jpg', pos: 'center 40%', alt: 'Zadymianie kanalizacji: dym wpuszczony do instalacji przez rurę' },
      { file: 'zadymianie-kanalizacji-studzienki.jpg', pos: 'center 12%', alt: 'Dym wydobywający się z nieszczelnych pokryw studzienek na posesji' },
    ],
  },
  {
    id: 'gaz',
    title: 'Usuwanie nieszczelności instalacji gazowej',
    text: 'Nieszczelność lokalizujemy detektorem gazu i wymieniamy uszkodzony element instalacji.',
    link: { href: '/uslugi/instalacje-wod-kan-gaz-co/', label: 'Instalacje gazowe' },
    photos: [
      { file: 'detektor-gazu-pomiar.jpg', alt: 'Detektor gazu wskazuje nieszczelność instalacji gazowej' },
      { file: 'filtr-gazu-zdemontowany.jpg', alt: 'Zdemontowany filtr gazu z nieszczelnym połączeniem' },
      { file: 'filtr-gazu-po-wymianie.jpg', alt: 'Filtr gazu przy kotle po usunięciu nieszczelności' },
    ],
  },
  {
    id: 'kotly',
    title: 'Serwis kotłów gazowych',
    text: 'Czyszczenie i przeglądy kotłów gazowych. Na zdjęciach ten sam element przed czyszczeniem i po nim.',
    link: { href: '/uslugi/instalacje-wod-kan-gaz-co/', label: 'Instalacje i serwis' },
    photos: [
      { file: 'kociol-gazowy-przed-czyszczeniem.jpg', alt: 'Element kotła gazowego przed czyszczeniem' },
      { file: 'kociol-gazowy-po-czyszczeniu.jpg', alt: 'Ten sam element kotła gazowego po czyszczeniu' },
    ],
  },
  {
    id: 'serwis',
    title: 'Serwis i wymiana elementów instalacji',
    text: 'Wymieniamy zużyte zawory bezpieczeństwa, naczynia przeponowe i armaturę w kotłowniach i domowych instalacjach.',
    link: { href: '/uslugi/instalacje-wod-kan-gaz-co/', label: 'Instalacje wodne, gazowe, CO' },
    photos: [
      { file: 'naczynie-przeponowe-przed.jpg', alt: 'Stare naczynie przeponowe i zawór bezpieczeństwa przed wymianą' },
      { file: 'naczynie-przeponowe-po.jpg', alt: 'Nowe naczynie przeponowe z manometrem po wymianie' },
      { file: 'zawor-bezpieczenstwa-stary.jpg', alt: 'Skorodowany zawór bezpieczeństwa przed wymianą' },
      { file: 'zawor-bezpieczenstwa-nowy.jpg', alt: 'Nowy zawór bezpieczeństwa zamontowany na rozdzielaczu' },
      { file: 'podlaczenie-naczynia-przeponowego.jpg', alt: 'Nowe podłączenie naczynia przeponowego' },
    ],
  },
];

// Wybór na stronę główną (kolejność = kolejność na stronie, najlepiej wielokrotność 3)
export const homePicks = [
  'udraznianie-zlew-spirala.jpg',
  'zator-chusteczki-toaleta.jpg',
  'zadymianie-kanalizacji-studzienki.jpg',
  'kociol-gazowy-przed-czyszczeniem.jpg',
  'kociol-gazowy-po-czyszczeniu.jpg',
  'detektor-gazu-pomiar.jpg',
  'naczynie-przeponowe-po.jpg',
  'osad-tluszczu-spirala.jpg',
  'zadymianie-kanalizacji-rura.jpg',
];

export const allPhotos = photoGroups.flatMap((g) => g.photos);
export const findPhoto = (file: string) => allPhotos.find((p) => p.file === file)!;
