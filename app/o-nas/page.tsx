import type { Metadata } from "next";
import { Topbar } from "@/components/layout/Topbar";
import { ONas } from "@/components/sections/onas/ONas";
import { ContactCta } from "@/components/sections/contact/ContactCta";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "O nas | MDA Lakiernia, lakiernia proszkowa Wohyń",
  description:
    "MDA Lakiernia z Wohynia: lakiernia proszkowa od 2023. Przygotowanie powierzchni, malowanie proszkowe i kontrola każdej powłoki. Poznaj nasz warsztat i proces.",
};

export default function ONasPage() {
  return (
    <>
      <main>
        <Topbar current="O nas" />
        <ONas />
        <ContactCta
          kicker="Porozmawiajmy o Twoim elemencie"
          heading={<>Przywieź element. <em>Oddamy go równo polakierowany.</em></>}
          sub="Felgi, zaciski, konstrukcje, elementy maszyn. Wyceniamy szybko i mówimy wprost, co da się zrobić."
          btnLabel="Zapytaj o wycenę"
        />
      </main>
      <Footer />
    </>
  );
}
