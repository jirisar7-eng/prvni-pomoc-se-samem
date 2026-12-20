# První pomoc se Samem — návrh celého webu

Stav: návrh ke schválení Jiřím, 20. 12. 2026 (Europe/Prague). Jen lokálně,
nic není nasazené ani publikované. Obsah NOT_VERIFIED — odborná a právní
revize nutná před veřejným spuštěním.

Klikací návrh: `navrh-webu.html` (jeden soubor, obrázky i data uvnitř,
zdroj `navrh-webu-src.html`, data z `src/obsah.mjs`).

## Rozhodnutí Jiřího 20. 12. 2026

**Bude to pouze web. Žádná PWA, žádná APK.**

Důsledky, se kterými návrh počítá:

- Žádná instalace, žádný obchod s aplikacemi, žádný manifest ani service
  worker, žádný offline slib. Web se otevírá z odkazu, záložky nebo QR kódu.
- Místo offline krizové stránky: tištěná krizová karta (papír funguje bez
  internetu) a velké tlačítko **Volat 112** (tel: odkaz) v hlavičce i pevně
  dole na mobilu.
- Žádný účet a žádný PIN: uživatel je dospělý. Krizová karta, pokrok
  v nácviku i nastavení (jazyk, písmo, kontrast) zůstávají jen v prohlížeči
  (localStorage), nic se neposílá na server ani nesynchronizuje.
- Aktualizace obsahu na jednom místě pro všechny návštěvníky; správa přes
  Synthesis Control jako CMS, přepínače výchozí vypnuté.
- Synthesis ID nanejvýš později jako volitelný účet — návrh s ním nepočítá
  (otevřená otázka pro Jiřího).

## Pro koho

Dospělí, senioři a pečující, bez horní věkové hranice. Důstojný tón bez
zdětinštění. Základ přístupnosti: písmo 19 px (přepínač A+ na 22 px),
řádkování 1,55, tlačítka min. 56 px, vysoký kontrast na přepínač, čtení
kroků nahlas (hlas prohlížeče CZ/SK), ovládání klávesnicí, žádná animace
ani blikání, žádné časové limity.

## Mapa webu

| Stránka | URL (návrh) | Obsah |
|---|---|---|
| Domov | `/` | Slib webu, 3 cesty (teď / nácvik / karta), tísňová čísla, 6 situací, proč jen web |
| Co dělat teď | `/ted` | Krizový rozcestník: co vidíte → kroky; Volat 112 nahoře; není to diagnóza |
| Situace | `/situace` | 10 situací, hledání, okruhy: ohrožení života / doma a u seniorů / venku a v horku |
| Detail situace | `/situace/<id>` | Kdy volat, 4 kroky, přečíst nahlas, nacvičit tuto situaci |
| Nácvik | `/nacvik` | Jedna otázka najednou, 3 odpovědi, vysvětlení, pokrok jen v prohlížeči, bez známek |
| Krizová karta | `/krizova-karta` | Formulář jen lokálně, náhled a tisk na ledničku/peněženku, smazání z prohlížeče |
| Pro pečující | `/pro-pecujici` | 3 kroky pro rodinu, kontrola lékárničky, společný nácvik |
| Více | `/vice` | Přístupnost a nastavení, o projektu, stav revize, soukromí, kontakt, časté otázky |
| Slovenština | `/sk/…` | Celý web zrcadlově SK (Prvá pomoc so Samom) |

Hlavička: logo, navigace (Domov, Co dělat teď, Situace, Nácvik, Krizová
karta, Pro pečující, Více), přepínač CZ/SK, A+, červené **Volat 112**.
Na mobilu navíc pevné tlačítko Volat 112 dole. Patička: web, důvěra
(o projektu/revize/soukromí/přístupnost/kontakt), rodina Sama.

## Obsah

10 situací z `src/obsah.mjs` CZ+SK: bezvědomí, bolest na hrudi/infarkt,
mrtvice, silné krvácení, dušení, popálenina, pád seniora, těžká alergie,
přehřátí/úpal, nízký cukr. Každá: kdy volat + 4 kroky + nácviková otázka.
Tísňová čísla 112/155/150/158 jako tel: odkazy.

Pravidla obsahu: nikdy netvrdit, že je pomoc na cestě; vždy odkaz na pokyny
operátora; pravdivé označení NOT_VERIFIED do revize; obrázky jen klidné
scény se Samem, žádné zranění ani zdravotnické postupy v obrázku
(`assets/KONTROLA-ASSETU-2026-12-20.md`, 4/4 PASS).

## Vzhled

Paleta rodiny Sama: pozadí #EEF6F3, zelená #1F7A68 / tmavá #14594C,
červená #B42318 jen pro 112 a lékárničku, jantarová #E9A820 pro zvýraznění,
modrá #356FA3 doplňkově. Karty bílé, rádius 20 px, jeden jasný děj na
stránku. Obrázky: hero (Sam + lékárnička), telefon (nácvik), senior
v křesle (domov, pečující), otevřená lékárnička (pečující).

## Technika (návrh realizace po schválení)

- Statický web (HTML/CSS/JS, modulární zdroj jako dosud), jeden backend
  není potřeba; obsah jako data CZ+SK, editovatelný z Controlu.
- Rychlé načtení, noindex do revize a schválení konkrétní verze Jiřím.
- Žádné sledování, žádné zdravotní údaje na serveru; právní rámec dle
  Táta má právo.
- Testy obsahu a logiky dál v `testy/`; vizuální kontrola mobil 390 px
  i desktop před každým vydáním.

## Otevřené otázky pro Jiřího

1. Adresa webu: vlastní subdoména, např. `pomoc.tatovacesta.cz`?
2. Synthesis ID později jako volitelný účet, nebo trvale bez účtu?
3. Kdo provede odbornou revizi obsahu a v jakém pořadí situací?

## Ověření návrhu 20. 12. 2026

Screenshoty prohlédnuté vlastníma očima (headless Chromium, lokálně):
mobil 390×844 domov/situace/detail/nácvik/karta/více a desktop 1280×900
domov — `screenshoty/navrh-webu-*.png`. Po opravě hlavičky (zalomení
navigace na desktopu, posuvník navigace na mobilu) bez ořezů a překryvů;
pevné tlačítko Volat 112 na mobilu záměrně překrývá spodní okraj obsahu
při posouvání, hlavní obsah má spodní odsazení. Test na zařízení Jiřího
NOT_VERIFIED.

## Úprava návrhu podle AUDIT 01 (20. 12. 2026, na pokyn Jiřího)

GPT i Gemini: (a) pouze web CONDITIONAL PASS, (b) návrh CONDITIONAL PASS,
(c) stavět lokálně INSUFFICIENT EVIDENCE. Zapracováno do návrhu:

- **155 primárně**, 112 jako alternativa vedle něj (hlavička, pevné tlačítko,
  krizový rozcestník, detail, karta, patička); CZ/SK hierarchii potvrdí revize.
- **Zástava oběhu a KPR** jako samostatná první krizová cesta (kroky zatím
  z existujícího obsahu bezvědomí, dál NOT_VERIFIED do odborné revize);
  katalog výslovně není úplný seznam nouzových stavů.
- Navigace zkrácená na 6 položek (Pro pečující přes Domov, patičku a Více),
  stránka Více má kotvy na sekce.
- Krizová karta: datum aktualizace a varování o osobních údajích na výtisku,
  výzva ke kontrole po změně léků.
- Přístupnost: prefers-reduced-motion, viditelný focus i na červeném
  tlačítku, hláška při nedostupném čtení nahlas, větší spodní odsazení kvůli
  pevnému tlačítku; cíl WCAG 2.2 AA a test se seniory při stavbě.
- Životní cyklus obsahu na stránce Více (autor, recenzent, zdroj, verze,
  datum revize, stavy DRAFT → EXPERT_REVIEW → APPROVED → PUBLISHED →
  REVIEW_DUE, okamžité stažení).
- Synthesis ID: návrh počítá s trvale bez účtu (doporučení obou auditorů),
  konečné rozhodnutí Jiřího.
- Při stavbě: inventura celého projektu před úklidem (vč. metadat a textů),
  tiskové a zařízení testy, nic veřejně do revize (noindex není ochrana).

Ověření úpravy: screenshoty `screenshoty/navrh-webu2-*.png` mobil 390×844
(domov, teď, situace, KPR, karta, více) a desktop 1280×900 prohlédnuté
vlastníma očima 20. 12. 2026; Sam, texty i tlačítka 155/112 bez ořezů.

## Stavba webu 20. 12. 2026 (schváleno Jiřím)

Jiří schválil upravený návrh („Schvaluju, postav web lokálně“). Web je
postavený jen lokálně v `web/` jako verze 0.4.0 podle tohoto návrhu:
inventura a úklid kostry hotové, KPR v datech obsahu, 155 primárně,
trvale bez účtu a PINu, noindex, bez sledování. Detail, testy,
screenshoty a hashe: `STAVBA-WEBU-2026-12-20.md`. Obsah, zařízení
i revize dál NOT_VERIFIED; nic není nasazené ani publikované.
