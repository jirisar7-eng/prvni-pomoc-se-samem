# Stavba webu První pomoc se Samem — 20. 12. 2026 (Europe/Prague)

Jiří schválil: „Schvaluju, postav web lokálně.“ Postaveno **jen lokálně**
jako verze **0.4.0**. Nic není nasazené, publikované ani pushnuté.

## Inventura a úklid

- Inventura celého projektu: `INVENTURA-PRED-STAVBOU.md` (11 nálezů).
- `src/aplikace.mjs`: `offline: true` i offline komentář pryč, krizový
  rozcestník webu (`rezim: "web"`), poznámka 155 primárně.
- `nahled.html` smazán (offline slib), `src/rodice.mjs` smazán (PIN,
  Účet rodiče/Synthesis ID) — záznam mazání v inventuře.
- `control-registrace.json`: bez bloku synthesisId i přepínačů
  registrace/přihlášení/synchronizace; prepared/hidden, přepínače
  `volnyAiHovor` a `krizovaKartaSdileni` dál false (fail-closed).
- 155 primárně a 112 jako alternativa ve všech textech kódu i webu
  (obsah, karta, opakovací plán, upozornění, pořadí čísel).
- Žádný service worker, manifest, JSON-LD ani sledování v projektu.

## Obsah

- KPR (zástava oběhu a resuscitace) je samostatná **první** situace
  v `src/obsah.mjs`, texty ze schváleného návrhu CZ+SK. Celkem
  **11 situací**. Obsah dál **NOT_VERIFIED** do odborné a právní revize.

## Web (`web/`)

Statický web sestavený skriptem `nastroje/sestav-web.mjs` ze schváleného
návrhu (`navrh-webu-src.html`) a dat obsahu — design beze změny:

- `web/index.html` — stránky jako trasy: Domov, Co dělat teď, Situace
  + detail, Nácvik, Krizová karta, Pro pečující, Více s kotvami; CZ+SK
  přepínač. Jednosouborová stránka + obrázky jako soubory, funguje
  i otevřená z disku; nasazení kamkoli staticky.
- `web/assets/*.webp` — 4 existující obrázky se Samem.
- `web/data/obsah.json` — obsah jako data (situace, čísla, životní
  cyklus) připravený pro budoucí editaci ze Synthesis Controlu.
- Bez účtu, PINu, instalace i offline slibu; karta, pokrok i nastavení
  jen v localStorage, smazání karty i všeho lokálního ze stránky Více;
  datum aktualizace a varování na tištěné kartě; přístupnost dle návrhu
  (19/22 px, kontrast, tlačítka min. 56 px, čtení nahlas s hláškou při
  nedostupnosti, prefers-reduced-motion, focus, spodní odsazení);
  noindex, žádné sledování, životní cyklus obsahu ve Více.

## Ověření

- Testy: `node --test "testy/*.test.mjs"` → **25/25 PASS** (20. 12. 2026),
  vč. nových testů webu (noindex, žádný SW/manifest/sledování, 155
  primárně, KPR první, žádný offline/PIN/účet slib, obrázky existují).
- Screenshoty headless Chromium, prohlédnuté vlastníma očima:
  mobil 390×844 `screenshoty/web-mobil-{domov,ted,situace,kpr,karta,vice}.png`,
  desktop 1280×900 `screenshoty/web-desktop-domov.png`. Verdikt: bez
  ořezů a překryvů; Sam a texty sedí; pevné tlačítko Volat 155 na mobilu
  záměrně dole, obsah má spodní odsazení; navigace na mobilu posuvná.

## Hashes (SHA-256, 20. 12. 2026)

- `web/index.html`: `01cbbba94d837883c999bbd9105b02132b2be7ad38c06f538ebe4616c769399c`
- `web/data/obsah.json`: `db9ee8da586e73a246a4459f0eaa221446fdf908fac7a61a130a958bacf39d47`
- `src/obsah.mjs`: `e39d89d5d0428820347bcfc6ea1ff176787d1b51ae11fc708d11f61d4dd0ed94`
- `nastroje/sestav-web.mjs`: `1b5bf2298af21146cf383d850ff9c1fd6cd221f06ee721fc61a4b116436dc85a`
- `INVENTURA-PRED-STAVBOU.md`: `ab642330a99789811d6d279a73599e17e9436151350067fef83e6791ee0d00d1`

## NOT_VERIFIED a rozhodnutí pro Jiřího

- Obsah (vč. KPR a hierarchie 155/112 CZ i SK) bez odborné a právní
  revize — před veřejným spuštěním nutná; noindex není ochrana.
- Test na Jiřího zařízení, tisk karty na skutečné tiskárně, čtení
  nahlas na zařízení, test se seniory a WCAG 2.2 AA audit.
- Adresa webu (např. pomoc.tatovacesta.cz, obsazenost neověřená),
  kdo provede odbornou revizi a v jakém pořadí, případné nasazení
  konkrétní verze — vše rozhodnutí Jiřího.

## Revize obsahu a verze 0.5.0 (20. 12. 2026)

Zdrojová revize Sofie (REVIZE-ZDROJE-2026-12-20.md) zapracovaná včetně
korekcí GPT auditora (CONDITIONAL PASS) a Gemini. Web uvádí zdroje
odborných znalostí s odkazy ve Více, banner bez štítku NOT_VERIFIED
(rozhodnutí Jiřího); interně obsah dál NOT_VERIFIED bez schválení
kvalifikovaným recenzentem. Detaily a hashe: REVIZE-ZAPRACOVANI-2026-12-20.md.
Testy 27/27 PASS, screenshoty web050-*. Nic nasazené ani publikované.

## Verze 0.6.0 — Mapa AED (20. 12. 2026)

Jiří zadal přidat mapu míst AED a návod, jak AED vyndat a použít. Jen
lokálně, nic nasazené ani publikované.

- Nová stránka `#/aed` CZ+SK; odkaz z Domova (4. cesta), Co dělat teď,
  detailu KPR a patičky. Navigace dál 6 položek.
- V krizi nejdřív volat 155, operátor řekne nejbližší AED i kód zamčené
  skříňky; pro AED poslat někoho dalšího, stlačování nepřerušovat.
- Oficiální mapy jako velké tlačítkové odkazy: Česko
  https://www.zachrankaapp.cz/cs/aed (národní databáze aplikace Záchranka,
  skoro 6 000 přístrojů, používá ji ZZS), Slovensko https://aed.155.sk/
  (oficiální registr OS ZZS SR). Pravdivě uvedeno: mapy mají informativní
  charakter, nemusí obsahovat všechny přístroje a nezaručují dostupnost
  ani připravenost. Databáze Záchranky se nekopíruje ani nescrapuje.
- Návod krok za krokem: skříňku otevřít (kód od operátora), přístroj
  vyndat a zapnout, řídit se hlasem; elektrody na holý hrudník podle
  obrázku; při analýze a výboji se nikdo nedotýká; hned po výboji
  pokračovat ve stlačování; nevypínat a elektrody nesundávat do příjezdu
  pomoci. Příprava domů: najít nejbližší AED předem, říct rodině/sousedům.
- Zdroje stránky i ve Více a v datech (`ZDROJE`, nově 11): Záchranka,
  OS ZZS SR, ERC Guidelines 2025.
- Verze 0.6.0 všude (obsah, aplikace, package, Control, banner, README).
  Web přesestavený `node nastroje/sestav-web.mjs`, `test-na-zarizeni.html`
  regenerovaný jako jeden soubor s obrázky.
- Testy **28/28 PASS** (nový test stránky AED, odkazů a návodu CZ+SK).
- Screenshoty prohlédnuté vlastníma očima: mobil 390×844 AED a domov,
  desktop 1280×900 AED (`screenshoty/web060-*.png`) — bez ořezů a
  překryvů, banner 0.6.0, texty i tlačítka map sedí; pevné Volat 155
  záměrně dole.

### Hashes 0.6.0 (SHA-256)

- web/index.html `136ad90fc62b5d99d71d36101691e007b5ad85fde45fe60979e03d08502b1eb4`
- src/obsah.mjs `ae96161f784236ac9d055da6b968e3a681c5c715e1fc5dc70b7412136d823f37`
- web/data/obsah.json `0bd8dcff7960a7b436c30d497c35a980d961ca66a35180945f836d8a11e3cc43`
- test-na-zarizeni.html `b9c2df8ba7fea0c929d3330bb46820c041bb704cf0b3e58237a2af53ef3efe69`

Interně dál NOT_VERIFIED: schválení kvalifikovaným recenzentem, právní
revize, zařízení/tisk/senioři/WCAG, nasazení na pomoc.tatovacesta.cz.

## Verze 0.6.1 — korekce z RE-AUDIT 03 (20. 12. 2026)

- Formulace o kódu skříňky AED změkčená CZ+SK (stránka AED, návod, KPR):
  operátor podle dostupných informací poradí, kde je nejbližší AED a jak se
  k němu dostat; pokud je v uzamčené skříňce, sdělí dostupný způsob
  otevření. Přidáno: sám zachránce nemá odcházet pro AED na úkor stlačování.
- U zdrojů ve Více doplněné datum poslední obsahové revize 20. 12. 2026 a
  výhrada CZ+SK: informační pomůcka podle uvedených odborných zdrojů, nejde
  o individuální zdravotnické doporučení ani schválení odborným
  recenzentem; v akutní situaci volat 155 a řídit se pokyny operátora.
- Verze 0.6.1 všude, web přesestavený, testy 28/28 PASS, screenshoty
  mobil AED a Více prohlédnuté, test-na-zarizeni.html regenerovaný.
- Hashes SHA-256: web/index.html
  `0bfa1777af973fbb7f5495e9cc9941c5bc9729688026829747a2e0f2ca3279de`,
  src/obsah.mjs `d35c78ff336b339cf3584e38182e7f3886e4aceccbb8903f038893a331c24458`,
  web/data/obsah.json `b4221cb6c3bfc0352fb07398927edd9abe20cd93c9bead1b90ce42ddcccae280`,
  test-na-zarizeni.html `d8dea8a28f114f78ea677eb53a48185163bd243bf25f45c7318937110d95c3c3`.
- Jen lokálně, nic nasazené.

## Veřejná prezentace 0.7.0 (20. 12. 2026)

Jiří po screenshotu živého webu: „Musí vypadat už jako veřejná prezentace.“
Banner „Lokální verze … pouze web — žádná PWA ani APK“ odstraněný, čistá
hlavička; interní sekce ve Více (mapa návrhu, otevřené otázky) pryč,
„Jak je web postavený“ veřejně. FAQ bez PWA/APK formulací. Patička:
Synthesis, autor a majitel Jiří Šár, rozcestník projektů, Táta má právo,
Matematika, status, licence MIT, verze webu 0.7.0 jen v patičce. Meta
popis a og/twitter sdílení CZ. Zdroje a výhrada ve Více zůstávají.
V index.html ani obsah.json není „lokální verze“, prototyp, testovací
ani NOT_VERIFIED (grep 0). Testy 28/28 PASS. Screenshoty
screenshoty/web070-*.png prohlédnuté (mobil domov/AED/více, desktop domov).
Balíček pomoc-web-0.7.0.tar.gz SHA-256
b374ed3711248f3909bd2b38b4cefd7cde5507538ae723d4f741c4688ab8d094.
Nenasazeno — nasazení dělá Sofie přes Cockpit.

## Oprava 0.7.1 (20. 12. 2026 večer, jen lokálně)
Kontrola po nasazení našla: nasazená 0.7.0 dál nesla meta
`noindex,nofollow` (hlavička Caddy sundána, meta ne) a README veřejného
repa tvrdilo „0.6.1, jen lokálně, nic nasazené“. Opraveno lokálně jako
0.7.1: meta pryč, README aktuální, verze sjednocená (obsah, stav,
package, Control registrace), test veřejné prezentace hlídá absenci
noindex. Testy 28/28 PASS. Nasazení 0.7.1 a push README čekají na
Jiřího schválení konkrétní verze.

## Oprava 0.8.0 — SK verze, hlavička a mobilní menu (20. 12. 2026 večer, jen lokálně)

Jiří po screenshotu z mobilu: „Slovenská verze nefunguje a tu hlavičku
přepracuj a ať je menu na mobilu vidět celé třeba Pod sebou“.

Příčina SK chyby: slovenský slovník `sk:{…}` byl v `navrh-webu-src.html`
vnořený uvnitř českého objektu `cs:{…}` (chyběla uzavírací závorka před
`sk:`), takže `T.sk` neexistovalo a `setLang('sk')` shodilo render
(`T[lang]` undefined). Opraveno uzavřením `cs` před `sk` a odstraněním
přebytečné závorky na konci slovníku; navíc pojistka neplatného jazyka
z localStorage a v `setLang`. Regresní testy: struktura slovníku,
přepnutí, platná syntaxe vloženého skriptu (node:vm), mobilní menu.

Hlavička přepracovaná na mřížku: logo + název + podtitul, CZ/SK/A+
a Volat 155 bez mačkání (min. 48–52 px, aria-pressed u jazyka).
Menu na mobilu celé viditelné ve dvou řadách 3×2, žádné vodorovné
posouvání ani ořezávání; na desktopu menu v druhém řádku hlavičky.
Alt texty obrázků lokalizované CZ+SK.

Verze 0.8.0 sjednocená (web, obsah, stav, package, Control registrace,
README). Web přesestavený, testy 31/31 PASS. Screenshoty
screenshoty/web080-*.png prohlédnuté (mobil CZ domov, SK domov po
kliknutí na SK, SK AED, desktop domov); v headless prohlížeči ověřené
všechny stránky SK (ted/situace/KPR/nácvik/karta/více/pecujici) bez
JS chyb, menu 6 položek 117×52 px, scrollWidth = šířka viewportu.
Balíček pomoc-web-0.8.0.tar.gz SHA-256
67afcc164a27a25f524cb55f2b5cab3c4d0e30168853ac68cf68a3e70320727f.
Nenasazeno — nasazení dělá Sofie přes Cockpit.

## Oprava 0.9.0 — Nácvik: banka 150 otázek prostým jazykem (20. 12. 2026 večer, jen lokálně)

Jiří po screenshotu z mobilu: otázky se opakují, číslo otázky se
nezvedá, po kliknutí na správnou odpověď se má přepnout na další,
otázky znějí příliš odborně — psát prostě pro běžné lidi. Doplnil:
vytvořit třeba 150 náhodných otázek dle ověřených zdrojů.

Příčina opakování: `quizIdx` cyklil modulo 11, tlačítko Další situace
šlo dokola a vstup přes `#/nacvik/<situace>` při každém renderu
resetoval pozici na stejnou situaci; správná odpověď sama neposouvala
a číslo otázky se nikde neukazovalo.

Nová banka `src/otazky.mjs`: přesně 150 otázek CZ+SK prostým jazykem
(krátké příběhy jako ze života, žádné odborné výrazy bez vysvětlení),
rozložených do 11 situací (7×14 + 4×13). Každá otázka je navázaná na
konkrétní krok situace (nebo kdy volat) a nese přesný text kroku jako
podklad; správná odpověď je jeho prosté přeřeknutí. Žádné nové
zdravotnické tvrzení mimo kroky sestavené podle zdrojů na webu
(ERC 2025, ČRR, HZS ČR, slovensko.sk, NHS). Programově ověřeno testy:
150 otázek, každá 3 odpovědi a právě 1 správná, žádné duplicity textu
CZ ani SK, podklad přepočítaný z kroků situací, klíčová slova správných
odpovědí sedí s kroky, prostý jazyk bez zakázaných odborných výrazů.

Kolo: 11 otázek bez opakování — z každé situace jedna, náhodně
vybraná z banky a náhodně seřazená; začátek u konkrétní situace dá
její otázku první. Viditelné „Otázka X z 11“ se zvedá, pokrok
„Nacvičeno situací“ zvlášť. Po správné odpovědi krátká pochvala
s vysvětlením a automatický posun na další otázku (1,8 s, posun na
kartu otázky). Po špatné vysvětlení prostě, špatná odpověď se zakáže
a jde zkusit znovu. Po poslední dokončovací obrazovka a tlačítko
Nové kolo. Původní otázky v `src/obsah.mjs` srovnané na prostý jazyk
z banky. Verze 0.9.0 sjednocená (web, obsah, stav, package, Control
registrace, README).

Ověření: web přesestavený, testy 36/36 PASS (5 nových v
`testy/nacvik-150.test.mjs`). V headless prohlížeči (mobil 390×844)
ověřené celé kolo: pořadí 11/11 bez opakování, špatná odpověď zůstává
na otázce s vysvětlením, správná pochválí a sama posune na Otázku 2
z 11, po 11. dokončovací obrazovka, SK nové kolo slovensky.
Screenshoty screenshoty/web090-mobil-nacvik-cz.png a
web090-mobil-nacvik-sk.png prohlédnuté vlastníma očima.
Balíček pomoc-web-0.9.0.tar.gz SHA-256
2b66d25a6224e5a8672734fd01602d30b9e73c4f4b93b940c3bddf4e1ab38df6.
Nenasazeno — nasazení dělá Sofie přes Cockpit.
