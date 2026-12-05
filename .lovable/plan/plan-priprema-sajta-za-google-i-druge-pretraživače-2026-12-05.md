# Plan: priprema sajta za Google i druge pretraživače

## Šta sam našao pregledom

Provjereno u kodu, ovo trenutno ne valja:

1. Podaci koje Google čita o ordinaciji su probni: adresa „Ulica Primjer 123“, telefon „+387-51-123-456“, radno vrijeme „08:00–20:00“. Pravi podaci su Branka Popovića 186, +387 51 370 530, 09:00–19:00.
2. Opis i ključne riječi početne stranice još pominju „Pet Shop“ i „Zakažite termin danas!“, a toga na sajtu nema.
3. Jezik stranice je označen kao bosanski (`bs`), a sajt je na srpskom.
4. Ne postoji mapa sajta (`sitemap.xml`), a `robots.txt` je ne navodi.
5. Slika za dijeljenje linka pokazuje na `vethealth.ba/og-image.jpg`, a taj fajl ne postoji, pa Viber, Facebook i ostali ne prikazuju sliku.
6. Svaka adresa na sajtu isporučuje isti početni fajl. Naslov i opis pojedinačne stranice (blog članak, usluga, O nama…) upisuju se tek kad se učita JavaScript. Google to uglavnom pročita, ali Bing, Viber, Facebook i WhatsApp ne, pa za svaki link vide naslov početne stranice.
7. Sve stranice nasljeđuju istu „kanonsku“ adresu `https://vethealth.ba` (početnu), što Google-u govori da su blog članci i usluge kopije početne stranice.
8. Početna stranica nema sopstveni naslov i opis po jeziku.
9. Stara stranica `/services` i dalje je dostupna i prikazuje isti sadržaj kao „Naše usluge“ (`/cjenovnik-usluga`), što je dupli sadržaj.
10. Stranica „nije pronađeno“ je na engleskom, nije označena da se ne indeksira, i nema meni ni podnožje.
11. Naziv brenda nije ujednačen u naslovima: negdje „VetHealth.ba“, negdje „Veterinarska Ordinacija“, a klijent koristi „VEThealth“. Naslovi usluga završavaju se opštim „| Veterinarska Ordinacija“, a blogova „| Blog“.

## Šta ću uraditi

### 1. Tačni podaci o ordinaciji za Google
- Zamijeniti probne podatke pravim: pun naziv, adresa, telefon, email, radno vrijeme (Pon–Pet 09:00–19:00, Sub 09:00–14:00), Facebook i Instagram, link na Google mape, logo i fotografija.
- Dodati opis sajta kao cjeline (naziv „VEThealth“), da Google zna koje ime da prikaže u rezultatima.
- Podaci se pri izradi sajta čitaju iz istog fajla kao i ostatak sajta, pa promjena telefona ili radnog vremena automatski važi i ovdje.

### 2. Početna stranica
- Novi naslov i opis bez „Pet Shop“ i zakazivanja, sa uslugama koje stvarno postoje.
- Oznaka jezika `sr`, oznaka za dijeljenje `sr_RS`.
- Nova slika za dijeljenje linka (1200 × 630) napravljena od fotografije sa početne, sa logom.

### 3. Svaka stranica dobija svoj naslov, opis i adresu već u samom fajlu
Pri izradi sajta, za svaku javnu stranicu pravi se poseban fajl sa ispravnim naslovom, opisom, kanonskom adresom i podacima za dijeljenje:
- Početna, O nama, Naše usluge, Blog, Kontakt
- 7 stranica usluga
- 7 blog članaka (sa slikom članka kao slikom za dijeljenje)

Tako i pretraživači i aplikacije koje ne pokreću JavaScript vide tačne podatke. Novi blog ili usluga koju dodam ubuduće automatski dobija svoj fajl.

Dodatno po tipu stranice:
- Blog članak: podaci o članku (naslov, slika, datum, autor, izdavač).
- Usluga i blog članak: putanja („Početna › Usluge › Hirurgija“), koju Google prikazuje umjesto gole adrese.
- Početna: postojeća pitanja i odgovori označeni kao FAQ.

### 4. Mapa sajta i robots.txt
- `sitemap.xml` se pravi automatski pri svakoj izradi sajta, sa svih 19 stranica.
- Datum izmjene navodi se samo za članak o sterilizaciji, jer jedino on ima stvaran datum. Za šest novih članaka datume sam ranije sam odredio, pa ih u mapu ne stavljam.
- U `robots.txt` dodajem adresu mape sajta.

### 5. Uklanjanje duplog sadržaja i loših adresa
- `/services` preusmjerava na „Naše usluge“.
- Stranica „nije pronađeno“: na srpskom, u izgledu sajta, sa linkovima na glavne stranice i oznakom da se ne indeksira.

### 6. Ujednačeni naslovi
Svi naslovi po istom obrascu, na sva tri jezika:
- Početna: „VEThealth – Veterinarska ambulanta Banja Luka“
- Ostale: „O nama | VEThealth Banja Luka“, „Hirurgija | VEThealth Banja Luka“, „Upala uha kod pasa | VEThealth Banja Luka“
- Opisi do oko 155 znakova, bez „Zakažite termin“.

### 7. Provjera
- Izgraditi sajt i provjeriti da svaki od 19 fajlova ima tačan naslov, opis i kanonsku adresu, te da je `sitemap.xml` ispravan.
- Provjeriti strukturirane podatke (ispravan format, tačne vrijednosti).
- U pregledu otvoriti početnu, jednu uslugu, jedan blog i nepostojeću adresu.
- Provjeriti da sve fotografije na javnim stranicama imaju opis (alt) i dopuniti gdje fali.
- Pokrenuti SEO pregled projekta i popraviti što još prijavi.

## O podlinkovima ispod glavnog rezultata

Google ih dodjeljuje sam i ne mogu se uključiti kodom. Ovaj plan sređuje sve na šta možemo uticati: jasne i različite naslove stranica, jednu adresu po stranici, mapu sajta, putanje i tačne podatke o ordinaciji. Posebnu oznaku za meni (`SiteNavigationElement`), koju sam ranije pomenuo, ne dodajem jer je Google ne koristi za podlinkove.

## Šta ostaje tebi nakon objave

1. Povezati domen `vethealth.ba` na Cloudflare-u.
2. Prijaviti sajt u Google Search Console i tamo poslati `https://vethealth.ba/sitemap.xml`.
3. Napraviti ili preuzeti Google Business profil sa istim nazivom, adresom i telefonom kao na sajtu.

## Pretpostavke

- Konačna adresa sajta je `https://vethealth.ba`. Ako bude drugačija, mijenja se na jednom mjestu.
- Pretraživači vide srpsku verziju. Engleski i njemački se biraju na samom sajtu i nemaju svoje adrese, pa se ne indeksiraju odvojeno. To ostavljam tako.
- Datumi šest novih blog članaka (8–13. novembar) prikazani su na sajtu i ući će u podatke o članku. Ako želiš prave datume, pošalji ih.

## Tehnički detalji

- `src/config/site.ts`: `SITE_URL`, naziv brenda i podrazumijevana slika za dijeljenje; koriste ga komponente i skripta za izradu.
- `src/components/Seo.tsx`: zajednička komponenta (Helmet) za `title`, `description`, `canonical`, `og:*`, `twitter:*`, opcioni `noindex` i JSON-LD. Zamjenjuje ručne `<Helmet>` blokove u `Index`, `AboutPage`, `PriceListPage`, `ServiceDetailsPage`, `BlogPage`, `BlogPostPage`, `ContactPage`, `NotFound`.
- `index.html`: `lang="sr"`, novi title/description, `og:locale sr_RS`, `og:site_name`, ispravan `og:image`; iz statičkog fajla uklanjam `canonical`, `og:url` i JSON-LD jer ih po stranici upisuje skripta, da ne bi postojala dva kompleta.
- `scripts/generate-static-seo.mjs`, pokreće se nakon `vite build` (`"build": "vite build && node scripts/generate-static-seo.mjs"`):
  - čita `src/data/content.json` i `src/i18n/sr.json`;
  - za svaku rutu kopira `dist/index.html` i zamjenjuje head oznake i JSON-LD, pa upisuje `dist/<ruta>.html` (Cloudflare Pages tako služi adresu bez završne kose crte i bez preusmjeravanja);
  - upisuje `dist/sitemap.xml`; `<lastmod>` samo gdje `updated_at` postoji i razlikuje se od izmišljenog `published_at`, nikad datum izrade.
  - JSON-LD: `VeterinaryCare` + `WebSite` (početna), `FAQPage` (početna), `BlogPosting` (članci), `BreadcrumbList` (usluge, članci). Bez `geo` koordinata jer ih nemam; koristi se `hasMap`.
- `public/robots.txt`: dodati `Sitemap: https://vethealth.ba/sitemap.xml`.
- `public/_redirects`: iznad postojećeg SPA pravila dodati `/services /cjenovnik-usluga 301`; u `App.tsx` ruta `/services` postaje `<Navigate replace>`. Ruta `/services/:slug` ostaje.
- `public/og-image.jpg`: 1200 × 630, ispod 300 KB.
- Tekstovi naslova i opisa u `src/i18n/{sr,en,de}.json` (dodati `home.seoTitle` / `home.seoDescription`).
- `AGENTS.md`: pravilo da se SEO head i sitemap generišu skriptom nakon builda iz `content.json`.
- Ograničenje: tijelo stranice i dalje se iscrtava JavaScriptom; u fajlovima su unaprijed samo head oznake i strukturirani podaci. Puno iscrtavanje sadržaja na serveru tražilo bi prelazak na drugi šablon i nije dio ovog plana.
