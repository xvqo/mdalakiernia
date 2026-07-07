import type { Cat } from "@/components/sections/realizacje/data";

export interface ProcessStep {
  n: string;
  title: string;
  text: string;
  img: string;
  alt: string;
}
export interface Benefit {
  title: string;
  text: string;
}
export interface Usluga {
  slug: string;
  cat: Cat; // kategoria realizacji do galerii „roboty tej usługi"
  title1: string;
  title2: string;
  kicker: string;
  intro: string;
  metaTitle: string;
  metaDesc: string;
  hero: string;
  heroAlt: string;
  scopeHead: string; // np. „Co malujemy"
  process: ProcessStep[];
  benefits: Benefit[];
}

export const USLUGI: Record<string, Usluga> = {
  "malowanie-proszkowe": {
    slug: "malowanie-proszkowe",
    cat: "malowanie",
    title1: "Malowanie",
    title2: "proszkowe",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Trwała, równa powłoka na bramy, balustrady, ogrodzenia, meble i konstrukcje stalowe. Od oczyszczenia metalu do połysku po wypale w piecu.",
    metaTitle: "Malowanie proszkowe Wohyń | MDA Lakiernia",
    metaDesc:
      "Malowanie proszkowe w Wohyniu: trwała powłoka na bramy, balustrady, ogrodzenia, meble i konstrukcje stalowe. Pełna paleta RAL, połysk, mat, struktura.",
    hero: "/img/realizacje/malowanie/rama-moto-zielen.jpg",
    heroAlt: "Rama motocykla po malowaniu proszkowym na intensywną zieleń",
    scopeHead: "Co malujemy",
    process: [
      { n: "01", title: "Przygotowanie", img: "/img/realizacje/piaskowanie/piasta.jpg", alt: "Element oceniany i przygotowywany do malowania",
        text: "Oceniamy element, zdejmujemy okucia i dokładnie odtłuszczamy powierzchnię. Bez czystego metalu powłoka nie zwiąże." },
      { n: "02", title: "Oczyszczenie", img: "/img/realizacje/piaskowanie/felga-ford.jpg", alt: "Powierzchnia oczyszczona strumieniowo do metalu",
        text: "Piaskowanie ściąga rdzę, starą farbę i zgorzelinę. Zostaje równy, czysty profil gotowy pod proszek." },
      { n: "03", title: "Aplikacja proszku", img: "/img/realizacje/zaciski/porsche-zolty.jpg", alt: "Element w świeżym kolorze z palety RAL",
        text: "Nakładamy proszek elektrostatycznie, w wybranym kolorze z palety RAL i wykończeniu: połysk, mat lub struktura." },
      { n: "04", title: "Wypał w piecu", img: "/img/realizacje/malowanie/silnik-bmw.jpg", alt: "Gotowy element po wypale w piecu",
        text: "Wygrzewamy element w piecu. Proszek topi się i wiąże w jednolitą, twardą powłokę, która trzyma się latami." },
    ],
    benefits: [
      { title: "Twarda powłoka z pieca", text: "Jednolita warstwa odporna na uderzenia, zarysowania i korozję. Element wygląda jak nowy przez lata." },
      { title: "Kolor, który nie blaknie", text: "Słońce, deszcz i mróz nie ruszają powłoki. Barwa i połysk zostają, także na otwartej przestrzeni." },
      { title: "Równo, bez zacieków", text: "Bez rozpuszczalników i spływów. Jednolita warstwa również na krawędziach, narożach i profilach." },
      { title: "Jeden raz, na lata", text: "Zamiast cyklicznego malowania mokrą farbą, jedno solidne wykończenie, o które nie trzeba dbać." },
    ],
  },

  "regeneracja-felg": {
    slug: "regeneracja-felg",
    cat: "felgi",
    title1: "Regeneracja",
    title2: "felg",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Krzywe, obtłuczone i zmęczone felgi wracają do formy. Prostowanie, oczyszczenie do aluminium i świeży lakier proszkowy w jednym miejscu.",
    metaTitle: "Regeneracja felg Wohyń: prostowanie i lakierowanie | MDA",
    metaDesc:
      "Regeneracja felg w Wohyniu: prostowanie krzywizn, piaskowanie do aluminium i lakier proszkowy. Czerń, grafit, srebro, polerowany rant lub kolor pod projekt.",
    hero: "/img/realizacje/felgi/maserati-grafit.jpg",
    heroAlt: "Felga Maserati w grafitowym macie po regeneracji",
    scopeHead: "Co robimy",
    process: [
      { n: "01", title: "Diagnoza i demontaż", img: "/img/realizacje/felgi/kuta-grafit.jpg", alt: "Ocena stanu obręczy felgi",
        text: "Sprawdzamy bicie i stan obręczy, zdejmujemy opony i zawory. Ustalamy zakres: prostowanie, kolor, wykończenie." },
      { n: "02", title: "Prostowanie", img: "/img/realizacje/felgi/bmw-m-grafit.jpg", alt: "Obręcz przygotowana do prostowania",
        text: "Usuwamy krzywizny i obtłuczenia, przywracając geometrię felgi. Bez tego nawet najlepszy lakier nie pomoże." },
      { n: "03", title: "Oczyszczenie", img: "/img/realizacje/piaskowanie/felga-ford.jpg", alt: "Felga oczyszczona strumieniowo do aluminium",
        text: "Piaskowanie ściąga stary lakier i korozję do czystego aluminium. Równa baza pod nową powłokę." },
      { n: "04", title: "Lakier proszkowy", img: "/img/realizacje/felgi/bmw-czern-cnc.jpg", alt: "Felga BMW w czerni z polerem CNC po lakierowaniu",
        text: "Nakładamy i wypalamy proszek w wybranym kolorze. Czerń, grafit, srebro, polerowany rant lub barwa pod projekt." },
    ],
    benefits: [
      { title: "Wracają jak nowe", text: "Wyprostowana geometria i świeża powłoka. Felga wygląda i jeździ jak prosto z salonu." },
      { title: "Wykończenie na lata", text: "Lakier proszkowy znosi sól, kamienie i mycie myjką ciśnieniową lepiej niż lakier mokry." },
      { title: "Kolor pod Ciebie", text: "Pełna paleta RAL, efekty mat i połysk, polerowany rant. Odwzorujemy też kolor z Twojego zdjęcia." },
    ],
  },

  piaskowanie: {
    slug: "piaskowanie",
    cat: "piaskowanie",
    title1: "Piaskowanie",
    title2: "strumieniowe",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Strumień ścierniwa ściąga rdzę, stary lakier, zgorzelinę i brud aż do czystego metalu. Idealna baza pod malowanie albo renowację.",
    metaTitle: "Piaskowanie Wohyń: oczyszczanie metalu | MDA Lakiernia",
    metaDesc:
      "Piaskowanie strumieniowe w Wohyniu: usuwanie rdzy, starej farby i zgorzeliny do czystego metalu. Felgi, części, konstrukcje, elementy maszyn.",
    hero: "/img/realizacje/piaskowanie/najazd.jpg",
    heroAlt: "Stalowy element oczyszczony strumieniowo do czystego metalu",
    scopeHead: "Co piaskujemy",
    process: [
      { n: "01", title: "Ocena i maskowanie", img: "/img/realizacje/piaskowanie/piasta.jpg", alt: "Ocena elementu przed piaskowaniem",
        text: "Sprawdzamy materiał i grubość, zabezpieczamy gwinty, łożyska i miejsca, które mają zostać nietknięte." },
      { n: "02", title: "Piaskowanie", img: "/img/realizacje/piaskowanie/deski.jpg", alt: "Powierzchnia w trakcie piaskowania strumieniowego",
        text: "Dobieramy ścierniwo i ciśnienie do materiału. Strumień zdziera wszystko aż do równego, czystego profilu." },
      { n: "03", title: "Odpylenie", img: "/img/realizacje/piaskowanie/najazd.jpg", alt: "Element odpylony po piaskowaniu",
        text: "Dokładnie usuwamy pył i pozostałości ścierniwa, żeby kolejna powłoka miała pełną przyczepność." },
      { n: "04", title: "Przekazanie lub powłoka", img: "/img/realizacje/piaskowanie/felga-ford.jpg", alt: "Felga po piaskowaniu, czysty metal gotowy pod powłokę",
        text: "Czysty metal trafia od razu pod malowanie proszkowe albo wraca do Ciebie zabezpieczony przed korozją." },
    ],
    benefits: [
      { title: "Czysty metal", text: "Rdza, stary lakier i zgorzelina znikają w całości. Zostaje równa, surowa powierzchnia." },
      { title: "Lepsza przyczepność", text: "Profil po piaskowaniu trzyma powłokę mocniej niż gładka czy zatłuszczona powierzchnia." },
      { title: "Bez uszkodzeń detalu", text: "Ścierniwo i ciśnienie dobrane do materiału. Czyścimy, nie niszcząc krawędzi i kształtu." },
    ],
  },

  zaciski: {
    slug: "zaciski",
    cat: "zaciski",
    title1: "Malowanie",
    title2: "zacisków",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Zaciski hamulcowe w mocnych kolorach, z logo lub bez. Odporne na wysoką temperaturę i lata jazdy, wykończone powłoką, która nie schodzi po pierwszym sezonie.",
    metaTitle: "Malowanie zacisków hamulcowych Wohyń | MDA Lakiernia",
    metaDesc:
      "Malowanie zacisków hamulcowych w Wohyniu: mocne kolory, opcjonalne logo, powłoka odporna na temperaturę i sól drogową. Pełna paleta RAL pod Twoje auto.",
    hero: "/img/realizacje/zaciski/porsche-zolty.jpg",
    heroAlt: "Żółty zacisk hamulcowy Porsche po malowaniu",
    scopeHead: "Co malujemy",
    process: [
      { n: "01", title: "Demontaż i ocena", img: "/img/realizacje/zaciski/nissan-czern.jpg", alt: "Zacisk zdjęty i oceniany przed malowaniem",
        text: "Zdejmujemy zaciski, oceniamy stan i zabezpieczamy elementy, które mają zostać nietknięte: tłoczki, gumy, gwinty." },
      { n: "02", title: "Oczyszczenie", img: "/img/realizacje/piaskowanie/piasta.jpg", alt: "Zacisk oczyszczony do czystego metalu",
        text: "Ściągamy starą farbę, rdzę i osad aż do czystego metalu. Bez tego powłoka nie zwiąże i szybko odpada." },
      { n: "03", title: "Kolor i logo", img: "/img/realizacje/zaciski/fluo.jpg", alt: "Zacisk w mocnym kolorze z palety RAL",
        text: "Nakładamy powłokę w wybranym kolorze z palety RAL. Na życzenie dokładamy logo marki lub napis." },
      { n: "04", title: "Utwardzenie i montaż", img: "/img/realizacje/zaciski/nissan-czerwien.jpg", alt: "Gotowy czerwony zacisk po utwardzeniu",
        text: "Utwardzamy powłokę w temperaturze, żeby zniosła ciepło od hamowania. Zaciski wracają gotowe do montażu." },
    ],
    benefits: [
      { title: "Odporne na temperaturę", text: "Powłoka znosi ciepło od hamowania, nie schodzi ani nie żółknie po sezonie jazdy." },
      { title: "Kolor pod auto", text: "Pełna paleta RAL, od stonowanych po mocne akcenty. Odwzorujemy też barwę z Twojego zdjęcia." },
      { title: "Logo na życzenie", text: "Dokładamy logo marki lub napis, dla spójnego, dopracowanego wyglądu za kołem." },
    ],
  },

  "ratujemy-klasyki": {
    slug: "ratujemy-klasyki",
    cat: "klasyki",
    title1: "Ratujemy",
    title2: "klasyki",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Youngtimery i klasyki, od felg po detale. Przywracamy oryginalny wygląd albo robimy coś zupełnie nowego. Pracujemy uważnie, bo w klasyku liczy się każdy detal.",
    metaTitle: "Renowacja klasyków i youngtimerów Wohyń | MDA Lakiernia",
    metaDesc:
      "Renowacja klasyków w Wohyniu: felgi, elementy blaszane i detale youngtimerów. Piaskowanie, prostowanie i lakier proszkowy, wiernie pod oryginał albo pod nowy pomysł.",
    hero: "/img/realizacje/klasyki/rh-zloto.jpg",
    heroAlt: "Klasyczna felga RH w kolorze złota po renowacji",
    scopeHead: "Co ratujemy",
    process: [
      { n: "01", title: "Ocena i plan", img: "/img/realizacje/klasyki/ats-srebrny.jpg", alt: "Klasyczny element oceniany przed renowacją",
        text: "Oglądamy element i ustalamy kierunek: wierne odtworzenie oryginału czy nowy pomysł na kolor i wykończenie." },
      { n: "02", title: "Oczyszczenie", img: "/img/realizacje/piaskowanie/felga-ford.jpg", alt: "Element oczyszczony strumieniowo do metalu",
        text: "Piaskowanie zdejmuje warstwy lakieru i korozję nazbierane przez lata. Zostaje czysty metal gotowy do pracy." },
      { n: "03", title: "Naprawa i prostowanie", img: "/img/realizacje/felgi/kuta-grafit.jpg", alt: "Obręcz przygotowana do prostowania",
        text: "Prostujemy krzywizny, usuwamy obtłuczenia i uzupełniamy braki. Baza musi być równa, zanim położymy kolor." },
      { n: "04", title: "Lakier proszkowy", img: "/img/realizacje/klasyki/rh-zloto.jpg", alt: "Klasyczna felga po lakierowaniu na złoto",
        text: "Kładziemy i wypalamy proszek w dobranym kolorze. Efekt trzyma się latami i wygląda jak za czasów świetności." },
    ],
    benefits: [
      { title: "Oryginał albo nowy pomysł", text: "Wiernie odtwarzamy fabryczny wygląd lub proponujemy kolor i wykończenie pod Twój projekt." },
      { title: "Detale pod lupą", text: "Klasyki są w detalu. Pracujemy uważnie, żeby element wrócił dopracowany, nie odbębniony." },
      { title: "Trwałe wykończenie", text: "Lakier proszkowy znosi warunki lepiej niż mokra farba. Renowacja, która ma zostać na lata." },
    ],
  },

  "meble-loftowe": {
    slug: "meble-loftowe",
    cat: "meble",
    title1: "Meble",
    title2: "loftowe",
    kicker: "Stal + dąb · Wohyń",
    intro:
      "Stoły, ławy, zydle i konstrukcje w stylu loft. Stal malowana proszkowo łączona z litym dębem, robione na wymiar pod Twoje wnętrze.",
    metaTitle: "Meble loftowe na zamówienie Wohyń: stal i dąb | MDA",
    metaDesc:
      "Meble loftowe na wymiar w Wohyniu: stoły, ławy i zydle ze stali malowanej proszkowo i litego dębu. Projekt pod wnętrze, trwałe wykończenie.",
    hero: "/img/realizacje/meble/stolik-loft-1.jpg",
    heroAlt: "Loftowy stolik ze stali malowanej proszkowo i dębu",
    scopeHead: "Co robimy",
    process: [
      { n: "01", title: "Projekt i wymiary", img: "/img/realizacje/meble/stolik-loft-2.jpg", alt: "Projekt mebla loftowego przed realizacją",
        text: "Ustalamy formę, wymiary i kolor stali. Dobieramy proporcje pod Twoje wnętrze, zanim ruszymy z robotą." },
      { n: "02", title: "Konstrukcja ze stali", img: "/img/realizacje/konstrukcje/balustrada.jpg", alt: "Stalowa konstrukcja w trakcie spawania",
        text: "Spawamy stelaż z profili stalowych i szlifujemy spoiny, żeby był równy i gotowy pod powłokę." },
      { n: "03", title: "Malowanie proszkowe", img: "/img/realizacje/malowanie/silnik-bmw.jpg", alt: "Stalowy stelaż po malowaniu proszkowym",
        text: "Piaskujemy i malujemy proszkowo stelaż w wybranym kolorze i wykończeniu: mat, połysk lub struktura." },
      { n: "04", title: "Montaż z dębem", img: "/img/realizacje/meble/zydle-loft.jpg", alt: "Gotowe zydle loftowe ze stali i dębu",
        text: "Łączymy stal z blatem lub siedziskiem z litego dębu. Mebel wychodzi gotowy do wstawienia do domu." },
    ],
    benefits: [
      { title: "Na wymiar", text: "Forma, wymiary i kolor dobrane pod Twoje wnętrze. Nie sklepowy standard, tylko robota pod Ciebie." },
      { title: "Stal i lity dąb", text: "Malowana proszkowo stal łączona z prawdziwym drewnem. Ciężkie, solidne, zrobione na lata." },
      { title: "Wykończenie na lata", text: "Powłoka proszkowa nie ściera się jak lakier meblowy. Stelaż wygląda dobrze mimo używania." },
    ],
  },

  konstrukcje: {
    slug: "konstrukcje",
    cat: "konstrukcje",
    title1: "Konstrukcje",
    title2: "stalowe",
    kicker: "Lakiernia proszkowa · Wohyń",
    intro:
      "Balustrady, bramy, ogrodzenia i konstrukcje stalowe. Wykończenie odporne na korozję i lata użytkowania, także na otwartej przestrzeni.",
    metaTitle: "Konstrukcje stalowe: balustrady, bramy, ogrodzenia Wohyń | MDA",
    metaDesc:
      "Malowanie proszkowe konstrukcji stalowych w Wohyniu: balustrady, bramy, ogrodzenia i elementy. Powłoka odporna na korozję i warunki zewnętrzne.",
    hero: "/img/realizacje/konstrukcje/balustrada.jpg",
    heroAlt: "Stalowa balustrada malowana proszkowo",
    scopeHead: "Co malujemy",
    process: [
      { n: "01", title: "Pomiar i ocena", img: "/img/realizacje/konstrukcje/balustrada.jpg", alt: "Konstrukcja stalowa oceniana przed malowaniem",
        text: "Sprawdzamy element, stan spoin i zakres. Ustalamy kolor i wykończenie dopasowane do miejsca montażu." },
      { n: "02", title: "Piaskowanie", img: "/img/realizacje/piaskowanie/najazd.jpg", alt: "Konstrukcja oczyszczona strumieniowo do metalu",
        text: "Ściągamy rdzę, zgorzelinę i starą farbę do czystego metalu. Bez tego powłoka nie utrzyma się na zewnątrz." },
      { n: "03", title: "Malowanie proszkowe", img: "/img/realizacje/malowanie/rama-moto-zielen.jpg", alt: "Element stalowy po nałożeniu proszku",
        text: "Nakładamy proszek i wypalamy w piecu. Równa, twarda powłoka pokrywa też narożniki i profile zamknięte." },
      { n: "04", title: "Kontrola i wydanie", img: "/img/realizacje/konstrukcje/balustrada.jpg", alt: "Gotowa balustrada po malowaniu proszkowym",
        text: "Sprawdzamy grubość i pokrycie powłoki. Konstrukcja wraca gotowa do montażu, zabezpieczona na lata." },
    ],
    benefits: [
      { title: "Odporne na korozję", text: "Powłoka chroni stal przed rdzą także na deszczu i mrozie. Balustrada czy brama nie schodzi po sezonie." },
      { title: "Równo na każdym profilu", text: "Proszek pokrywa narożniki, spoiny i profile zamknięte jednolicie, bez zacieków i pominięć." },
      { title: "Pod miejsce montażu", text: "Kolor i wykończenie dobrane do elewacji czy ogrodzenia. Spójny efekt, który pasuje do otoczenia." },
    ],
  },
};

export const USLUGI_SLUGS = Object.keys(USLUGI);
