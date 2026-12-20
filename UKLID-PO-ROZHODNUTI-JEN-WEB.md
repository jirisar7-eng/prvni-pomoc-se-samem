# Úklid po rozhodnutí „pouze web“ — co v kostře ještě odporuje návrhu

Kontrola 20. 12. 2026 (Europe/Prague), jen lokálně, po předložení návrhu
celého webu Jiřímu. Návrh (`NAVRH-WEBU.md`, `navrh-webu.html`) je čistý:
pouze web, žádná PWA/APK, žádný účet ani PIN, žádný offline slib.
Starší kostra 0.3.0 pod ním ale ještě nese překonané věci. Kdyby se web
stavěl přímo na ní bez úklidu, zdědil by je.

## Už opraveno při této kontrole (jen dokumentace)

- `README.md`: tělo textu už neslibuje offline krizovou stránku, struktura
  označuje starý `offline` příznak, sekci rodičů i starší náhled jako
  překonané a uvádí správný počet testů 21 (ověřeno spuštěním
  `node --test "testy/*.test.mjs"`, 21/21 PASS, 20. 12. 2026).
- `control-registrace.json`: poznámka sjednocená na kostru 0.3.0 a návrh
  webu ke schválení (dřív uváděla 0.2.0).

## K odstranění/přepracování při stavbě webu (po schválení Jiřího)

1. `src/aplikace.mjs` — krizový režim vrací `offline: true` a komentář
   slibuje offline použití. Webový krizový rozcestník offline slibovat
   nesmí; příznak i komentář odstranit, test v `testy/prvni-pomoc.test.mjs`
   („krizový režim offline…“) přepsat na webový režim.
2. `nahled.html` — starší náhled kostry slibuje „Krizová stránka (offline)“
   a kroky „i bez internetu“. Buď smazat, nebo nahradit náhledem webu;
   do té doby ho nikde neukazovat jako aktuální.
3. `src/rodice.mjs` + test rodičovské sekce — PIN a Účet rodiče /
   Synthesis ID prepared. Návrh webu počítá s dospělým uživatelem bez
   účtu a PINu (Pro pečující + Více). Osud modulu závisí na Jiřího
   rozhodnutí: Synthesis ID později volitelně, nebo trvale bez účtu.
4. `control-registrace.json` — blok `synthesisId: prepared` a přepínače
   `verejnaRegistrace` / `synthesisIdPrihlaseni` / `synchronizace`
   sjednotit s týmž rozhodnutím; do té doby vše off (fail-closed platí).

## Otevřené rozhodnutí Jiřího (beze změny)

- Schválit návrh a postavit web lokálně (včetně úklidu výše), poslat
  návrh GPT a Gemini k auditu, nebo upravit podle připomínek.
- Adresa webu (návrh `pomoc.tatovacesta.cz` — obsazenost subdomény
  ověřená není, NOT_VERIFIED), Synthesis ID ano/ne, kdo provede
  odbornou revizi obsahu.

Nic není nasazené ani publikované; obsah dál NOT_VERIFIED do odborné
a právní revize.
