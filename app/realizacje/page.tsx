import type { Metadata } from "next";
import { Topbar } from "@/components/layout/Topbar";
import { RealizacjeGallery } from "@/components/sections/realizacje/RealizacjeGallery";
import { ContactCta } from "@/components/sections/contact/ContactCta";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Realizacje | MDA Lakiernia",
  description:
    "Galeria realizacji MDA Lakiernia: regeneracja felg, zaciski, malowanie proszkowe, piaskowanie, klasyki, meble loftowe i konstrukcje stalowe.",
};

export default function RealizacjePage() {
  return (
    <>
      <main>
        <Topbar current="Realizacje" />
        <RealizacjeGallery />
        <ContactCta
          kicker="Kontakt"
          heading={<>Chcesz taki <em>efekt</em> u siebie?</>}
          sub="Opowiedz nam o swoim projekcie, a odpowiemy z wyceną i terminem."
          btnLabel="Wyceń projekt"
        />
      </main>
      <Footer />
    </>
  );
}
