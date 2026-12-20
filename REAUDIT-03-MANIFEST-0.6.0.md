# RE-AUDIT 03 — manifest připravený k odeslání (První pomoc se Samem 0.6.0)

Připravila Sofie 20. 12. 2026 po dokončení lokální verze 0.6.0.
**Stav: PŘIPRAVENO, NEODESLÁNO.** Odeslání GPT auditorovi a Gemini
přes zprávy až po rozhodnutí Jiřího; nic není nasazené ani publikované.

## Co se změnilo od RE-AUDIT 02 (0.4.0)

1. **0.5.0 — zdrojová revize obsahu.** Všech 11 situací CZ+SK přepsaných
   podle odborných zdrojů (ERC Guidelines 2025, Česká resuscitační rada,
   HZS ČR, slovensko.sk, NHS) včetně korekcí GPT (CONDITIONAL PASS)
   a Gemini. U každé situace „Postup pro dospělého“, volání hned
   a co nedělat. Důkazy: `REVIZE-ZDROJE-2026-12-20.md`,
   `REVIZE-ZAPRACOVANI-2026-12-20.md`.
2. **Zdroje místo štítku ověření** (rozhodnutí Jiřího 20. 12. 2026 16:38):
   banner „obsah sestavený podle odborných zdrojů“, ve Více seznam
   zdrojů s odkazy. Formulace netvrdí schválení kvalifikovaným
   recenzentem; interně obsah dál NOT_VERIFIED.
3. **0.6.0 — Mapa AED** (`#/aed`, CZ+SK): v krizi nejdřív volat 155,
   operátor řekne nejbližší AED i kód skříňky, pro AED poslat někoho
   dalšího a stlačování nepřerušovat. Velké odkazy na oficiální mapy
   (Česko: aplikace Záchranka https://www.zachrankaapp.cz/cs/aed,
   Slovensko: https://aed.155.sk/) s pravdivou poznámkou, že mapy
   nemusí obsahovat všechny přístroje a nezaručují dostupnost.
   Databáze Záchranky se nekopíruje ani nescrapuje. Návod krok za
   krokem, jak AED vyndat a použít (skříňka/kód od operátora, zapnout,
   elektrody na holý hrudník, při analýze a výboji se nedotýkat, hned
   pokračovat ve stlačování, nevypínat do příjezdu pomoci).
4. **Nácvik:** tlačítko „Další situace“ po překreslení posune obrazovku
   rovnou na kartu nové otázky (připomínka Jiřího ze zařízení,
   20. 12. 2026 16:21).
5. **Adresa schválená Jiřím:** pomoc.tatovacesta.cz. Nasazení dál
   neschválené; re-audit 02 nasazení odmítl i s noindex.

## Důkazy (ověřeno Sofií 20. 12. 2026, Europe/Prague)

- Testy `npm test` v projektu: **28/28 PASS** (znovu spuštěno při
  přípravě tohoto manifestu).
- Screenshoty mobil 390×844 a desktop 1280×900 prohlédnuté
  (`screenshoty/web060-*.png`): bez ořezů a překryvů.
- SHA-256:
  - `web/index.html` `136ad90fc62b5d99d71d36101691e007b5ad85fde45fe60979e03d08502b1eb4`
  - `web/data/obsah.json` `0bd8dcff7960a7b436c30d497c35a980d961ca66a35180945f836d8a11e3cc43`
  - `src/obsah.mjs` `ae96161f784236ac9d055da6b968e3a681c5c715e1fc5dc70b7412136d823f37`
  - `test-na-zarizeni.html` `b9c2df8ba7fea0c929d3330bb46820c041bb704cf0b3e58237a2af53ef3efe69`
  - `STAVBA-WEBU-2026-12-20.md` `3340e78ad5b7d09ad8c861fe32c2b75fe8f2ae7c1691c18d9d9736e95f4a5503`
  - `REVIZE-ZDROJE-2026-12-20.md` `bd0b3f3a826f644d07e417a274f1e41d18b8914fda540be6b02a73167d6b06c9`
  - `REVIZE-ZAPRACOVANI-2026-12-20.md` `8dff4b24de9f41a427245a4b74574d049c59cbd58cf372af80091a8750ac62bb`

## Otázky pro GPT i Gemini

1. Uzavírá 0.5.0 nálezy SAM-01 až SAM-12 z AUDIT 01 / RE-AUDIT 02,
   které šlo uzavřít zdrojovou revizí? Které zůstávají otevřené?
2. Je formulace „obsah sestavený podle odborných zdrojů“ se seznamem
   zdrojů pravdivá a dostatečná, nebo dál působí jako schválení?
3. Stránka Mapa AED: je postup vyndání a použití AED správný a úplný
   podle ERC 2025, a jsou odkazy na oficiální mapy CZ/SK a varování
   o úplnosti/dostupnosti dostatečné?
4. Verdikt zvlášť: (a) lokální prototyp 0.6.0, (b) test na zařízení
   a tisku, (c) nasazení na pomoc.tatovacesta.cz (i s noindex).
5. Co přesně ještě chybí před nasazením, seřazené podle závažnosti?

## Dál NOT_VERIFIED (bez ohledu na verdikt AI)

Schválení kvalifikovaným zdravotnickým recenzentem, právní revize,
test na Jiřího zařízení (0.6.0 soubor předaný 20. 12. 2026 16:43,
výsledek zatím není), skutečný tisk karty, čtení nahlas na zařízení,
test se seniory, WCAG 2.2 AA. AI revize podle zdrojů nenahrazuje
odborné schválení.
