import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LegalArticle } from "@/components/LegalArticle";
import { SITE, phoneHref } from "@/lib/constants";
import { routes } from "@/lib/routes";
import { PRIVACY_DESCRIPTION, PRIVACY_TITLE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  path: routes.privacy,
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Početna", path: routes.home },
          { name: "Politika privatnosti", path: routes.privacy },
        ])}
      />
      <LegalArticle accent="Dokument" title="Politika privatnosti">
        <p>
          Ovo obaveštenje opisuje šta sajt {SITE.name} stvarno radi sa podacima. Nije potvrda da je tekst
          pravno pregledan.
        </p>
        <h2>Ko drži sajt</h2>
        <p>
          {SITE.legalName}. PIB {SITE.pib}, MB {SITE.mb}. Adresa: {SITE.address}. Telefon:{" "}
          <a href={phoneHref()}>{SITE.phoneDisplay}</a>.
        </p>
        <h2>Adresa sajta</h2>
        <p>
          Javna adresa aplikacije je {SITE.url}. Domen {SITE.plannedHost} je izabran za ovaj sajt, ali u
          trenutku pisanja ovog teksta nema DNS zapise i ne otvara se. Canonical adrese ostaju na{" "}
          {SITE.url} dok domen ne počne da vodi ovde.
        </p>
        <h2>Šta sajt ne radi</h2>
        <p>
          Nema naloga, kontakt forme, rezervacije ni prodaje preko sajta. Ne šaljemo podatke u Google
          Analytics, Google Tag Manager ni Meta Pixel. Ne prodajemo spiskove gostiju.
        </p>
        <h2>Šta sami šaljete drugim servisima</h2>
        <p>
          Poziv otvara telefonsku aplikaciju. WhatsApp, Instagram, Wolt, DingDong i Google recenzija otvaraju
          te servise. Od tog trenutka važe njihova pravila, ne ova stranica.
        </p>
        <h2>Kolačići</h2>
        <p>
          Dok je sajt zatvoren šifrom, pregledač čuva kolačić ulaza da vas ne pita ponovo 30 dana. On je
          neophodan za ulaz i ne služi za oglašavanje. Izbor o kolačićima čuva se šest meseci. Google mapa na
          kontaktu učitava se tek posle prihvatanja i tada može da postavi kolačiće Google-a. Detalji su u{" "}
          <Link href={routes.cookies}>politici kolačića</Link>.
        </p>
        <h2>Kome se obratiti</h2>
        <p>
          Za pitanje o ovom sajtu pozovite {SITE.phoneDisplay}. Zahtev za pristup, ispravku ili brisanje
          podataka koji su kod nas možete dati na isti telefon. Podaci koje ste ostavili WhatsApp-u, Google-u
          ili dostavljaču ostaju kod njih.
        </p>
      </LegalArticle>
    </>
  );
}
