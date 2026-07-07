import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/Topbar";
import { UslugaPage } from "@/components/sections/usluga/UslugaPage";
import { ContactCta } from "@/components/sections/contact/ContactCta";
import { Footer } from "@/components/layout/Footer";
import { USLUGI, USLUGI_SLUGS } from "@/lib/uslugiData";

export function generateStaticParams() {
  return USLUGI_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = USLUGI[slug];
  if (!data) return {};
  return { title: data.metaTitle, description: data.metaDesc };
}

export default async function UslugaRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = USLUGI[slug];
  if (!data) notFound();

  return (
    <>
      <main>
        <Topbar current="Usługi" />
        <UslugaPage data={data} />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
