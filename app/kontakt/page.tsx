import type { Metadata } from "next";
import { Topbar } from "@/components/layout/Topbar";
import { Kontakt } from "@/components/sections/kontakt/Kontakt";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Kontakt | MDA Lakiernia, lakiernia proszkowa Wohyń",
  description:
    "Skontaktuj się z MDA Lakiernia z Wohynia: telefon do Damiana i Kamila, e-mail, godziny otwarcia i formularz wyceny. Felgi, zaciski, karoseria, konstrukcje stalowe.",
};

export default function KontaktPage() {
  return (
    <>
      <main>
        <Topbar current="Kontakt" />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
