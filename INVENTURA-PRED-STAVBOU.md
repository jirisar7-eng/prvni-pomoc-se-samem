# Inventura před stavbou webu — 20. 12. 2026 (Europe/Prague)

Rozsah: celý projekt (kód, texty, komentáře, testy, metadata, title,
JSON-LD, registrace). Hledáno: offline, PWA, APK, instalace, na plochu,
service worker, manifest, PIN, účet, Synthesis ID, registrace,
synchronizace, přihlášení, priorita 112. Jen lokálně, nic nasazené.

## Nálezy k úklidu (zděděné sliby odporující rozhodnutí „pouze web“)

1. `src/aplikace.mjs` — komentář slibuje offline použití, krizový režim
   vrací `offline: true`, poznámka „Volejte 112“. → odstranit příznak
   i komentář, poznámka 155 primárně, test přepsat na webový režim.
2. `nahled.html` — „Krizová stránka (offline)“, „i bez internetu“,
   „Nacvičeno 0 z 10“, 112 primárně. → smazat (nahrazeno webem v `web/`;
   historické screenshoty v `screenshoty/nahled-*.png` zůstávají).
3. `src/rodice.mjs` — celá rodičovská sekce s PINem, Účet rodiče /
   Synthesis ID prepared, synchronizace prepared, „Aktualizace aplikace“.
   Návrh po auditu: trvale bez účtu. → modul smazat, test rodičovské
   sekce nahradit testem „žádný účet/PIN v registraci ani webu“.
4. `control-registrace.json` — blok `synthesisId: prepared`, přepínače
   `verejnaRegistrace`, `synthesisIdPrihlaseni`, `synchronizace`.
   → blok i přepínače odstranit; zůstanou jen fail-closed přepínače
   `volnyAiHovor: false`, `krizovaKartaSdileni: false`, hidden/prepared.
5. `src/obsah.mjs` — 112 před 155 všude („Volejte 112 nebo 155“,
   upozornění, pořadí TISNOVA_CISLA), chybí KPR, verze 0.3.0,
   „Tato aplikace“. → 155 primárně (112 alternativa), KPR jako první
   situace, verze 0.4.0, web místo aplikace.
6. `src/krizova-karta.mjs` — patička exportu „volejte 112“. → 155.
   Synchronizace/sdílení odmítnuté zůstává (to je ochrana, ne slib).
7. `src/opakovaci-plan.mjs` — pravidlo „volejte 112“. → 155.
8. `testy/` — počty 10 situací, test offline režimu, test rodičů,
   verze 0.3.0, `synchronizace` v registraci, regex /112/ v exportu
   karty a opakovacím plánu. → aktualizovat na 11 situací, webový
   režim, 0.4.0, 155 primárně.
9. `README.md`, `NAVRH-WEBU.md` — starší části s „Volat 112“, 10 situací,
   otevřenou otázkou Synthesis ID. → aktualizovat po stavbě; historické
   auditní dokumenty (AUDIT-01-*, UKLID-*, manifest) se nemění, jsou to
   datované záznamy.
10. `navrh-webu-src.html` — schválený návrh je čistý (155, KPR, bez účtu);
    obsahuje ale návrhové texty (banner „Návrh webu po auditu“, sekce
    Rozhodnutí/Otevřené otázky, KPR vloženou přes unshift). → při stavbě
    banner na lokální verzi, rozhodnutí aktualizovat, KPR z dat obsahu.
    Třída `.call112` je jen název CSS, odkazuje na tel:155.
11. `package.json` — popis „kostra 0.2.0“, verze 0.3.0. → 0.4.0, web.

## Bez nálezu

- Žádný service worker, web app manifest, JSON-LD ani meta popis
  slibující instalaci/offline v projektu není.
- Žádné sledování/analytics, žádné síťové volání v modulech karty.
- Obrázky `assets/*.webp` 4/4 zkontrolované dřív (KONTROLA-ASSETU).

## Záznam mazání

- `nahled.html` a `src/rodice.mjs` smazány při stavbě 20. 12. 2026 na
  základě schválení Jiřího („Schvaluju, postav web lokálně“) a auditu
  (trvale bez účtu). Obsah obou je popsaný výše; žádná uživatelská data
  v nich nebyla.
