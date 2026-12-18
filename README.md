# První pomoc se Samem pro dospělé a seniory — kostra 0.1.0

Schválená Jiřím 18. 12. 2026, zdroj v tomto repu; žádný deploy ani publikování, odborná a právní revize nutná.

Klidný nácvik první pomoci pro dospělé, seniory a pečující, bez horní věkové hranice.
10 situací CZ+SK, krizový režim s offline krizovou stránkou (kroky a tísňová čísla
přímo v zařízení), velké písmo, důstojný tón, bez časových limitů.

**Obsah není odborně ani právně ověřený (NOT_VERIFIED). Před jakýmkoli vydáním je nutná
odborná a právní revize.** Aplikace nenahrazuje tísňové volání — v ohrožení života volejte 112.
Nikdy netvrdíme, že je pomoc na cestě; to ví jen operátor tísňové linky.
Nic není pushnuté, nasazené ani publikované.

## Struktura
- `src/obsah.mjs` — 10 situací (kroky, kdy volat, nácvik) CZ+SK, tísňová čísla
- `src/aplikace.mjs` — nácvik, krizový režim (offline), lokální pokrok
- `src/rodice.mjs` — jednotná sekce pro rodiče/pečující (5 kategorií, PIN jen na chráněné,
  aktualizace bez PINu, Účet rodiče / Synthesis ID prepared a vypnutý)
- `control-registrace.json` — prepared, hidden, přepínače off
- `nahled.html` — mobilní náhled 390 px, velké písmo (noindex); `screenshoty/`
- `testy/` — `node --test "testy/*.test.mjs"`
