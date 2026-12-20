# AUDIT 01 — srovnání GPT a Gemini (20. 12. 2026)

| | GPT auditor | Gemini druhý názor |
|---|---|---|
| (a) pouze web | CONDITIONAL PASS | CONDITIONAL PASS |
| (b) návrh jako celek | CONDITIONAL PASS | CONDITIONAL PASS |
| (c) stavět lokálně | INSUFFICIENT EVIDENCE | INSUFFICIENT EVIDENCE |

## Shoda obou

- Směr pouze web bez APK/PWA/účtů/PINu je správný; web nesmí být podmínkou
  pomoci v krizi, tištěná karta + volání je správná záloha.
- Obsah NOT_VERIFIED nesmí ven bez odborné a právní revize (P0 u obou).
- Úklid kostry (offline sliby, rodice/PIN, synthesisId prepared) jako první
  krok; úplnost seznamu neprokázána, nejdřív inventura.
- Synthesis ID v první verzi pryč; dlouhodobě bez účtu, účet nanejvýš
  volitelný/opt-in a nikdy podmínka pomoci.
- Krizová karta jen lokálně + tisk je správná architektura; ošetřit sdílené
  zařízení, zastaralost (datum na výtisku), smazání, tiskové testy.
- Chybí test na reálném zařízení; přístupnost potřebuje víc než písmo/kontrast.

## Jen GPT (ověřeno Sofií v kódu, kde to šlo)

- P0 chybí výslovná cesta zástava oběhu/KPR — potvrzeno v src/obsah.mjs.
- P1 v ČR primárně 155, ne jen 112; CZ/SK ověřit samostatně.
- Redakční životní cyklus obsahu s metadaty a stavy schválení.
- WCAG 2.2 AA jako cíl, zoom 200 %, reflow 320 px, test se seniory.
- noindex není ochrana; do revize nic veřejně.

## Jen Gemini

- 7 položek hlavičky může být v krizi moc; /ted a Volat 112 oddělit od
  vzdělávání, /vice s kotvami.
- Pevné tlačítko 112 nesmí skrýt poslední řádek kroků ani ovládání karty.
- Úklid i v metadatech/title/JSON-LD/textech testů (skryté offline sliby).
- Čtení nahlas: stav nedostupného hlasu, zvýraznění čteného kroku,
  prefers-reduced-motion, focus ring na červeném tlačítku.

## Rozhodnutí pro Jiřího

1. Schválit návrh a stavět lokálně včetně inventury a úklidu, s podmínkami:
   KPR jako samostatná cesta, hierarchie 155/112, životní cyklus obsahu,
   WCAG 2.2 AA cíl, tiskové a zařízení testy. Nic veřejně do revize.
2. Synthesis ID: trvale bez účtu (doporučení obou), nebo volitelně později.
3. Adresa webu a kdo provede odbornou revizi.
