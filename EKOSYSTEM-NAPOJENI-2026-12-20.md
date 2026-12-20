# Napojení na ekosystém Synthesis — 20. 12. 2026

Jiří 20. 12. 2026 17:48: připojit na Control, status a celý ekosystém.
Nasazení webu 0.6.1 na VPS běží zvlášť přes Cockpit.

## Inventura (ověřeno 20. 12. 2026)

- **Synthesis Control**: konektor připojený, token Sofie č. 3, admin:write,
  projekty jen BEZPECNE_SE_SAMEM, MATEMATIKA_SE_SAMEM, SAMOVY_MINIHY
  (ověřeno `whoami` + `projects`). Registrace nového projektu přes agentní
  API neexistuje: `POST /v1/agent/admin/projects` vrátilo 404 not_found.
  Projekt musí založit neomezený admin v Control UI; agentní token měnit
  životní cyklus projektů nesmí.
- **Status** https://status.tatovacesta.cz: živý, verze a stavy bere
  z živých endpointů služeb a sekci „Projekty z rozcestníku“ z rozcestníku.
  Samostatný zápis bez rozcestníku/endpointu nejde.
- **Rozcestník projektů**: veřejná `/projekty` CZ+SK + API
  `/v1/public/projects` + embed; nový projekt vzniká jako skrytý návrh
  karty, viditelnost není aktivace, publikuje jen neomezený admin,
  agentní token měnit nesmí.
- **Notion**: kniha projektu existuje
  (43aa127f-178a-81e2-8044-ea2e699a1370), průběžně aktualizovaná.

## Provedeno

- `control-registrace.json` aktualizovaná na pravdivý stav: verze 0.6.1,
  web pomoc.tatovacesta.cz, repo, licence MIT, stav prepared (do živého
  ověření nasazení), rozcestník visible se štítkem Novinka CZ+SK,
  přepínače dál false. VERIFIED lokálně.

## Připravené balíčky, čeká na admina / nasazení

1. **Control**: založit projekt `PRVNI_POMOC_SE_SAMEM`, název
   „První pomoc se Samem“, stav prepared, popis z control-registrace.json,
   přepínače volnyAiHovor a krizovaKartaSdileni false. Po založení přidat
   projekt do rozsahu tokenu Sofie. PLANNED, čeká neomezený admin.
2. **Rozcestník**: karta podle control-registrace.json (Novinka, popis
   CZ+SK, odkaz pomoc.tatovacesta.cz), publikuje neomezený admin.
   PLANNED.
3. **Status**: po publikaci karty se projekt objeví v sekci rozcestníku;
   vlastní health endpoint statický web nemá, verze se bere z rozcestníku.
   PLANNED.

## Chybí / NOT_VERIFIED

- Živé ověření pomoc.tatovacesta.cz po nasazení (běží zvlášť).
- Založení projektu v Controlu adminem, publikace karty rozcestníku.
- Kvalifikovaný recenzent, právní revize, zařízení/tisk/senioři/WCAG.
