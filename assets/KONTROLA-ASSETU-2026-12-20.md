# První pomoc se Samem — kontrola assetů 2026-12-20

Lokálně vygenerováno 20. 12. 2026 (Europe/Prague) podle
`NAVRH-SPOLECNYCH-ASSETU-SE-SAMEM-2026-12-20.md` §2–4 a referenčního
charakter sheetu Sama. Nic nenasazeno, nepublikováno, nepushnuto.

Styl: Sam = dospělý zlatý pejsek, krémový čumák, dlouhé svěšené uši,
tmavě zelený šátek se žlutým proužkem; plochá vektorová ilustrace
s jemnou texturou, paleta #EEF6F3 / #1F7A68 / #E9A820 / #356FA3 /
#B94A2E, žádný text/písmena/čísla/loga, jeden jasný děj, bezpečný
okraj, dekorace navíc v zadání výslovně zakázaná.

Bezpečnost obsahu: První pomoc pro dospělé a seniory — jen klidné
doprovodné scény, žádné zdravotnické postupy, žádná zranění/krev,
žádný člověk v bezvědomí. Postup nese text po odborné revizi
(NOT_VERIFIED); obrázky postup nenahrazují ani nedokládají.

Kontrola: každý soubor prohlédnutý vlastníma očima (muse.read),
prvky spočítané proti zadání, rozměr a velikost změřené lokálně,
SHA-256 spočítané z finálních souborů.

| Soubor | Rozměr | Velikost | Zadání | Spočítáno | Verdikt | SHA-256 |
|---|---|---:|---|---|---|---|
| `pomoc-hero.webp` | 1440×810 | 139 080 B (≤150 kB) | Sam vedle přesně 1 červené lékárničky s bílým křížem, klidné domácí pozadí | 1 Sam, 1 červená lékárnička, 1 bílý kříž, 0 lidí, 0 textu/čísel/log | PASS | `e1286585b202a3d61f91de60680a42feadfc48c358bb3e7f27cb18b7b3b76a53` |
| `pomoc-telefon-scena.webp` | 960×640 | 84 548 B (≤90 kB) | Sam s přesně 1 telefonem u ucha, volání pomoci, bez čísel na displeji | 1 Sam, 1 telefon u ucha, prázdný displej, 0 čísel/textu, 0 lidí | PASS | `e97868f4fc88defab8e4dfbdd33d096f5747f68473d04b8c99a13ba274a9cbfd` |
| `pomoc-lekarnicka-scena.webp` | 960×640 | 63 128 B (≤90 kB) | Sam a přesně 1 otevřená lékárnička s přesně 3 předměty uvnitř (obvaz, náplast, nůžky) | 1 Sam, 1 otevřená lékárnička, uvnitř přesně 3: 1 role obvazu, 1 náplast, 1 nůžky; 0 lidí, 0 textu | PASS | `6cbd5ce3aad743160c36cbef028165b74be0ef8e8f7ec79b050ce1f5fe30106c` |
| `pomoc-senior-scena.webp` | 960×640 | 43 262 B (≤90 kB) | Sam sedí klidně vedle přesně 1 seniora v křesle, 1 hrnek čaje na stolku, důstojný klidný tón | Náhrada po FAIL první verze (duplikovaný šátek, dekorace): 1 Sam, 1 senior v modrém svetru bez šátku, 1 křeslo, 1 stolek, 1 hladký hrnek, 0 dekorace/textu | PASS | `e3d982ec97d8b1e60ba5dc16ebe546682686972a79b737f975367f68b463e186` |

## Shrnutí

- PASS: 4 ze 4 (senior scéna po přegenerování náhrady).
- U žádného obrázku není text, písmena, čísla, logo, zranění, krev,
  člověk v bezvědomí ani zdravotnický postup.
- Odborná revize textů první pomoci: NOT_VERIFIED.
