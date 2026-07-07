import { Topbar } from "@/components/layout/Topbar";
import { Hero } from "@/components/sections/hero/Hero";
import { Uslugi } from "@/components/sections/uslugi/Uslugi";
import { RealizacjeTeaser } from "@/components/sections/realizacje/RealizacjeTeaser";
import { Faq } from "@/components/sections/faq/Faq";
import { Opinie } from "@/components/sections/opinie/Opinie";
import { ContactCta } from "@/components/sections/contact/ContactCta";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Topbar />
        <Hero />
        <Uslugi />
        <RealizacjeTeaser />
        <Faq />
        <Opinie />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
