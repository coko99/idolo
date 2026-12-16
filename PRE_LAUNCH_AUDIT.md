# Predlansirni audit — IDOLO Caffe Bistro

Datum provere: 16. decembar 2026, popodne (Beograd, UTC+1).

Odluka: **NOT READY FOR PRODUCTION**

## Dopuna, 16. decembar 2026, uveče (Beograd)

Urađeno posle prvog izveštaja:

- Teleća čorba 400 RSD, Tanjir pršute 750 RSD, Tanjir sireva 720 RSD. Opisi jela nisu menjani. Schema dobija `Offer` jer je cena broj.
- Domen koji restoran želi je `idolo-bistro.rs`. Javni DNS (1.1.1.1 i 8.8.8.8) nema A ni NS zapise, pa se adresa ne otvara. Canonical, sitemap i schema i dalje pokazuju na `https://idolo.vercel.app`. Nisu preusmereni na domen koji ne postoji.
- Dodate su `/politika-privatnosti` i `/politika-kolacica`, linkovi u footeru i traka sa „Prihvatam” i „Samo neophodni”. Google mapa na kontaktu učitava se tek posle prihvatanja. Analitika i dalje nije ubačena. Tekst prati stvarni rad sajta i nije pravni pregled.
- Stranica 404 ima naslov, broj i linkove ka početnoj, jelovniku i kontaktu. Sa kolačićem ulaza odgovor je 404. Bez kolačića kapija i dalje vodi na `/ulaz`, pa gost tu stranicu još ne vidi.
- Isti prolaz u Chrome-u, Firefoxu 144, WebKitu (motor Safarija) i Edge-u: nema horizontalnog skrola na 320, 390, 768 i 1440, cene su na karticama, traka nestaje posle prihvatanja, mapa se pojavi. Fizički iPhone nije bio na raspolaganju. WebKit na lokalnom HTTP-u prijavljuje odbijene Next RSC zahteve, a HTML stranice se ipak prikaže. To se nije ponovilo u Chrome-u, Firefoxu i Edge-u.

Odluka se ne menja. Kapija, DNS za `idolo-bistro.rs` i nepotvrđeno radno vreme i dalje stoje.

Sajt kao aplikacija se gradi, prolazi lint i produkcioni build, i na lokalnom produkcionom serveru ima Lighthouse 100 za Performance, Accessibility, Best Practices i SEO. Javno puštanje i dalje blokiraju ulazna šifra, tri jela bez cene i to što kanonski domen nije `idolo.rs`. `idolo.rs` trenutno prikazuje drugu, tuđu prodavnicu.

Pravna usklađenost nije potvrđena. Ovaj izveštaj nije pravni savet.

## Ocene

| Oblast | Ocena | Zašto |
| --- | --- | --- |
| Bezbednost | 74 | Zaglavlja, kolačić i zavisnosti su sređeni. Nema baze ni API-ja. Šifra ulaza je u kodu i u git istoriji, bez ograničenja pokušaja. |
| SEO | 70 | Naslovi, canonical, sitemap, robots i Schema.org su na mestu. Google i dalje vidi samo ulaznu stranicu, a kanonski host je `idolo.vercel.app`. |
| Performanse | 96 | Lighthouse Performance 100. LCP oko 0,9 s na mobilnom, CLS 0. HTML jelovnika je velik zbog JSON-LD. |
| Funkcionalnost | 84 | Navigacija, jelovnik, porudžbina, telefon, mapa i mreže rade. Tri nova jela nemaju cenu. DingDong vodi na početnu stranicu servisa. |
| Responsive dizajn | 90 | Nema horizontalnog skrola na proverenim širinama u Chrome-u. Safari, Firefox i Edge nisu pokrenuti. |
| Pristupačnost | 91 | Lighthouse Accessibility 100 na početnoj, jelovniku, kontaktu i desktopu. To nije potpuna ručna WCAG 2.2 AA provera. |
| Kvalitet koda | 84 | TypeScript i ESLint prolaze bez upozorenja. Nema automatskih testova u projektu. |
| Spremnost za produkciju | 46 | Ulazna šifra, domen, cene i ručni koraci u Vercelu i Search Console-u još stoje. |

## Kako je proveravano

- Produkciona verzija: `npm run build`, zatim `next start` na lokalnom serveru.
- `npx tsc --noEmit` i `npx eslint . --max-warnings 0` prolaze.
- `npm audit`: 0 ranjivosti (info, low, moderate, high i critical).
- Lighthouse 12, Chrome headless, sa kolačićem ulaza, posle poslednjih izmena zaglavlja, kontrasta i preloadera:
  - početna, mobilni profil: Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 0,9 s, CLS 0, TBT 40 ms.
  - `/meni`: 100 / 100 / 100 / 100. LCP 0,9 s, TBT 68 ms.
  - početna, desktop profil: 100 / 100 / 100 / 100. LCP 0,3 s, TBT 0 ms.
  - `/kontakt`, samo Accessibility, posle podizanja kontrasta pravnog teksta: 100.
- INP nije bio u izveštaju ovog Lighthouse pokretanja. Laboratorijski proxy je TBT. Terenski INP nije meren.
- Chrome headless, širine 320, 375, 390, 430, 768, 1024, 1440, 1920 i 2560, stranice `/`, `/meni`, `/galerija`, `/o-nama`, `/kontakt`. Nigde `scrollWidth` nije bio veći od vidljive širine za više od 1 px. Nema grešaka u konzoli ni neuspešnih odgovora sa istog hosta.
- Isti Chrome: hamburger na 390 px otvara linkove (Meni 350×83 px), na 768 px hamburger postoji, na 1280 px desktop navigacija postoji a hamburger ne. Escape zatvara meni. „Poruči” otvara dijalog sa DingDong, Wolt i telefonom. Kontakt ima `tel:+381691738800`, mapu, Instagram, radno vreme i PIB.
- Jedinični, integracioni i end-to-end testovi ne postoje u `package.json`. Playwright nije instaliran. Ti testovi nisu pokretani i nisu označeni kao uspešni.
- Safari, Firefox i Edge nisu bili dostupni za ovu proveru.

## Šta sajt jeste

Next.js 16.5.2, React 19, statičke stranice. Nema baze, Supabase-a, API ruta, admin panela, kontakt forme, rezervacija ni analitičkih skripti. Jedini serverski unos je šifra na `/ulaz`.

Javni podaci u kodu, koje audit nije menjao: IDOLO Caffe Bistro, Kajmakčalanska 2, Kruševac, 069/173-88-00, nedelja–četvrtak 08:00–24:00, petak–subota 08:00–01:00, kuhinja 08:00–23:00. Pravni naziv, PIB 114053139 i MB 67289196 stoje samo na kontaktu.

---

## CRITICAL

### Ulazna šifra i dalje zatvara ceo javni sajt

1. Opis: svaki neautentifikovan zahtev, osim slika, `robots.txt` i `sitemap.xml`, dobija 307 na `/ulaz`. Google, gosti i deljenje linkova vide samo formu za šifru.
2. Lokacija: `proxy.ts`, `lib/site-gate.ts`, `app/ulaz/page.tsx`.
3. Posledica: sajt ne može da se indeksira i nije javan. Ovo samo po sebi sprečava puštanje.
4. Rešenje: neposredno pre javnog puštanja, na tvoj znak, ukloniti proxy granu, stranicu `/ulaz` i tajnu iz koda. Zaštita administracije ne postoji, pa se ovim ništa administrativno ne otvara.
5. Otklonjeno: ne. Namerno ostavljeno.
6. Ponovljeni test: lokalno anonimni `GET /` vraća 307 na `/ulaz`. Produkcija `https://idolo.vercel.app/` 16. decembra 2026. i dalje vraća 307 na `/ulaz`.

---

## HIGH

### Tri jela nemaju cenu

1. Opis: Čorba, Tanjir pršute i Tanjir sireva imaju opis, fotografiju i oznaku „novo”, a nemaju `price`. Na kartici se ne ispisuje cena. Schema.org za njih nema `Offer`.
2. Lokacija: `lib/menu-data.ts`, kategorija `predjela`.
3. Posledica: gost ne vidi cenu. Ako se izmisli, cenovnik postaje netačan.
4. Rešenje: ti unosiš stvarne cene. Audit ih nije smislio.
5. Otklonjeno: ne.
6. Ponovljeni test: stavke su u HTML-u kao `h3` (Čorba, Tanjir pršute, Tanjir sireva). `formatItemPrice` za njih vraća prazan string.

### Kanonski domen nije idolo.rs, a idolo.rs je drugi sajt

1. Opis: `SITE.url` je `https://idolo.vercel.app`. Canonical, Open Graph, sitemap, robots i JSON-LD koriste taj host. `https://idolo.rs/` vraća 200 i to je druga prodavnica (nije ovaj Next sajt). `https://www.idolo.rs/` vraća 302 na `https://idolo.rs/`.
2. Lokacija: `lib/constants.ts` (`SITE.url`). Potrošači: `lib/seo.ts`, `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.
3. Posledica: preusmeravanje canonicala na `idolo.rs` pre nego što domen pokazuje na ovaj projekat poslalo bi Google i goste na tuđi sajt.
4. Rešenje: prvo preuzeti DNS i u Vercelu vezati domen za ovaj projekat, proveriti da i `www` i apex vode ovde i na HTTPS, pa tek onda promeniti `SITE.url`.
5. Otklonjeno: ne. Namerno.
6. Ponovljeni test: lokalni canonical početne je `https://idolo.vercel.app/`. Spoljašnji `HEAD` na `idolo.rs` je 200, na `www.idolo.rs` 302.

### Šifra ulaza je u repozitorijumu

1. Opis: četvorocifrena šifra i vrednost kolačića su konstante u izvoru. Commit koji je uveo kapiju stoji u istoriji grane `main`. Nema ograničenja broja pokušaja. Četiri cifre su iscrpne i bez čitanja koda.
2. Lokacija: `lib/site-gate.ts`. Kolačić se postavlja u `app/ulaz/page.tsx`.
3. Posledica: dok kapija stoji, ko ima repozitorijum ili dovoljno pokušaja ulazi. Posle uklanjanja kapije ova tajna više ništa ne štiti, ali ostaje u git istoriji.
4. Rešenje: ukloniti kapiju pre javnog puštanja. Ako privremena zaštita mora da ostane još malo, šifru prebaciti u Vercel env i rotirati je, uz svest da je stara vrednost već u istoriji. Rate limit na serverlessu nije dodat: lako bi zaključao osoblje iz istog NAT-a, a tajna je ionako u kodu.
5. Otklonjeno: ne, jer je kapija namerno ostavljena.
6. Ponovljeni test: vrednost šifre nije nađena u `.next/static` ni u HTML-u stranica. I dalje je u izvoru.

### Radno vreme i telefon treba da potvrdiš pre bilo kakve izmene

1. Opis: sajt i Schema.org koriste vreme i telefon iz `lib/constants.ts`. Javni izvodi starijih objava pod sličnim imenom pokazuju drugačije vreme i drugi telefon. Ti izvodi nisu uzeti kao zvaničan Google Business profil i podaci na sajtu nisu dirani. Ocene i broj recenzija nisu ubačeni u schema.
2. Lokacija: `lib/constants.ts`, `openingHoursSpecification` u `lib/seo.ts`.
3. Posledica: ako se Google profil i sajt razlikuju, lokalni SEO i gost dobijaju dve priče.
4. Rešenje: uporedi sa profilom kojim vi upravljate i reci koje vreme i koji telefon su tačni.
5. Otklonjeno: ne.
6. Ponovljeni test: vidljivi tekst na kontaktu i dalje ima 08:00–24:00, 08:00–01:00 i 069/173-88-00.

---

## MEDIUM

### Content-Security-Policy i dalje dozvoljava inline skripte

1. Opis: `script-src` i `style-src` sadrže `'unsafe-inline'`. U produkciji nema `'unsafe-eval'`. `'unsafe-eval'` ostaje samo kada `NODE_ENV` nije production. Next bez nonce-a inače ne može da pošalje svoj inline bootstrap.
2. Lokacija: `next.config.ts`, funkcija `headers`.
3. Posledica: uspešan XSS bi lakše pokrenuo inline skriptu. Površina je mala: jedini unos je šifra, koja se ne ispisuje nazad u HTML.
4. Rešenje: nonce CSP je veća izmena u renderu. Nije rađena u ovom prolazu da se ne razbije hidracija.
5. Otklonjeno: delimično. Evaluacija u produkciji je uklonjena, inline nije.
6. Ponovljeni test: produkcioni odgovor sadrži `script-src 'self' 'unsafe-inline'` i ne sadrži `unsafe-eval`. Lighthouse Best Practices 100. Stranice se učitavaju, mapa u `frame-src` radi.

### Google mapa se učitava bez mehanizma saglasnosti

1. Opis: iframe na kontaktu učitava Google. To je zahtev trećoj strani čim se otvori kontakt. Analitičkih i marketinških kolačića sajt ne postavlja. Kolačić `idolo_ulaz` je httpOnly, SameSite=Lax, u produkciji Secure, traje 30 dana i služi samo kapiji.
2. Lokacija: `lib/constants.ts` (`mapEmbed`), kontakt stranica. Kolačić: `app/ulaz/page.tsx`.
3. Posledica: za strože tumačenje, mapa može tražiti obaveštenje pre učitavanja. Bez forme i bez analitike nema drugog obrade ličnih podataka na sajtu.
4. Rešenje: dok nema analitike, ne dodavati prazan cookie banner. Ako mapa treba da čeka klik, to je posebna izmena. Politiku privatnosti treba da napiše neko ko odgovara za firmu, ne ovaj audit.
5. Otklonjeno: ne.
6. Ponovljeni test: kontakt i dalje ima jedan Google maps iframe. U kodu nema gtag, GTM ni Meta piksela.

### DingDong ne vodi na stranicu Idola

1. Opis: Wolt vodi na `https://wolt.com/sr/srb/krusevac/restaurant/idolo` i taj URL vraća 200. DingDong vodi na `https://dingdong.rs/`, početnu servisa, takođe 200, ali to nije prodavnica Idola.
2. Lokacija: `SITE.delivery` u `lib/constants.ts`, `components/DeliveryModal.tsx`.
3. Posledica: gost koji izabere DingDong mora sam da traži restoran.
4. Rešenje: zameniti URL dubokim linkom kada ga pošalješ. Nije izmišljen.
5. Otklonjeno: ne.
6. Ponovljeni test: dijalog „Poruči” i dalje nudi oba linka. Spoljašnji `HEAD` je 200 za oba.

### Pravni i alergenski tekst nije kompletan

1. Opis: na kontaktu se vide poslovno ime, PIB i MB. Nema politike privatnosti, politike kolačića, uslova korišćenja ni obaveštenja o alergenima. Nema forme koja bi tražila saglasnost.
2. Lokacija: `components/LegalFinePrint.tsx`, `lib/constants.ts`.
3. Posledica: ako se doda forma, analitika ili naručivanje sa ličnim podacima, ove stranice postaju potrebne. Za jelovnik, alergeni su posebno osetljivi i ne smeju se izmišljati.
4. Rešenje: tekst daje vlasnik ili pravnik. Audit nije napisao „pravno proverenu” politiku.
5. Otklonjeno: ne.
6. Ponovljeni test: PIB je vidljiv na `/kontakt`. Posebne pravne rute ne postoje.

### Analitika i Search Console nisu povezani

1. Opis: nema GA4, GTM ni Meta Pixel. Nema događaja za telefon, jelovnik, mapu, mreže ili porudžbinu. Nema verifikacionog meta taga za Search Console. Događaji se zato ne dupliraju i lični podaci se njima ne šalju.
2. Lokacija: `app/layout.tsx` i ceo `app/` — skripti nema.
3. Posledica: posle puštanja neće biti merenja dok se alati namerno ne dodaju.
4. Rešenje: posle uklanjanja kapije, u Search Console dodati svojstvo za konačni domen i poslati `sitemap.xml`. GA4 ili Pixel dodati tek sa pravim ID-jem i saglasnošću, učitavanjem tek posle pristanka. ID-jevi nisu izmišljeni.
5. Otklonjeno: ne. Namerno.
6. Ponovljeni test: u izvorniku nema tih skripti. Lighthouse i dalje 100 za Best Practices.

### Nema sopstvene 500 stranice ni spoljašnjeg nadzora grešaka

1. Opis: postoji `app/not-found.tsx`. Nema `error.tsx` ni `global-error.tsx`. Nema Sentry-ja ili sličnog. Logovi su ono što Vercel sam čuva. Baze nema, pa nema ni backup-a baze. Kod se vraća preko git istorije i prethodnog Vercel deploymenta.
2. Lokacija: `app/not-found.tsx`.
3. Posledica: neočekivana serverska greška dobija podrazumevani Next prikaz. 500 nije namerno izazivan.
4. Rešenje: po želji dodati `error.tsx` u istom vizuelnom jeziku i spoljašnji monitoring. Nije blokator koliko kapija i domen.
5. Otklonjeno: ne.
6. Ponovljeni test: `/nema-ovu-stranu` sa kolačićem ulaza vraća 404 i naslov „Stranica nije pronađena”. Bez kolačića isti URL i dalje ide na `/ulaz`, što je posledica kapije.

### HTML jelovnika je velik

1. Opis: `/meni` ima oko 388 KB HTML-a. U to ulazi pun Menu / MenuSection / MenuItem JSON-LD, a React payload ponavlja podatke.
2. Lokacija: `menuJsonLd()` u `lib/seo.ts`, uključen na `app/meni/page.tsx`.
3. Posledica: prvi prenos je teži na sporoj mreži. Lighthouse za `/meni` je i dalje Performance 100, LCP 0,9 s, jer je sadržaj statičan i slike idu kroz optimizer.
4. Rešenje: ostaviti schema dok Search Console ne pokaže problem. Sečenje schema bi smanjilo bogate rezultate.
5. Otklonjeno: ne. Svesno ostavljeno.
6. Ponovljeni test: Lighthouse `/meni` Performance 100.

---

## LOW

### Nema automatskih testova u repou

1. Opis: nema unit, integration ni e2e skripti. Provere iz ovog audita su ručne komande i headless Chrome, nisu deo `npm test`.
2. Lokacija: `package.json`.
3. Posledica: sledeća izmena nema mrežu koja sama hvata regresiju.
4. Rešenje: kasnije dodati nekoliko Playwright scenarija (ulaz, jelovnik, telefon, 404). Nisu pisani u ovom prolazu da se ne predstave kao postojeći suite.
5. Otklonjeno: ne.
6. Ponovljeni test: nema test skripte. Nije označeno kao prolaz.

### Safari, Firefox i Edge nisu provereni

1. Opis: svi browser testovi su Chrome headless. iPhone Safari nije otvaran.
2. Lokacija: okruženje provere, ne kod.
3. Posledica: mogu ostati Safari-specifični pomeraji, posebno oko `100svh`, sticky trake i backdrop filtera.
4. Rešenje: jedan prolaz na stvarnom iPhone-u pre puštanja: početna, jelovnik, kontakt, hamburger.
5. Otklonjeno: ne.
6. Ponovljeni test: nije pokrenut van Chrome-a.

### HSTS nosi token `preload`

1. Opis: zaglavlje je `max-age=63072000; includeSubDomains; preload`. To samo po sebi ne prijavljuje domen na preload listu.
2. Lokacija: `next.config.ts`.
3. Posledica: ako se kasnije domen prijavi na listu, a neki poddomen nije na HTTPS, taj poddomen pukne na duže vreme.
4. Rešenje: ne prijavljivati preload dok konačni domen i svi poddomeni nisu na HTTPS.
5. Otklonjeno: nije dirano. Zaglavlje ostaje.
6. Ponovljeni test: zaglavlje je prisutno na lokalnom produkcionom odgovoru. Vercel na javnom hostu već dodaje i svoj HSTS.

### Instagram profil nije potvrđen iz ovog okruženja

1. Opis: link je `https://www.instagram.com/caffebistro_idolo/`. Zahtev odavde dobija 302 na Instagram login. To je zaštita Instagrama prema botovima, ne dokaz da je nalog pogrešan.
2. Lokacija: `SITE.instagram` u `lib/constants.ts`.
3. Posledica: ako je nalog preimenovan, link na sajtu bi bio zastareo. To odavde nije utvrđeno.
4. Rešenje: otvori link u svom pregledaču i potvrdi nalog.
5. Otklonjeno: ne.
6. Ponovljeni test: spoljašnji `HEAD` vraća 302 na login.

---

## Šta je otklonjeno u ovom prolazu

### Poznate ranjivosti Next.js i tranzitivnih paketa

1. Opis: projekat je bio na Next 16.2.10, sa prijavljenim propustima u proxy/middleware sloju i optimizaciji slika. `npm audit` je pre popravke prijavljivao kritične stavke.
2. Lokacija: `package.json`, `package-lock.json`.
3. Posledica: javni sajt bi radio na verziji sa poznatim propustima.
4. Rešenje: Next i `eslint-config-next` podignuti na ^16.5.2. `npm audit fix` bez `--force`.
5. Otklonjeno: da.
6. Ponovljeni test: `npm audit` prijavljuje 0. `npm run build` prolazi na 16.5.2. TypeScript u buildu prolazi. ESLint `--max-warnings 0` prolazi.

### Bezbednosna HTTP zaglavlja

1. Opis: odgovori nisu nosili CSP, HSTS, nosniff, Referrer-Policy, zaštitu od ugrađivanja u tuđi frejm ni Permissions-Policy. `X-Powered-By` je mogao da otkrije Next.
2. Lokacija: `next.config.ts`.
3. Posledica: clickjacking, MIME njuškanje i širi napad ako se pojavi XSS.
4. Rešenje: zaglavlja iz konfiguracije. `poweredByHeader: false`. Mapa je u `frame-src`. `frame-ancestors 'none'` i `X-Frame-Options: DENY`.
5. Otklonjeno: da, uz ograničenje inline CSP iz MEDIUM stavke.
6. Ponovljeni test: i 307 i 200 nose navedena zaglavlja. Stranice i mapa rade.

### Indeksiranje ulaza i dozvola za robots i sitemap

1. Opis: kapija je gutala i `robots.txt` i `sitemap.xml`. `/ulaz` je mogao da nasledi canonical početne.
2. Lokacija: `proxy.ts`, `app/robots.ts`, `app/ulaz/page.tsx`.
3. Posledica: Google ne bi dobio ni mapu sajta, a ulazna forma bi mogla da se poveže sa početnom.
4. Rešenje: matcher pušta `robots.txt` i `sitemap.xml`. Robots dozvoljava `/`, zabranjuje `/ulaz`, objavljuje sitemap. `/ulaz` ima `noindex, nofollow` i sopstveni canonical. Nije u sitemap-i.
5. Otklonjeno: da, za fajlove crawlera. Same stranice i dalje šifra drži, što je CRITICAL.
6. Ponovljeni test: bez kolačića, `robots.txt` i `sitemap.xml` vraćaju 200. `/ulaz` ima canonical na sebe i noindex.

### SEO meta i Schema.org

1. Opis: nedostajali su dosledni kanonski URL-ovi, jedinstveni opisi, WebSite, BreadcrumbList i Menu schema. Početni opis je zbijao previše ključnih reči.
2. Lokacija: `lib/seo.ts`, `components/JsonLd.tsx`, `app/layout.tsx`, stranice `app/page.tsx`, `app/meni/page.tsx`, `app/o-nama/page.tsx`, `app/galerija/page.tsx`, `app/kontakt/page.tsx`.
3. Posledica: slabiji isečci i slabija šansa za bogate rezultate restorana i jelovnika.
4. Rešenje: apsolutni title po strani, opis, canonical, Open Graph i Twitter Card sa slikom `lava-piletina.jpg`. JSON-LD: Restaurant i LocalBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, WebSite, BreadcrumbList, Menu, MenuSection, MenuItem. Offer samo kada je cena broj. Nema aggregateRating, nema priceRange, nema SearchAction. `<` u JSON-LD se enkodira.
5. Otklonjeno: da.
6. Ponovljeni test: pet javnih stranica ima po jedan `h1`, jedinstven title i canonical na `idolo.vercel.app`. Lighthouse SEO 100. Jezik dokumenta je `sr-Latn`.

### Pristupačnost koja je obarala Lighthouse

1. Opis: beli tekst na svetlom WhatsApp zelenom, footer ispod kontrasta AA, preloader progressbar bez imena, sitne kontrole slajdera, brand link čije se pristupačno ime nije poklapalo sa vidljivim tekstom, focus obris uklonjen na polju šifre.
2. Lokacija: `components/ui/Button.tsx`, `app/globals.css` (`--whatsapp-button`), `components/Footer.tsx`, `components/LegalFinePrint.tsx`, `components/Preloader.tsx`, `components/Hero.tsx`, `components/BrandCredit.tsx`, `app/ulaz/page.tsx`.
3. Posledica: Accessibility ispod 100 i teži tekst na tamnoj pozadini.
4. Rešenje: dugme koristi tamniji zeleni `#146c43` (svetli `#25d366` ostaje za tekst na tamnoj traci). Footer i pravni tekst podignuti na cream/55 i gold/70, u istoj paleti. Progressbar ima `aria-label="Učitavanje sajta"`. Kontrole slajda su 44 px. Brand link više nema pogrešan `aria-label`. `:focus-visible` je globalan.
5. Otklonjeno: da.
6. Ponovljeni test: Lighthouse Accessibility 100 na početnoj, `/meni`, desktopu i `/kontakt`. `color-contrast` nema preostalih stavki na početnoj.

### Tablet meni, preloader i smanjeno kretanje

1. Opis: između 768 i 1023 px nije bilo načina da se otvori navigacija. Uvod se vrteo na svakoj stranici. Hero autoplay nije gledao `prefers-reduced-motion`.
2. Lokacija: `components/Header.tsx`, `components/Preloader.tsx`, `components/Hero.tsx`, `components/MenuSection.tsx`, `app/globals.css`.
3. Posledica: tablet bez navigacije, ponovljeni uvod, kretanje koje korisnik ne želi.
4. Rešenje: hamburger do `lg`. Escape zatvara meni. Uvod jednom po sesiji (`sessionStorage`), pa se skida iz DOM-a. Reduced motion gasi autoplay, smooth scroll kategorija i CSS animacije, uključujući preloader.
5. Otklonjeno: da.
6. Ponovljeni test: na 390 i 768 px hamburger je tu i meni se otvara. Na 1024 px i šire desktop navigacija je vidljiva. Konzola bez grešaka.

### Stari URL jelovnika

1. Opis: `/jelovnik` nije bio kanonski put.
2. Lokacija: `next.config.ts`.
3. Posledica: stari link bi bio 404.
4. Rešenje: trajni 301 na `/meni`.
5. Otklonjeno: da.
6. Ponovljeni test: `GET /jelovnik` vraća 301 na `/meni`.

---

## 1. Bezbednost

Nema SQL-a, nema ORM-a, nema korisničkih stringova koji se lepe u upit. Jedini unos je šifra. Pogrešna šifra ne ispisuje unetu vrednost, samo „Pogrešna šifra.” `safeNextPath` prima samo putanju koja počinje jednim `/` i odbija `//` i `/ulaz`, pa spoljašnji `next` ne postaje open redirect na drugi host.

Nema API ruta, nema admina, nema IDOR površine, nema Supabase RLS. Server action za ulaz koristi Next proveru porekla. Greške se ne vraćaju sa stack trace-om u kodu koji je pregledan.

`.gitignore` ignoriše `.env*`, `.next`, `node_modules`, `.vercel`. U repou nema `.env` fajla. Aplikacija ne čita tajne iz env-a. Šifra je izuzetak i opisana je gore. U HTML i statičkom klijentskom bundlu šifra nije nađena.

CORS nije otvoren ka drugim originima jer nema javnog API-ja. `form-action` je `'self'`.

HTTPS na `*.vercel.app` radi Vercel. Aplikacija šalje HSTS. Preusmerenje HTTP na HTTPS za budući domen je podešavanje Vercela i DNS-a, ne nešto što lokalni Next sam radi.

Kolačić: HttpOnly, SameSite=Lax, Secure u produkciji, path `/`, 30 dana. Nema sesije osim tog kolačića.

Testne i debug rute nisu nađene. `console.log` u aplikacionom kodu nije ostavljen.

## 2. SEO

| Stranica | Title | H1 |
| --- | --- | --- |
| `/` | IDOLO Caffe Bistro \| Restoran u Kruševcu | Idolo / Caffe Bistro u Kruševcu (dva bloka) |
| `/meni` | Jelovnik \| IDOLO Caffe Bistro Kruševac | Jelovnik |
| `/o-nama` | O nama \| IDOLO Caffe Bistro Kruševac | Gradska oaza za svaki deo dana |
| `/galerija` | Galerija \| IDOLO Caffe Bistro Kruševac | Ukus, ambijent, atmosfera |
| `/kontakt` | Kontakt \| IDOLO Caffe Bistro Kruševac | Kako do nas |
| `/ulaz` | Ulaz \| IDOLO Caffe Bistro | Idolo, noindex |

Opisi pominju Kruševac, doručak, burgere, hranu, adresu i telefon prirodnom rečenicom. Nema niza „kafić Kruševac, bistro Kruševac, gde jesti…” u tekstu. Te fraze i dalje mogu da se nađu preko imena, grada i jelovnika, bez nabijanja.

Sitemap: početna, meni, o nama, galerija, kontakt. `lastModified` 16. decembar 2026. Ulaz nije u mapi. Jezik `sr-Latn`. URL-ovi su kratki i latinica. `/jelovnik` je 301.

Deljenje: OG i Twitter `summary_large_image`, slika lava piletina, 960×720. Alt fotografija jela uključuje ime jela, kategoriju i restoran.

Schema koristi samo podatke iz koda. Pice imaju tekstualnu cenu 24/32 cm u opisu, ne izmišljen jedan `Offer`. Nema izmišljenih zvezdica.

Interni linkovi stranica rade. Spoljašnji Wolt i DingDong vraćaju 200, uz ogradu za DingDong iz MEDIUM. Google mapa i `tel:` su na kontaktu.

Dinamički sadržaj: jelovnik je statički generisan, pa je u HTML-u, ne iza praznog klijentskog shell-a. Dok kapija stoji, Google taj HTML ne dobija.

Search Console: sajt može da se doda čim postoji javan host. Verifikacioni token nije ubačen jer nije izdat.

## 3. Brzina

Slike idu kroz `next/image`, formati AVIF i WebP. Hero i jelovnik koriste `sizes`. Preloader logo više nije `unoptimized`. Lazy je podrazumevani za slike koje nisu `priority`.

Fontovi: Barlow Condensed, Montserrat i Great Vibes preko `next/font`, sa `latin` i `latin-ext`, pa č, ć, š, ž i đ ulaze u fajl fonta.

Nema suvišnih UI biblioteka. Zavisnosti su Next, React i Tailwind. Keš i CDN su Vercelovi kad se deployuje. Lokalno nema posebnog CDN-a.

Animacije poštuju reduced motion. Hover scale na fotografijama je CSS, nije stalna animacija.

Layout shift na merenim stranicama je 0. LCP je naslov ili hero, oko 0,9 s mobilno u ovom okruženju. To nije merenje na sporoj 3G mreži korisnika. Lighthouse throttling je laboratorijski.

## 4. Funkcionalnost

Radi: navigacija, mobilni meni, kategorije jelovnika, cene koje postoje u podacima (RSD, sr-RS format), fotografije jela iz `lib/dish-images.ts` (69 referenci, nijedan fajl ne fali), galerija, click-to-call, mapa, Instagram link, WhatsApp, modal porudžbine, Wolt, 404 uz kolačić, povratak na početnu sa 404, direktno otvaranje podstranica uz kolačić.

Ne postoji, pa nije „pokvareno”: kontakt forma, rezervacija stola, admin, Facebook link.

Izgleda gotovo, a nije potpuno: tri predjela bez cene. DingDong bez dubokog linka. Kapija umesto javnog sajta.

Prazan okvir „Mesto za fotografiju” ostaje samo ako jelo traži sliku a nema je. Hrana sa `photos: true` ima fajl. Pića namerno nemaju fotografije.

## 5. Responsive

Proverene širine, Chrome: 320, 375, 390, 430, 768, 1024, 1440, 1920, 2560. Nema horizontalnog overflow-a na pet glavnih stranica. Hamburger do 1024, posle toga horizontalni meni. Touch kontrole koje su dirane imaju bar 44 px.

Vizuelni identitet (tamna podloga, zlato, krem) nije menjana paleta. Podignuta je samo neprozirnost već postojećih krem i zlatnih tonova tamo gde kontrast nije prolazio.

## 6. Sadržaj

Nije viđeno: lorem ipsum, „Welcome”, placeholder cene, pogrešan encoding za srpska slova u izvoru jelovnika. Valuta je dosledno RSD, pice imaju obe veličine u jednom natpisu.

Čorba je kremasta, sa začinskim biljem. Tanjir pršute je pršuta i masline, bez hleba u opisu. Tanjir sireva je sirevi, orasi i grožđe. Cene tih tri nisu dopisivane.

Pravopis celog jelovnika nije čitan reč po reč kao lektura. Imena brendova (Moët, Johnnie Walker, Frikom) ostavljena su kako su u cenovniku.

## 7. Pristupačnost

Lighthouse AA provere koje meri (kontrast, imena, mete, alt, hijerarhija) prolaze na testiranim stranicama. Dodatno u kodu: jedan `h1` po strani, `h2` kategorije, `h3` jela, `aria-expanded` na hamburgeru, `aria-modal` na porudžbini, labela na šifri, focus-visible, reduced motion.

Ovo nije potvrda punog WCAG 2.2 AA. Nije rađen ručni prolaz čitačem ekrana ni test samo tastaturom van Escape i focus prstena.

## 8. Privatnost

Danas sajt ne učitava analitičke ni marketinške kolačiće, jer tih skripti nema. Obavezan je samo kolačić kapije, i on nestaje kada kapija nestane. Mapa je treća strana. Pravni tekst firme je na kontaktu. Usaglašenost sa propisima nije potvrđena.

## 9. Marketing

Spremnost je „nije uključeno”, ne „pokvareno”. Konverzije se ne mere. Posle puštanja redosled je: javan sajt, konačan domen, Search Console, pa tek GA4 ili Pixel uz saglasnost. Google Business profil treba da se uskladi sa vama, ne sa nasumičnim izvodom.

## 10. Produkcija

`npm run build` prolazi. `turbopack.root` je zakucan na folder projekta, jer Next 16.5 inače pogrešno pogodi koren i `next dev` padne pre nego što nađe `next/package.json`. Nema TypeScript niti ESLint grešaka. U headless Chrome-u nema console ni pageerror na proverenim stranicama. Hidracija nije prijavila grešku u toj konzoli.

Env varijable aplikaciji nisu potrebne. Domen `idolo.rs` nije vezan za ovaj projekat. SSL na `idolo.vercel.app` je Vercelov. Favicon i apple ikona izlaze iz `app/icon.png` (build emituje `/icon.png` i `/apple-icon.png`); metadata takođe pokazuje logo.

Nema posebnog logging servisa. Rollback je prethodni Vercel deployment. Coming soon stranice nema. Privremena zaštita javnog dela jeste kapija i ona mora da se skine pred puštanje. Administrativne zaštite nema i nije dirana.

## 11. Komande

| Komanda | Rezultat |
| --- | --- |
| `npm run build` | prolazi, Next 16.5.2, 12 statičkih ruta i dinamički `/ulaz` |
| `npx tsc --noEmit` | prolazi |
| `npx eslint . --max-warnings 0` | prolazi |
| `npm audit` | 0 ranjivosti |
| unit / integration / e2e | nema ih u projektu, nisu pokrenuti |
| Lighthouse | brojevi u odeljku „Kako je proveravano” |
| linkovi i širine | Chrome headless, opisano gore |
| destruktivni testovi i produkciona baza | nisu rađeni, baze nema |

---

## Ručno, van koda

1. Ti kažeš kada da se skine kapija. Tek tada brisati `proxy.ts` granu, `/ulaz` i tajnu. Ne puštati dok to stoji.
2. Vercel: projekat već servira `idolo.vercel.app`. Nema env varijabli za unos. Posle promene koda, deploy je novi push na granu koju Vercel prati. Ovaj audit nije push-ovan, da tri jela bez cene i još uvek zaključan sajt ne odu na živu adresu bez tvog znaka.
3. DNS: ne preusmeravati `idolo.rs` na ovaj projekat dok ne bude tvoj i dok apex i `www` ne pokazuju ovde. Onda u Vercelu dodati domen, sačekati sertifikat, podesiti jedan host kao kanonski, i tek onda promeniti `SITE.url`.
4. Google Search Console: dodati konačni host, verifikovati, poslati `https://<host>/sitemap.xml`. Dok je kapija uključena, slanje mape neće indeksirati stranice.
5. Google Business: potvrdi naziv, Kajmakčalanska 2, 069/173-88-00 i radno vreme. Javi ako nešto od toga nije tačno.
6. Pošalji cene za čorbu, tanjir pršute i tanjir sireva, i DingDong link ako postoji.
7. GA4, GTM i Meta Pixel: tek sa ID-jem i tekstom saglasnosti. Ne lepi ih u layout pre toga.
8. Supabase: ne koristi se. Nema šta da se podesi.
9. Alergeni i politika privatnosti: tvoj tekst, ako želiš da stoje na sajtu.

## Odluka

**NOT READY FOR PRODUCTION**

Aplikacija je tehnički stabilna i brza iza šifre. Javno puštanje čeka skidanje kapije, tvoje cene za tri predjela, i domen koji stvarno pripada ovom sajtu. Dok je `idolo.rs` tuđa prodavnica, kanonski URL ostaje `https://idolo.vercel.app`.
