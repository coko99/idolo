import Link from "next/link";
import { ConsentChoice } from "@/components/ConsentChoice";
import { JsonLd } from "@/components/JsonLd";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE } from "@/lib/constants";
import { routes } from "@/lib/routes";
import { COOKIES_DESCRIPTION, COOKIES_TITLE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: COOKIES_TITLE,
  description: COOKIES_DESCRIPTION,
  path: routes.cookies,
});

export default function CookiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Početna", path: routes.home },
          { name: "Politika kolačića", path: routes.cookies },
        ])}
      />
      <LegalArticle accent="Dokument" title="Politika kolačića">
        <p>
          {SITE.name} koristi samo kolačiće opisane ovde. Analitički i marketinški kolačići se ne učitavaju.
        </p>
        <h2>Neophodni</h2>
        <p>
          <strong className="font-medium text-cream">idolo_ulaz</strong> pamti da je šifra za ulazak na sajt
          tačna. Traje 30 dana, nije čitljiv iz JavaScripta i ne meri posete. Dok šifra postoji, sajt bez
          njega ostaje zatvoren.
        </p>
        <p>
          <strong className="font-medium text-cream">idolo_saglasnost</strong> pamti da li ste prihvatili
          opcionu mapu ili ostali na neophodnim kolačićima. Traje šest meseci.
        </p>
        <h2>Opcioni</h2>
        <p>
          Google mapa na stranici Kontakt učitava se samo posle izbora „Prihvatam”. Google tada može postaviti
          sopstvene kolačiće. Izbor „Samo neophodni” ostavlja mapu isključenu. Link „Otvori u Google Maps” i
          dalje radi, jer ga otvarate sami.
        </p>
        <h2>Vaš izbor</h2>
        <ConsentChoice />
        <p>
          Više o tome ko drži sajt piše u <Link href={routes.privacy}>politici privatnosti</Link>. Ovaj tekst
          prati stvarne funkcije sajta i nije zamena za pravni pregled.
        </p>
      </LegalArticle>
    </>
  );
}
