# Campro s.r.o. – prehľad práce na novom webe

Súhrn toho, čo sa v projekte urobilo: z čoho sa vychádzalo, čo sa zmenilo, ako je web postavený a čo ostáva otvorené.
Stav k 1. 12. 2026.

---

## 1. Východisko

- Pôvodný web **campro.sk** beží na Next.js (Tailwind) na Netlify.
- Cieľ: prepísať ho do **statického HTML/CSS/JS**, ktorý pôjde nahrať cez FTP. Pritom upraviť obsah a dizajn jednotlivých stránok.
- Dizajn ostáva v štýle pôvodného webu: písmo Montserrat, modrá `#1c7bd1`, biele karty s jemným tieňom, zaoblené rohy. Cieľom nebolo „modernejšie“, ale jednotné.

### Dohodnuté pravidlá
- Neodstraňovať prvky, ktoré nie sú výslovne na odstránenie.
- CTA = len tlačidlo **„Kontaktujte nás“**, bez „nezáväznej ponuky“ a bez tlačidiel s telefónom.
- Nevymýšľať obsah. Čo je domyslené, treba označiť.
- Skúsenosti všade **12+ rokov**.

---

## 2. Štruktúra projektu

```
Campro/
├── index.html                  Homepage
├── elektroinstalacie.html      Elektroinštalácie
├── fotovoltika.html            Fotovoltika
├── blog.html                   Zoznam článkov
├── blog-solarna-energia.html   Článok „Prečo je solárna energia výhodná?“
├── blog-solarne-panely.html    Článok „Solárne panely: Dlhá životnosť…“
├── kontakt.html                Kontakt + formulár
├── .htaccess                   Adresy bez .html + presmerovania (pozri nižšie)
├── sitemap.xml                 Mapa stránok pre Google (7 adries)
├── robots.txt                  Odkaz na sitemap
├── css/style.css               Spoločné štýly pre všetky stránky
├── js/main.js                  Spoločné skripty
└── assets/
    ├── img/                    Obrázky webu (WebP), logo, favicon
    │   └── partneri/           Logá partnerov a zákazníkov
    ├── _originaly/             Pôvodné JPG/PNG pred prevodom do WebP (na web nepatria)
    └── Na splátky … Tatra banka.html   Uložená stránka banky (len podklad, na web nepatrí)
```

### CSS – hlavné premenné (`:root`)
`--blue #1c7bd1`, `--blue-dark #1667b1`, `--blue-deep #0d3f73`, `--blue-50 #eef5fc`, `--blue-100 #d9e9f8`, `--ink #0f172a`, `--text #334155`, `--muted #64748b`, `--line #e2e8f0`, `--bg-soft #f8fafc`, `--radius 16px`, `--shadow`.

### JavaScript (`js/main.js`)
- Hlavička dostane pozadie po scrollnutí (`.is-scrolled`).
- Mobilné menu (burger).
- Slideshow v hlavičke homepage + jemný parallax.
- Pás s logami partnerov – zdvojenie pre plynulú slučku.
- Animácia objavenia sekcií pri scrolle (`.reveal` → `.is-visible`).
- **FAQ** – plynulé otváranie a zatváranie (vypne sa pri „reduced motion“).
- Aktuálny rok v pätičke.
- Animácia počítadla čísel bola odstránená.

---

## 3. Čo sa urobilo – po stránkach

### Spoločné pre celý web
- **Menu (horné, mobilné, pätička):** Domov · Elektroinštalácie · Fotovoltika · Blog · Kontakt.
  - V hornom a mobilnom menu je položka premenovaná na **„Fotovoltika & nabíjačky“**. Rovnako aj v pätičke.
  - Odstránené: **Stavebné práce**, **Partneri**.
  - Všetky odkazy vedú na lokálne `.html` stránky.
- **E-mail** zmenený na `campro@campro.sk` (pätička všetkých stránok, kontakt, meta popis kontaktu).
- **Všetky tlačidlá „Kontaktujte nás“** vedú na `kontakt.html` (na webe `/kontakt`).
- **Interné odkazy sú s `.html`** (`index.html`, `fotovoltika.html` …), aby prekliky fungovali aj lokálne (VS Code / Live Server, otvorenie súboru). Na ostrom webe `.htaccess` adresu s `.html` presmeruje 301 na verziu bez prípony, takže návštevník aj Google vidia rovnaké adresy ako na pôvodnom campro.sk (`/fotovoltika`, `/kontakt` …). Každá stránka má `<link rel="canonical">` na https://campro.sk/… (bez `.html`).
  - Daň za to: každý klik medzi stránkami na ostrom webe prejde jedným presmerovaním navyše.
- **Fotky v hlavičkách stmavené** pre lepšiu čitateľnosť textu (prekrytie 78 % / 55 % / 55 %).
- **Obrázky prevedené do WebP**, fotky zmenšené na max. 1920 px. Spolu približne 3,8 MB → 1,6 MB. Originály sú v `assets/_originaly/`.
- **Responzívna kontrola** všetkých stránok pri 375 / 768 / 1024 px. Nič nepreteká do strany. Opravené:
  - veľkosť nadpisov v hlavičkách na mobile,
  - formulár v kontakte na mobile,
  - zarovnanie riadkov s ikonou štítu,
  - karty systémov na Fotovoltike na tablete,
  - karta „Čoskoro“ na blogu na tablete.

### Homepage (`index.html`)
- **Hlavička:** nadpis „Upravte svoju nehnuteľnosť!“ (opravený preklep). Nový text: „Kompletné elektroinštalácie a fotovoltické systémy pre domácnosti aj firmy. Od návrhu cez montáž až po revíziu.“ Bez zmienky o stavebných prácach.
- **Pás partnerov:** 6 log (4ka, AJ, Greenway, X-BIONIC, Arboria, SWAN). **Woodcote odstránené.**
- **Sekcia Kto sme / O nás:**
  - Nadpis „Profesionálne elektroinštalácie a fotovoltika“ a úvodný odsek o firme.
  - Riadok s lokalitou (Trnava a okolie / západné Slovensko).
  - 3 čísla: **12+** rokov skúseností · **300+** dokončených projektov · **Na kľúč** od návrhu po revíziu. Na mobile sú pod sebou a centrované.
  - Fotka realizácie (bez odznaku 12+, aby sa neopakoval).
  - **„Kde nájdete našu prácu“** – 4 karty s logami v poradí: Arboria, 4ka, AJ Products, X-BIONIC® SPHERE (Šamorín). Prúdy a Optotune boli doplnené a neskôr odstránené.
  - Zvýraznený riadok o rodinných domoch a menších prevádzkach.
  - **„Ako pracujeme“** – úvodný text a 4 dlaždice: Žiadne polovičné riešenia, Dlhá životnosť práce, Široký záber odborov, Osobný prístup.
- **Naše služby:** len 2 dlaždice (Elektroinštalácie, Fotovoltika a nabíjacie stanice), bez „Viac o službe“.
- **Hlavička** spomína aj nabíjacie stanice pre elektromobily.
- **CTA banner** (modrý, v sivej sekcii služieb): „Máte záujem o naše služby alebo potrebujete poradiť? / Ozvite sa nám – spoločne nájdeme riešenie pre váš projekt.“
- **Odstránené:**
  - sekcia „Čo hovoria naši klienti“,
  - „Čomu sa venujeme“,
  - spodný blok s benefitmi.

### Elektroinštalácie (`elektroinstalacie.html`)
- **Hlavička:** výška 64vh, približne o 25 % nižšia ako homepage. Fotka rozvádzača s káblami.
  - Text: „Kompletné elektroinštalácie pre rodinné domy, byty, firmy aj bytové projekty – od silnoprúdu a rozvádzačov cez dátové siete až po revízie. Zabezpečujeme novostavby, rekonštrukcie aj servis existujúcich elektroinštalácií.“
- **Elektroinštalačné práce:** grid 8 kariet (ikona a nadpis v riadku, jedna veta popisu):
  - Slaboprúdové rozvody a dátové siete
  - Silnoprúdové rozvody do 1000 V
  - Výroba a montáž rozvádzačov
  - Bezpečnostné a dorozumievacie systémy
  - Výkopové práce pre káblové trasy
  - Montáž bleskozvodov
  - Revízie elektroinštalácií
  - Nabíjacie stanice pre elektromobily (zelená ikona)
- **Riadok o normách:** „Všetky práce realizujeme podľa platných technických noriem STN a EN. Ku každej realizácii zabezpečíme potrebnú revíznu dokumentáciu.“
- **Banner Stavebné práce:** „Postaráme sa aj o stavebné práce“, napríklad sadrokartónové konštrukcie, kazetové podhľady či maliarske práce (tučne). Vpravo mozaika 3 fotiek: montáž podhľadu, sadrokartón, striekanie farby.
- **Pre koho pracujeme:** 4 karty (Rodinné domy a byty, Firmy a prevádzky, Developeri, Elektromobilita so zelenou ikonou a zeleným odkazom na Fotovoltiku). Pod nimi CTA: „Plánujete elektroinštaláciu alebo potrebujete poradiť?“
- **Časté otázky:** 5 otázok s animáciou otvárania.
- Karta Nabíjacie stanice, karta Elektromobilita aj FAQ odkazujú na `fotovoltika.html#nabijacie-stanice`.
- **Odstránené:** referencie a pôvodné fotky v službách.

### Fotovoltika (`fotovoltika.html`) – nová stránka
- **Hlavička:** rovnaká výška ako Elektroinštalácie, fotka vlastnej realizácie z pôvodného webu.
- **Fotovoltika na kľúč:** 6 kariet (návrh a výpočet ekonomiky, montáž a zapojenie, elektroinštalačné úpravy, revízia, pripojenie do distribučnej siete, poradenstvo k dotáciám).
- **Riadok:** komponenty SOLAX dodávané spoločnosťou Gienger Group.
- **Banner „Fotovoltika na splátky“:**
  - Online úver Na splátky od Tatra banky, 100 – 40 000 €, 6 – 96 mesiacov.
  - Povinné upozornenie „Úver nie je zadarmo.“
  - Logo Tatra banky („V spolupráci s Tatra bankou“), fotka realizácie.
- **Aké systémy realizujeme:** hybridné, ostrovné, on-grid bez batérií. CTA: „Zaujíma vás fotovoltika alebo nabíjacia stanica? / Ozvite sa nám – radi vám poradíme a pomôžeme vybrať vhodné riešenie.“
- **Časté otázky:** 6 otázok (výber systému, dotácie, komponenty, pripojenie do siete, splátky, nabíjacia stanica).
- **Banner „Nabíjacie stanice pre elektromobily“** (zelený, `id="nabijacie-stanice"`, nad CTA v sekcii Aké systémy realizujeme): predaj a montáž nabíjacích staníc a wallboxov pre rodinné domy, bytové domy aj firmy, kompletná elektroinštalácia, úprava rozvádzača, navýšenie príkonu. Pod tým 4 položky: Rodinné domy, Bytové domy, Firmy, Verejné nabíjacie stanice. Fotka `assets/img/elektronabijacka.webp` (Zaptec, Unsplash – originál v `_originaly/zaptec-2jRNVr0ac7s-unsplash.jpg`; predchádzajúca fotka `_originaly/Elektronabijacka.jpg` sa nepoužíva).
- **Hlavička:** nadpis „Fotovoltika & nabíjačky“, text: „Fotovoltické systémy na kľúč pre domy aj firmy – pre úsporu energie a väčšiu nezávislosť. Od návrhu a výpočtu ekonomiky cez montáž až po revíziu. Zabezpečujeme aj predaj a montáž nabíjacích staníc pre elektromobily.“ FAQ o nabíjačke odkazuje na banner.
- **Odstránené:** referencie.

### Blog (`blog.html` + 2 články) – prenesené 1:1
- Zoznam s 2 článkami a kartou „Ďalšie články pripravujeme“.
- Texty článkov presne ako na pôvodnom webe, vrátane pôvodných preklepov: „súčastnosti“, „poterbných“, „vašeho“, „Boom“.
- **Odstránené:** nefunkčné (súkromné) YouTube video SolaX.
- Názvy súborov zodpovedajú starým adresám `/blog-solarna-energia` a `/blog-solarne-panely`.

### Kontakt (`kontakt.html`) – nová stránka
- **Hlavička:** výška ako na pôvodnom webe (približne 300 px), bez vety pod nadpisom.
- **Formulár:** nadpis „Máte záujem alebo potrebujete poradiť?“, pod ním „Napíšte nám a radi vám pomôžeme.“ Polia: meno, email, telefón, predmet, správa.
- **Vpravo karty:** adresa, telefóny, e-mail, otváracie hodiny, obchodné údaje (IČO, DIČ, IČ DPH).

### Adresy a presmerovanie (`.htaccess`)
- `/fotovoltika` a pod. sa potichu zobrazia zo súboru `fotovoltika.html` – adresy ostávajú rovnaké ako na pôvodnom webe.
- `/stranka.html` → `/stranka`, `/stranka/` → `/stranka`, `/index.html` → `/` (301).
- `/nasi-partneri` → homepage (301). Stránka Partneri bola zrušená.
- Otestované na lokálnom Apache 2.4 – všetky pravidlá vracajú správne kódy (200/301/404).
- Funguje len na Apache hostingu. Súbor patrí do koreňa webu vedľa `index.html`.

---

## 4. Otvorené body / na doriešenie

1. **Kontaktný formulár zatiaľ nič neodosiela.** Treba serverový skript (napr. PHP), ktorý pošle správu na `campro@campro.sk`.
2. **Staré adresy** – vyriešené, okrem `/stavebne-prace`: táto stránka nemá v novom webe náhradu a skončí 404. Zvážiť 301 na `/elektroinstalacie` (je tam banner Stavebné práce).
3. **Logo Tatra banky** je vystrihnuté z ich oficiálneho banneru. Na ostrý web je lepšie oficiálne logo od banky (ideálne SVG). Banner smie byť na webe len pri platnej zmluve o službe Na splátky TB.
4. **Nabíjacie stanice** – hotové vrátane fotky.
5. **Preklepy v článkoch blogu** – zatiaľ ponechané 1:1, dajú sa opraviť.
6. **Na kontrolu (domyslený obsah):** odpovede vo FAQ na Elektroinštaláciách aj Fotovoltike, „batérie“ v karte Montáž, popisy zákazníkov („telekomunikačná spoločnosť“, „stály partner“).
7. **`<title>` a meta popis Fotovoltiky** sú z pôvodného webu (spomínajú „úsporu až 90 %“ a nabíjacie stanice). Treba ich prehodnotiť.
8. ~~Názov homepage a text o firme v pätičke~~ – opravené (Elektroinštalácie, Fotovoltika, Nabíjacie stanice).
9. **Pred nahratím na FTP** nenahrávať `assets/_originaly/`, `assets/Na splátky … Tatra banka.html` ani tento súbor.
10. Zvážiť lokálne hostovanie písma Montserrat (rýchlosť, GDPR) a štruktúrované dáta pre Google (LocalBusiness, FAQPage).
