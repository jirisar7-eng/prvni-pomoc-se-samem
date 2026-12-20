# RE-AUDIT 02 — postavený web První pomoc se Samem 0.4.0 (20. 12. 2026)

Navazuje na AUDIT 01 návrhu webu. GPT i Gemini tehdy: (a) směr pouze web
CONDITIONAL PASS, (b) návrh CONDITIONAL PASS, (c) stavět lokálně
INSUFFICIENT EVIDENCE. Jiří nechal návrh upravit podle auditu, schválil ho
a schválil stavbu lokálně. Web je postavený jen lokálně, nic nasazené ani
publikované. Důkazy níže jsou REPORTED, pokud nemáš přímý přístup.

## Co se od AUDIT 01 změnilo

- **155 primárně, 112 alternativa** ve všech textech (hlavička, pevné
  tlačítko, rozcestník, detail, karta, patička).
- **KPR samostatná první situace**, celkem 11 situací CZ+SK; katalog
  výslovně není úplný; obsah dál NOT_VERIFIED.
- Navigace 6 položek, Více s kotvami a životním cyklem obsahu
  (DRAFT → EXPERT_REVIEW → APPROVED → PUBLISHED → REVIEW_DUE, stažení).
- Karta: datum aktualizace a varování na výtisku; přístupnost: reduced
  motion, focus, hláška TTS, spodní odsazení.
- Inventura celého projektu (11 nálezů) a úklid kostry: offline sliby pryč,
  nahled.html a rodice.mjs smazané se záznamem, control-registrace bez
  synthesisId a fail-closed, žádný service worker/manifest/JSON-LD/sledování.
- Statický web v web/, obsah jako data (web/data/obsah.json), localStorage
  se smazáním, noindex.
- Testy 25/25 PASS (Sofií znovu ověřeno 20. 12. 2026 před re-auditem),
  screenshoty mobil 390×844 a desktop 1280×900 prohlédnuté.
- Balíček k odborné revizi obsahu připravený, recenzent nevybraný.

## Hashes (SHA-256)

- web/index.html `01cbbba94d837883c999bbd9105b02132b2be7ad38c06f538ebe4616c769399c`
- src/obsah.mjs `e39d89d5d0428820347bcfc6ea1ff176787d1b51ae11fc708d11f61d4dd0ed94`
- web/data/obsah.json `db9ee8da586e73a246a4459f0eaa221446fdf908fac7a61a130a958bacf39d47`
- STAVBA-WEBU-2026-12-20.md `49b4d733c637412709199853617fe22863293b492bd48bf38abd101182c864d2`
- INVENTURA-PRED-STAVBOU.md `ab642330a99789811d6d279a73599e17e9436151350067fef83e6791ee0d00d1`

## NOT_VERIFIED

Odborná a právní revize obsahu vč. KPR a hierarchie 155/112 CZ+SK, test na
zařízení, skutečný tisk, čtení nahlas na zařízení, test se seniory,
WCAG 2.2 AA audit. Adresa webu a recenzent nevybraní.

## Otázky re-auditu

1. Verdikty: (a) uzavření nálezů AUDIT 01, (b) postavený web jako celek,
   (c) připravenost na další krok (revize / zařízení / nasazení s noindex).
2. Které nálezy AUDIT 01 zůstávají otevřené a s jakou závažností?
3. Nová rizika vzniklá stavbou (statický web, data jako JSON, localStorage)?
4. Co musí proběhnout před jakýmkoli nasazením, i s noindex?
5. Pořadí dalších kroků a co rozhoduje Jiří.
