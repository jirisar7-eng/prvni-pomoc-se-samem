# Test webu 0.4.0 na zařízení a tisku (20. 12. 2026)

Soubor `test-na-zarizeni.html` (SHA-256
`e176e349a76d430cbeec28860aa4a0862a6ad2c7af5620e40f65df2e7f666b7c`) je celý
web v jednom souboru včetně obrázků. Obsah je NOT_VERIFIED.
**Kvůli testu netelefonovat na 155 ani 112** — tlačítko volání jen
zkontrolovat, že nabídne správné číslo, a hovor neuskutečnit.

## Mobil (Xiaomi 13T Pro) a tablet (Xiaomi Pad 6S Pro)

1. Stáhnout soubor z chatu a otevřít v Chromu.
2. Domov: Sam, nadpis a tlačítko Volat 155 celé, nic oříznuté.
3. Navigace: projít Domov → Co dělat teď → Situace → Nácvik → Krizová
   karta → Více; posuvník nahoře funguje, aktivní položka zvýrazněná.
4. Co dělat teď: tlačítka Volat 155 a 112 vedle sebe, seznam čísel
   začíná 155.
5. Situace: KPR první; otevřít KPR, kroky čitelné, pevné tlačítko dole
   nezakrývá poslední řádek po doscrollování.
6. Čtení nahlas u KPR: hlas česky, srozumitelný; přepnout SK a zkusit
   slovensky. Když hlas nejde, musí se ukázat hláška.
7. A+ : písmo se zvětší a nic se nerozbije; CZ/SK přepnutí přeloží vše.
8. Nácvik: odpovědět na otázku, pokrok se uloží; zavřít a znovu otevřít
   soubor, pokrok zůstává.
9. Krizová karta: vyplnit testovací údaje (ne skutečné léky), uložit,
   znovu otevřít — údaje zůstávají. Pak ve Více smazat lokální data a
   ověřit, že karta i pokrok jsou pryč.
10. Volat 155: klepnout, telefon nabídne číslo 155 — **nevolat**, vrátit se.

## Tisk karty

1. Vyplnit kartu testovacími údaji a klepnout na tisk / uložit jako PDF.
2. Náhled: jen karta, ne celý web; datum aktualizace a varování na kartě;
   písmo čitelné i černobíle.
3. Vytisknout A4, zkontrolovat čitelnost z metru a že nic nechybí.
4. Po testu výtisk s testovacími údaji zničit.

## Hlášení výsledků

U každého bodu stačí: OK / co přesně nefunguje + screenshot. Zařízení a
prohlížeč uvést. Výsledky Sofie zapíše do projektu, Notionu a checklistu.

## Průběžný výsledek z Jiřího zařízení (20. 12. 2026 16:21)

- Screenshot z mobilu: Nácvik KPR funguje, pokrok „Nacvičeno: 1 z 11“,
  odpovědi i pevné Volat 155 čitelné bez ořezů.
- Jiřího připomínka: při další otázce se obrazovka musí rovnou otevřít na
  místě otázky. Opraveno tentýž den: tlačítko Další situace po překreslení
  plynule posune na kartu otázky (scroll-margin kvůli hlavičce). Web
  přesestavený, testy 25/25 PASS, nový test-na-zarizeni.html SHA-256
  `0b23d53d3ecf55e7e2fdbd2929b45616e84674c6d8c0ea93627d739f7ed42cf4`.
  Ověření opravy na zařízení čeká na Jiřího.
