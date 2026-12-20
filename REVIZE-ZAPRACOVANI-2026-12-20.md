# Zapracování zdrojové revize obsahu — web 0.5.0 (20. 12. 2026)

Rozhodnutí Jiřího: revizi dělá Sofie s GPT a Gemini podle odborných zdrojů;
místo štítku ověření web uvádí zdroje odborných znalostí. GPT verdikt
CONDITIONAL PASS — zapracováno s jeho korekcemi. Jen lokálně, nic nasazené
ani publikované. **Interně obsah dál NOT_VERIFIED**: AI revize podle zdrojů
není schválení kvalifikovaným zdravotnickým recenzentem; odborná a právní
revize před veřejným vydáním dál nutná.

## Co přesně změněno (všech 11 situací CZ+SK v src/obsah.mjs)

- Průřezově: bezpečí místa, „Postup pro dospělého“ u každé situace (děti
  jinak, volat a řídit se operátorem), volání hned, co nedělat, co sledovat.
  Čísla 155 primárně CZ i SK, 112 alternativa (více složek/nejistota),
  150 hasiči, 158 policie/polícia.
- KPR: volání ihned při nereagování, dýchání během hovoru, hlasitý
  odposlech, lapavé dechy nejsou normální dýchání, při nejistotě zahájit;
  technika střed hrudníku/dolní polovina hrudní kosti, 100–120/min, 5–6 cm,
  uvolnit, minimalizovat přerušení, 30:2 vycvičení, ostatní jen stlačování;
  AED nedotýkat se při analýze/výboji.
- Bezvědomí: zotavovací poloha jen při normálním dýchání a bez známého
  traumatu, pravidelná kontrola dýchání, nic do úst.
- Infarkt: volat 155 krok 1, klid a pohodlná poloha, aspirin 150–500 mg
  žvýkací jako doporučení dle ERC pokud není alergie (při nejistotě zeptat
  se operátora), vlastní nitroglycerin, nevozit sám.
- Mrtvice: FAST, volat hned, čas naposledy v pořádku, nic jíst ani pít
  (NHS Inform), nečekat na odeznění.
- Krvácení: přímý tlak hned + současné volání, další vrstva/hemostatický
  obvaz, tlakový obvaz; turniket bez prodlení při život ohrožujícím
  krvácení z končetiny nezvládnutém tlakem, 5–7 cm nad ránu ne přes kloub,
  dotáhnout, čas, nepovolovat; zvedání končetiny vypuštěno.
- Dušení dospělý: účinný kašel povzbudit; až 5 úderů mezi lopatky, pak až
  5 stlačení nadbřišku, střídat; žádné slepé prsty, nic pít; bezvědomí KPR;
  po úspěšném stlačení lékařské vyšetření.
- Popálenina: chladit 20 min tekoucí chladnou/vlažnou vodou (NHS),
  přilepený oděv neodtrhávat, žádný led/masti/máslo, puchýře nepropichovat
  (NHS Blisters), nelepivé krytí, teplo; chemie/elektřina bezpečí a operátor;
  rozšířená kritéria volání.
- Pád: nezvedat automaticky po vážném pádu, volat když nemůže vstát /
  zranění / červené vlajky, sledovat; ne absolutní pravidlo pro každý pád.
- Anafylaxe: autoinjektor bez odkladu do vnějšího stehna, nevstávat a
  nechodit, druhá dávka po 5 min při přetrvávajících příznacích,
  antihistaminikum nenahrazuje adrenalin, bez univerzální dávky.
- Přehřátí/úpal: zmatenost = volat a chladit současně, nečekat na 40 °C,
  aktivní chlazení, tekutiny jen při vědomí a bezpečném polykání.
- Nízký cukr: 15–20 g jen při vědomí a bezpečném polykání, opakovat po
  15 min, svačina po zlepšení, bezvědomí nic ústy + volat, glukagon jen
  předepsaný a vycvičený.
- Nácvikové otázky sladěné s novými kroky.

## Zdroje na webu

Banner 0.5.0: „obsah sestavený podle odborných zdrojů (odkazy ve Více)“,
bez štítku NOT_VERIFIED. Sekce Více „Zdroje odborných znalostí“ s 9 odkazy:
ERC Guidelines 2025 First Aid a Adult BLS, Česká resuscitační rada, HZS ČR,
slovensko.sk, NHS Falls, NHS Burns and scalds, NHS Blisters, NHS Inform
Stroke first aid. Formulace „Obsah sestavený podle odborných zdrojů“,
žádné tvrzení o schválení recenzentem. Zdroje i v datech
(`ZDROJE` v src/obsah.mjs, `zdroje` v web/data/obsah.json).

## Verze a ověření

Lokální 0.5.0 všude (obsah, aplikace, package, Control registrace, README,
banner). Web přesestavený `node nastroje/sestav-web.mjs`.
Testy **27/27 PASS** (2 nové: zdroje/banner, korekce GPT v obsahu).
Screenshoty prohlédnuté vlastníma očima: mobil 390×844 domov/KPR/více a
desktop 1280×900 domov (`screenshoty/web050-*.png`) — bez ořezů, banner
0.5.0, Sam i texty sedí. Při první kontrole screenshot odhalil rozbitý JS
(uvozovky v odkazech zdrojů), opraveno a znovu ověřeno.
`test-na-zarizeni.html` regenerovaný jako jeden soubor s obrázky.

## Hashes (SHA-256)

- web/index.html `f946af18e0025de9146f8bd5970f98a3197e0ac06c6e601907df71c358aeee2e`
- src/obsah.mjs `a5c9fdcaf3194cc622b2d962d501919de1e6d158d5e092dfcb16c6650d7d931f`
- web/data/obsah.json `df4fd7baa86b1faa1915d2dc89c65e552fa596a2559f1d1849c02c5342ea5e33`
- test-na-zarizeni.html `252a9f6cb586c09e57c4d420b8f0f806b078745c61a087a5147e741a7adc1d00`

## Dál NOT_VERIFIED interně

Schválení kvalifikovaným zdravotnickým recenzentem, právní revize, test na
zařízení a tisku nové verze, čtení nahlas, test se seniory, WCAG 2.2 AA,
nasazení na pomoc.tatovacesta.cz (až po schválení konkrétní verze Jiřím).
