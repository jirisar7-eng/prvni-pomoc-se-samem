# RE-AUDIT 02 — srovnání GPT a Gemini (20. 12. 2026)

GPT: chat „Reaudit webu“ v projektu Synthesis – audit, přílohy nešly
(limit nahrávání, čekat 4 hodiny), audit z textu, důkazy REPORTED.
Gemini: chat „Re-audit webu Sam“, obě přílohy přiložené, přes zprávy.

## Verdikty

| | GPT | Gemini |
|---|---|---|
| (a) uzavření AUDIT 01 | CONDITIONAL PASS | částečně uzavřeno |
| (b) postavený web | CONDITIONAL PASS (lokální) | CONDITIONAL PASS (lokální prototyp) |
| (c) další krok | CONDITIONAL PASS — validace ano, nasazení ne | revize READY, zařízení READY WITH CAVEATS, nasazení BLOCKED |

Oba: **nasazení neschválené**, ani s noindex.

## Shoda

- Strukturální nálezy AUDIT 01 zapracované; věcné zůstávají otevřené.
- P0 odborná a právní revize vč. KPR a 155/112 CZ+SK, recenzent chybí.
- Zařízení, skutečný tisk, TTS, senioři a WCAG 2.2 AA neověřené.
- noindex není ochrana; localStorage není trezor, sdílené zařízení riziko.
- Neúplný katalog nesmí budit dojem úplnosti.
- Další pořadí: recenzent → revize → zařízení/tisk/přístupnost → nová
  verze → Jiřího rozhodnutí o nasazení. GPT navrhuje RE-AUDIT 03 po revizi.

## Jen GPT

- Tabulka SAM-01 až SAM-12: otevřené SAM-01 (P0), SAM-07 CZ/SK (P1),
  SAM-10 WCAG/zařízení (P2); částečně SAM-02 KPR (P0), SAM-04, 05, 06,
  09, 11; návrhově uzavřené SAM-03, 08, 12.
- Blokátory před nasazením A–E a zmrazení verze 0.4.0 s hashi.
- Rozhodnutí Jiřího: recenzent, rozsah katalogu, samostatní CZ/SK
  recenzenti, adresa, prototyp vs. kandidát, publikace.

## Jen Gemini

- Riziko rozpadu zdroje pravdy obsah.mjs vs. obsah.json vs. index.html.
  Ověřeno Sofií: obsah.json generuje sestav-web.mjs z obsah.mjs, takže
  dnes se nerozcházejí; při budoucí editaci z Controlu musí platit
  pravidlo jednoho zdroje a regenerace hashů.
- file:// vs. HTTP chování (localStorage, TTS, data).
- Případný neveřejný staging jen s autentizací/IP omezením, ne jen noindex.

## Ověření Sofií

- nahled.html a src/rodice.mjs skutečně neexistují, synthesisId v registraci
  0 výskytů, testy 25/25 před odesláním.
