# AUDIT 01 — Gemini druhý názor (20. 12. 2026)

Chat: „Audit návrhu webu“ (https://gemini.google.com/app/db032d979d604240),
přes zprávy v prohlížeči na účtu jirisar7, obě přílohy přiložené.
Důkazy označila REPORTED. Plné znění je v chatu Gemini.

## Verdikty

- (a) Směr pouze web: **CONDITIONAL PASS**
- (b) Návrh webu jako celek: **CONDITIONAL PASS**
- (c) Připravenost stavět lokálně: **INSUFFICIENT EVIDENCE**

## Nálezy

- P0 obsah NOT_VERIFIED — odborná a právní revize před veřejným nasazením.
- P1 rozpor „žádný offline slib“ vs. dluhy kostry (offline: true, nahled.html).
- P1 neuzavřený osud rodice.mjs a control-registrace (synthesisId prepared)
  — písemné rozhodnutí Jiřího, fail-closed.
- P2 chybí ověření na reálném zařízení (tel:, čtení nahlas, tisk).
- P2 pevné tlačítko Volat 112 nesmí skrýt poslední řádek kroků ani ovládání karty.
- P3 integrita artefaktů/testů v auditu neověřená (REPORTED).

## Odpovědi v kostce

1. Pouze web pro seniory bezpečnější než PWA/APK; v krizi bez dat papír
   nestačí na postupy, karta musí nést čísla, léky/alergie/kontakty a pokyn
   volat operátora.
2. Mapa dobrá, 7 položek v hlavičce může být v krizi moc; /ted a Volat 112
   vizuálně oddělit od vzdělávání; /vice potřebuje kotvy.
3. Bez účtu odpadá únik ze serveru, roste riziko špatného výkladu laikem;
   revize musí pokrýt kroky, kontraindikace, kdy volat, lokální čísla CZ/SK;
   ani po revizi neslibovat diagnózu, náhradu linky, dojezd ani právní jistotu.
4. Karta: sdílené zařízení, ztráta papíru, zastaralé údaje; varování, smazání,
   datum tisku na kartě, výzva ke kontrole po změně léčby.
5. Synthesis ID: trvale bez účtu nejčistší; volitelný účet jen pro správce
   obsahu, případně přísně opt-in a oddělený od krizového toku.
6. Úklid: zkontrolovat i metadata, title, JSON-LD, texty testů a odkazy na
   instalaci — skryté offline sliby.
7. Přístupnost nadprůměrná; přidat stav nedostupného hlasu, zvýraznění
   čteného kroku, prefers-reduced-motion, focus ring na tlačítku 112.

## Ověření Sofií

- Pevné tlačítko a 7 položek navigace odpovídají návrhu (screenshoty 20. 12.).
- Gemini nezmínila KPR ani prioritu 155 před 112 — to přinesl až GPT;
  její shoda proto tyhle nálezy nepotvrzuje ani nevyvrací.
