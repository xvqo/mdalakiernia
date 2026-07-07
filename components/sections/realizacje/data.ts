/** Wspólne dane realizacji — używane przez teaser (home) i pełną galerię (/realizacje). */

export const CATS = {
  malowanie: "Malowanie proszkowe",
  felgi: "Regeneracja felg",
  meble: "Meble loftowe",
  piaskowanie: "Piaskowanie",
  klasyki: "Ratujemy klasyki",
  zaciski: "Zaciski",
  konstrukcje: "Konstrukcje",
} as const;

export type Cat = keyof typeof CATS;

export interface Item {
  cat: Cat;
  title: string;
  src: string;
}

export const ITEMS: Item[] = [
  { cat: "felgi", title: "BMW · czerń diamentowa", src: "/img/realizacje/felgi/bmw-czern-cnc.jpg" },
  { cat: "zaciski", title: "Zaciski Nissan · czerń", src: "/img/realizacje/zaciski/nissan-czern.jpg" },
  { cat: "piaskowanie", title: "Felga Forda · przed / po", src: "/img/realizacje/piaskowanie/felga-ford.jpg" },
  { cat: "malowanie", title: "Pokrywy silnika BMW · candy red", src: "/img/realizacje/malowanie/silnik-bmw.jpg" },
  { cat: "klasyki", title: "Drzwi sosnowe · zdjęcie powłoki", src: "/img/realizacje/klasyki/drzwi-sosnowe.jpg" },
  { cat: "felgi", title: "Maserati · grafit mat", src: "/img/realizacje/felgi/maserati-grafit.jpg" },
  { cat: "zaciski", title: "Zaciski Porsche · żółty", src: "/img/realizacje/zaciski/porsche-zolty.jpg" },
  { cat: "meble", title: "Stolik loft · dąb i stal", src: "/img/realizacje/meble/stolik-loft-1.jpg" },
  { cat: "felgi", title: "Felgi motocyklowe · fluo", src: "/img/realizacje/felgi/moto-fluo.jpg" },
  { cat: "piaskowanie", title: "Piasta ciężarowa · przed / po", src: "/img/realizacje/piaskowanie/piasta.jpg" },
  { cat: "zaciski", title: "Zaciski BMW · niebieski", src: "/img/realizacje/zaciski/bmw-niebieski.jpg" },
  { cat: "konstrukcje", title: "Balustrada schodowa · stal", src: "/img/realizacje/konstrukcje/balustrada.jpg" },
  { cat: "felgi", title: "BMW M · grafit", src: "/img/realizacje/felgi/bmw-m-grafit.jpg" },
  { cat: "malowanie", title: "Rama motocykla · zieleń połysk", src: "/img/realizacje/malowanie/rama-moto-zielen.jpg" },
  { cat: "zaciski", title: "Zaciski Nissan · czerwień", src: "/img/realizacje/zaciski/nissan-czerwien.jpg" },
  { cat: "klasyki", title: "ATS · klasyczna felga", src: "/img/realizacje/klasyki/ats-srebrny.jpg" },
  { cat: "piaskowanie", title: "Deski · oczyszczone", src: "/img/realizacje/piaskowanie/deski.jpg" },
  { cat: "felgi", title: "Felga kuta · czerń połysk", src: "/img/realizacje/felgi/kuta-czern.jpg" },
  { cat: "zaciski", title: "Zacisk · żółty fluo", src: "/img/realizacje/zaciski/fluo.jpg" },
  { cat: "meble", title: "Zydle loft · dąb", src: "/img/realizacje/meble/zydle-loft.jpg" },
  { cat: "felgi", title: "Felga kuta · grafit", src: "/img/realizacje/felgi/kuta-grafit.jpg" },
  { cat: "zaciski", title: "Zaciski Toyota Celica", src: "/img/realizacje/zaciski/celica.jpg" },
  { cat: "klasyki", title: "RH · złoto, polerowany rant", src: "/img/realizacje/klasyki/rh-zloto.jpg" },
  { cat: "piaskowanie", title: "Najazd stalowy · po piaskowaniu", src: "/img/realizacje/piaskowanie/najazd.jpg" },
  { cat: "meble", title: "Stolik loft · komplet", src: "/img/realizacje/meble/stolik-loft-2.jpg" },
  { cat: "zaciski", title: "Zaciski · niebieski połysk", src: "/img/realizacje/zaciski/niebieski-polysk.jpg" },
];

/** Filtry kategorii dla pełnej galerii (kolejność jak w oryginale). */
export const FILTERS: { cat: "all" | Cat; label: string }[] = [
  { cat: "all", label: "Wszystkie" },
  { cat: "felgi", label: "Regeneracja felg" },
  { cat: "zaciski", label: "Zaciski" },
  { cat: "malowanie", label: "Malowanie proszkowe" },
  { cat: "piaskowanie", label: "Piaskowanie" },
  { cat: "klasyki", label: "Ratujemy klasyki" },
  { cat: "meble", label: "Meble loftowe" },
  { cat: "konstrukcje", label: "Konstrukcje" },
];

/** Wyselekcjonowane kafle do teasera na stronie głównej. */
export const TEASER: Item[] = [
  { cat: "felgi", title: "Maserati · grafit mat", src: "/img/realizacje/felgi/maserati-grafit.jpg" },
  { cat: "zaciski", title: "Zaciski Porsche · żółty", src: "/img/realizacje/zaciski/porsche-zolty.jpg" },
  { cat: "malowanie", title: "Silnik BMW · candy red", src: "/img/realizacje/malowanie/silnik-bmw.jpg" },
  { cat: "felgi", title: "Felgi moto · fluo", src: "/img/realizacje/felgi/moto-fluo.jpg" },
  { cat: "piaskowanie", title: "Piasta · przed / po", src: "/img/realizacje/piaskowanie/piasta.jpg" },
  { cat: "klasyki", title: "RH · złoto, polerowany rant", src: "/img/realizacje/klasyki/rh-zloto.jpg" },
  { cat: "meble", title: "Stolik loft · dąb i stal", src: "/img/realizacje/meble/stolik-loft-1.jpg" },
  { cat: "felgi", title: "BMW · czerń diamentowa", src: "/img/realizacje/felgi/bmw-czern-cnc.jpg" },
  { cat: "felgi", title: "Felga kuta · czerń połysk", src: "/img/realizacje/felgi/kuta-czern.jpg" },
];
