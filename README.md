# První pomoc se Samem od miminek po seniory — web 0.11.0

Veřejně na https://pomoc.tatovacesta.cz/ (nasazeno 20. 12. 2026 se schválením Jiřího, autora a majitele), licence MIT. Odborná a právní revize dál nutná, viz níže.

**Rozhodnutí Jiřího 20. 12. 2026: pouze web — žádná PWA ani APK.**
Návrh celého webu: `NAVRH-WEBU.md` + klikací `navrh-webu.html`; po AUDIT 01
(GPT i Gemini CONDITIONAL PASS) Jiří 20. 12. 2026 schválil stavbu lokálně.
**Web je postavený v `web/` (verze 0.11.0 jen lokálně; živě 0.9.0. Novinky 0.10.0 kontaktní formulář a 0.11.0 kategorie a miminka — nasazení i CORS pro pomoc.tatovacesta.cz na portálu Táta má právo zvlášť)** —
shrnutí `STAVBA-WEBU-2026-12-20.md`, inventura `INVENTURA-PRED-STAVBOU.md`.
Důsledky: bez instalace, účtu a PINu (trvale), bez offline slibu;
místo něj tištěná krizová karta a velké tlačítko Volat 155 (112 alternativa). Starší zmínky
o Web + APK a offline krizové stránce níže jsou tímto překonané.

Klidný nácvik první pomoci podle kategorií věku: Miminka (0–1 rok), Děti, Dospělí, Senioři a pečující.
20 situací CZ+SK (7 miminek, 2 dětí, 10 dospělých, pád seniora), stránka Mapa AED (`#/aed`) s odkazy na oficiální mapy CZ/SK a návodem, jak AED vyndat a použít, webový krizový
rozcestník „Co dělat teď“ s velkým tlačítkem Volat 155 (112 alternativa) a tištěná krizová karta místo offline slibu, velké písmo, důstojný tón,
bez časových limitů.

**Obsah sestavený podle odborných zdrojů** (ERC Guidelines 2025, Česká resuscitační rada,
HZS ČR, slovensko.sk, NHS — odkazy ve Více na webu), revize Sofie + GPT + Gemini 20. 12. 2026,
záznam `REVIZE-ZAPRACOVANI-2026-12-20.md`. Interně dál **NOT_VERIFIED**: AI revize podle zdrojů
není schválení kvalifikovaným recenzentem, odborná a právní revize nutná. Aplikace nenahrazuje tísňové volání — při ohrožení zdraví volejte 155 (alternativně 112).
Nikdy netvrdíme, že je pomoc na cestě; to ví jen operátor tísňové linky.

## Nové v 0.11.0 (jen lokálně, nenasazeno)
- **Kategorie podle věku** na Domově, v Co dělat teď i v Situacích (filtr, velké tlačítka CZ+SK): Miminka (0–1 rok), Děti, Dospělí, Senioři a pečující.
- **7 situací miminek**: KPR miminka (5 úvodních vdechů, dva palce, asi 4 cm), dušení miminka (5 úderů do zad + 5 stlačení hrudníku, nikdy nadbřišek), horečka (do 3 měsíců 38 °C hned lékař), pád, popálenina, těžká alergie, bezpečný spánek.
- **2 situace dětí**: KPR dítěte (5 vdechů, asi 5 cm) a dušení dítěte (údery do zad + stlačení nadbřišku).
- Zdroje ERC Guidelines 2025 Paediatric Life Support a NHS na webu i u každé nové situace; banka nácviku 186 otázek, kolo 11 různých situací z 20. Kontaktní formulář 0.10.0 zachovaný.

## Nové v 0.10.0 (jen lokálně, nenasazeno)
- **Kontaktní formulář CZ+SK** ve Více, sekce Kontakt a podpora (`#/vice`, kotva
  `contact`): jméno a e-mail pro odpověď nepovinné, zpráva povinná 3–1500 znaků,
  povinný souhlas se zpracováním, skryté honeypot pole proti spamu, upozornění
  neposílat zdravotní údaje ani nouzi (v nouzi volat 155).
- Zpráva se po souhlasu skládá jako ticket (`[První pomoc se Samem — ticket]`,
  jméno/e-mail pokud vyplněné, pak text) a posílá do veřejné fronty dotazů pro
  Sofii na portálu Táta má právo (`POST https://tatovacesta.cz/api/sofie-chat/questions`,
  `currentRoute: /pomoc-kontakt`). Potvrzení s číslem ticketu se ukáže jen po
  odpovědi serveru; při chybě sítě se pravdivě ukáže chyba CZ/SK a text ve
  formuláři zůstane. Jediné síťové volání webu; karta i pokrok dál jen lokálně.
- CORS pro origin pomoc.tatovacesta.cz připravuje Sofie zvlášť na Tátovi;
  do nasazení formulář živě nefunguje a chybu ukáže pravdivě.

## Nové v 0.2.0
- **Osobní krizová karta jen lokálně** (`src/krizova-karta.mjs`): kontakt na blízkou
  osobu (jméno + telefon) a volný text uživatele o lécích a alergiích. Karta zůstává
  jen v tomto zařízení — nic se neposílá, nesynchronizuje ani nesdílí (synchronizace
  i sdílení jsou vždy odmítnuté, přepínače off). Validace polí (telefon 9–15 číslic,
  limity délky, neznámá pole odmítnutá), uložení/načtení/smazání jen v lokálním
  úložišti. Textový export k tisku CZ+SK vzniká jen po vědomé akci uživatele.
  Aplikace žádná zdravotnická tvrzení nepřidává; karta není zdravotnický záznam.
- **Přehled nácviku** (`prehledNacviku` v `src/aplikace.mjs`): které z 20 situací už
  jsou nacvičené a které ještě ne (názvy CZ+SK), jen z lokálního stavu, bez známek
  a bez časových limitů.

## Struktura
- `web/` — postavený statický web 0.11.0 (`index.html`, `assets/*.webp`,
  `data/obsah.json` pro budoucí editaci z Controlu); sestavení
  `node nastroje/sestav-web.mjs` ze schváleného návrhu a dat obsahu
- `src/obsah.mjs` — 20 situací ve 4 kategoriích (kroky, kdy volat, nácvik) CZ+SK, tísňová čísla 155 primárně
- `src/otazky.mjs` — banka 186 nácvikových otázek CZ+SK prostým jazykem, každá navázaná na krok situace
- `src/aplikace.mjs` — nácvik, krizový rozcestník webu (bez offline příznaku),
  lokální pokrok, přehled nácviku
- `src/krizova-karta.mjs` — osobní krizová karta jen lokálně, validace, export k tisku
- `control-registrace.json` — prepared, rozcestník visible, bez synthesisId, přepínače off
- `screenshoty/` — vč. `web-*.png` (mobil 390×844, desktop 1280×900)
- `testy/` — `node --test "testy/*.test.mjs"` (46 testů)

## Audit P5–P9 (18. 12. 2026 večer, jen lokálně)
Neplatná volba nácviku se nezapočítá, poškozený uložený stav aplikaci neshodí, formulace o příjezdu pomoci nahrazená pokyny operátora (CZ+SK), přepínač krizové karty přejmenovaný na `krizovaKartaSdileni`. **Zdravotnický obsah dál NOT_VERIFIED — odborná a právní revize nutná před vydáním.** Testy `testy/audit-p5.test.mjs` (celkem 19).

## Vrstva 0.3.0 (jen lokálně)
Klidný opakovací plán (`src/opakovaci-plan.mjs`): doporučení další situace bez limitu a známek, CZ+SK, žádný nový zdravotnický obsah, revize NOT_VERIFIED. Testy `testy/opakovaci-plan.test.mjs`.
