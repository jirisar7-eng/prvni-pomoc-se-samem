# AUDIT 01 — Návrh celého webu První pomoc se Samem (manifest)

Datum: 20. 12. 2026 (Europe/Prague). Autor návrhu: Sofie (hlavní vývojářka).
Schvalovací autorita: Jiří Šár, autor a majitel. Stav: návrh ke schválení,
jen lokálně, nic nasazené ani publikované. Obsah NOT_VERIFIED.

## Rozhodnutí Jiřího, ze kterého návrh vychází

„Navrhni celý web. Bude to pouze web žádné pwa apk." (20. 12. 2026 14:39)
Starší plán Web + APK a offline krizová stránka jsou překonané.

## Návrh v kostce

- Pro koho: dospělí, senioři a pečující, bez horní věkové hranice, důstojný tón.
- Pouze web: žádná instalace, účet ani PIN; žádný offline slib — místo něj
  tištěná krizová karta a velké tlačítko Volat 112 (tel:), na mobilu pevně dole.
- Karta, pokrok v nácviku i nastavení jen v prohlížeči, nic na server.
- Mapa: Domov / Co dělat teď (krizový rozcestník) / Situace (10, hledání,
  okruhy) / detail situace (kdy volat + 4 kroky + čtení nahlas) / Nácvik
  (jedna otázka, bez limitu a známek) / Krizová karta (lokálně + tisk) /
  Pro pečující / Více (přístupnost, o projektu, revize, soukromí, kontakt, FAQ).
- Celý web CZ+SK, písmo 19 px / A+ 22 px, vysoký kontrast, tlačítka min. 56 px.
- 10 situací: bezvědomí, bolest na hrudi/infarkt, mrtvice, silné krvácení,
  dušení, popálenina, pád seniora, těžká alergie, přehřátí/úpal, nízký cukr.
  Každá kdy volat + 4 kroky + nácviková otázka. Čísla 112/155/150/158.
- Pravidla: nikdy netvrdit, že je pomoc na cestě; odkaz na pokyny operátora;
  pravdivé NOT_VERIFIED do odborné a právní revize; obrázky jen klidné scény.
- Technika po schválení: statický web, obsah jako data CZ+SK editovatelná
  z Synthesis Controlu, noindex do revize, žádné sledování, právní rámec
  dle Táta má právo.

## Známý dluh kostry 0.3.0 (úklid jako první krok stavby)

1. `src/aplikace.mjs` krizový režim vrací `offline: true` + komentář slibuje
   offline — odstranit, test přepsat na webový režim.
2. `nahled.html` starší náhled slibuje „Krizová stránka (offline)" — smazat
   nebo nahradit, do té doby neukazovat jako aktuální.
3. `src/rodice.mjs` PIN + Účet rodiče/Synthesis ID prepared — osud závisí na
   Jiřího rozhodnutí (volitelný účet později vs. trvale bez účtu).
4. `control-registrace.json` blok synthesisId prepared + přepínače — sjednotit
   s týmž rozhodnutím; do té doby vše off (fail-closed).

## Důkazy (lokálně, hashe SHA-256)

- `NAVRH-WEBU.md` 6668fafd6f72324a54bcba4eb92293621ccb960156de60e891ea4865f00dff6a
- `navrh-webu.html` (klikací návrh, jeden soubor) 0bd34fea6d2e986c43eee4231cc13f701d8d0d111f618a51b43e215ca86f87b5
- `UKLID-PO-ROZHODNUTI-JEN-WEB.md` 0240fdfeb83ede83b8ce21534399b772b1340396a0a55aacded6d0d2a2f542cc
- `src/obsah.mjs` 920f28a49cd1a03b1a284f927b61672203771efcabfe85ed060e21ba0ee18761
- Screenshoty mobil 390×844 (domov, situace, detail, nácvik, karta, více) a
  desktop 1280×900 prohlédnuté Sofií vlastníma očima; testy projektu 21/21 PASS.
- Zápis v knize projektu v Notionu ověřený zpětným čtením. Test na zařízení
  Jiřího NOT_VERIFIED.

## Otázky pro auditora / druhý názor

1. Je rozhodnutí „pouze web" pro seniory a pečující správné i s ohledem na
   krizi bez internetu? Stačí tištěná karta + Volat 112, nebo něco chybí?
2. Je mapa webu úplná a srozumitelná pro seniora? Chybí stránka, je některá zbytečná?
3. Rizika obsahu první pomoci na webu bez účtu: co musí odborná revize
   pokrýt a co nesmí web slibovat ani po revizi?
4. Krizová karta jen v prohlížeči + tisk: rizika (sdílený počítač, ztráta,
   zastaralé údaje) a jak je návrh má ošetřit?
5. Synthesis ID později volitelně, nebo trvale bez účtu? Důsledky obou cest.
6. Je úklidový seznam kostry úplný, nebo v návrhu vidíš další zděděný slib?
7. Přístupnost: stačí 19/22 px, kontrast a čtení nahlas? Co bys přidal?

## Požadovaný tvar odpovědi

Verdikt (PASS / CONDITIONAL PASS / FAIL / INSUFFICIENT EVIDENCE) zvlášť pro
(a) směr pouze web, (b) návrh webu jako celek, (c) připravenost stavět lokálně.
Nálezy se závažností P0–P3, důkazem/odkazem na manifest a podmínkou uzavření.
Žádné tvrzení bez důkazu; co z manifestu ověřit nejde, označ REPORTED.
