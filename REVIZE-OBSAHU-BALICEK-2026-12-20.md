# Balíček k odborné revizi obsahu — První pomoc se Samem 0.4.0

Připraveno 20. 12. 2026 (Europe/Prague) pro recenzenta. Web je postavený
jen lokálně, nic není nasazené ani publikované. Obsah je **NOT_VERIFIED**:
bez odborného schválení nesmí ven (nález P0 obou auditů 20. 12. 2026).

## Co má revize rozhodnout

U každé situace níže zvlášť pro CZ a SK:
1. Správnost a pořadí kroků, co nesmí čekat.
2. Kdy volat a hierarchie čísel: návrh má **155 primárně, 112 alternativně**
   v CZ i SK — potvrdit samostatně pro každou zemi, vč. 150/158.
3. Kontraindikace — co člověk nesmí dělat (v textech zatím výslovně chybí).
4. Rozdíly podle věku (dospělý / dítě / senior) — postup pro dospělého
   nesmí být vydávaný za platný pro dítě.
5. Léky a pomůcky (AED, adrenalinové pero, cukr) — kdy a za jakých podmínek.
6. Srozumitelnost pro laika a seniora, CZ i SK jazyková správnost.
7. Nácviková otázka: správná odpověď a bezpečnost chybných variant.

Navržené pořadí revize: KPR → bezvědomí → bolest na hrudi → mrtvice →
silné krvácení → dušení → zbytek katalogu.

## Evidence balíčku

- `web/data/obsah.json` SHA-256 `db9ee8da586e73a246a4459f0eaa221446fdf908fac7a61a130a958bacf39d47`
- `src/obsah.mjs` SHA-256 `e39d89d5d0428820347bcfc6ea1ff176787d1b51ae11fc708d11f61d4dd0ed94`
- `web/index.html` SHA-256 `01cbbba94d837883c999bbd9105b02132b2be7ad38c06f538ebe4616c769399c`
- Testy projektu 25/25 PASS (ověřeno 20. 12. 2026); testy neprokazují
  správnost zdravotnického obsahu.
- Doporučené zdroje z auditu: ERC Guidelines 2025 (First Aid / BLS),
  ZZS a oficiální pokyny pro veřejnost v CZ a SK. Uvedení zdroje
  nenahrazuje revizi.

## Metadata k doplnění recenzentem (životní cyklus obsahu)

Autor obsahu, recenzent a odbornost, zdroj a jeho verze, datum revize,
termín další kontroly, stav DRAFT → EXPERT_REVIEW → APPROVED → PUBLISHED
→ REVIEW_DUE, možnost okamžitého stažení obsahu. Zatím vše prázdné.

## Tísňová čísla v návrhu

- **155** — CZ: Zdravotnická záchranná služba — při ohrožení zdraví · SK: Záchranná zdravotná služba — pri ohrození zdravia
- **112** — CZ: Jednotné evropské tísňové číslo · SK: Jednotné európske tiesňové číslo
- **150** — CZ: Hasiči · SK: Hasiči
- **158** — CZ: Policie · SK: Polícia

Upozornění webu: CZ „Při ohrožení zdraví volejte 155 (alternativně 112). Tento web nenahrazuje tísňové volání.“ · SK „Pri ohrození zdravia volajte 155 (alternatívne 112). Tento web nenahrádza tiesňové volanie.“

## Situace (11)

### 1. Zástava oběhu a resuscitace (KPR) / Zástava obehu a resuscitácia (KPR) (`kpr`)

- Kdy volat CZ: Volejte 155 (alternativně 112), pokud člověk nereaguje a nedýchá normálně.
- Kedy volať SK: Volajte 155 (alternatívne 112), ak človek nereaguje a nedýcha normálne.
- Krok 1 CZ: Oslovte člověka nahlas a jemně s ním zatřeste za ramena.
  - SK: Oslovte človeka nahlas a jemne ním zatraste za ramená.
- Krok 2 CZ: Pokud nereaguje, volejte 155 a řiďte se pokyny operátora.
  - SK: Ak nereaguje, volajte 155 a riaďte sa pokynmi operátora.
- Krok 3 CZ: Zkontrolujte dýchání. Když nedýchá normálně, začněte stlačovat hrudník podle pokynů operátora.
  - SK: Skontrolujte dýchanie. Keď nedýcha normálne, začnite stláčať hrudník podľa pokynov operátora.
- Krok 4 CZ: Pošlete někoho pro nejbližší AED, pokud je v okolí, a pokračujte podle pokynů operátora.
  - SK: Pošlite niekoho po najbližšie AED, ak je v okolí, a pokračujte podľa pokynov operátora.
- Nácvik CZ: Člověk nereaguje a nedýchá normálně. Co uděláte?
  - ✔ Volejte 155 a stlačujte hrudník podle pokynů operátora / SK: Volajte 155 a stláčajte hrudník podľa pokynov operátora
  - · Počkejte, jestli se sám probere / SK: Počkajte, či sa sám preberie
  - · Dejte mu napít / SK: Dajte mu napiť
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 2. Člověk v bezvědomí / Človek v bezvedomí (`bezvedomi`)

- Kdy volat CZ: Volejte 155 (alternativně 112), pokud člověk nereaguje a nedýchá normálně.
- Kedy volať SK: Volajte 155 (alternatívne 112), ak človek nereaguje a nedýcha normálne.
- Krok 1 CZ: Oslovte člověka nahlas a jemně s ním zatřeste za ramena.
  - SK: Oslovte človeka nahlas a jemne ním zatraste za ramená.
- Krok 2 CZ: Pokud nereaguje, volejte 155 a řiďte se pokyny operátora.
  - SK: Ak nereaguje, volajte 155 a riaďte sa pokynmi operátora.
- Krok 3 CZ: Zkontrolujte dýchání. Když nedýchá normálně, začněte stlačovat hrudník podle pokynů operátora.
  - SK: Skontrolujte dýchanie. Keď nedýcha normálne, začnite stláčať hrudník podľa pokynov operátora.
- Krok 4 CZ: Pošlete někoho pro nejbližší AED, pokud je v okolí.
  - SK: Pošlite niekoho po najbližšie AED, ak je v okolí.
- Nácvik CZ: Člověk nereaguje a nedýchá normálně. Co uděláte?
  - ✔ Volejte 155 a řiďte se pokyny operátora / SK: Volajte 155 a riaďte sa pokynmi operátora
  - · Počkejte, jestli se sám probere / SK: Počkajte, či sa sám preberie
  - · Dejte mu napít / SK: Dajte mu napiť
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 3. Bolest na hrudi — podezření na infarkt / Bolesť na hrudi — podozrenie na infarkt (`infarkt`)

- Kdy volat CZ: Volejte 155 (alternativně 112) při bolesti nebo tlaku na hrudi, dušnosti či pocení.
- Kedy volať SK: Volajte 155 (alternatívne 112) pri bolesti alebo tlaku na hrudi, dýchavičnosti či potení.
- Krok 1 CZ: Posaďte člověka do klidné polohy a uvolněte těsné oblečení.
  - SK: Posaďte človeka do pokojnej polohy a uvoľnite tesné oblečenie.
- Krok 2 CZ: Volejte 155 a popište příznaky a místo.
  - SK: Volajte 155 a popíšte príznaky a miesto.
- Krok 3 CZ: Nenechávejte člověka samotného a sledujte jeho stav.
  - SK: Nenechávajte človeka samého a sledujte jeho stav.
- Krok 4 CZ: Připravte seznam léků, které člověk užívá, pokud ho znáte.
  - SK: Pripravte zoznam liekov, ktoré človek užíva, ak ho poznáte.
- Nácvik CZ: Člověka bolí na hrudi a špatně se mu dýchá. Co je správné?
  - ✔ Posadit do klidu a volat 155 / SK: Posadiť do pokoja a volať 155
  - · Nechat ho dojít domů pěšky / SK: Nechať ho dôjsť domov pešo
  - · Dát mu kávu / SK: Dať mu kávu
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 4. Příznaky mrtvice / Príznaky mozgovej príhody (`mrtvice`)

- Kdy volat CZ: Volejte 155 (alternativně 112) hned při poklesu koutku, slabosti ruky nebo poruše řeči.
- Kedy volať SK: Volajte 155 (alternatívne 112) hneď pri poklese kútika, slabosti ruky alebo poruche reči.
- Krok 1 CZ: Všimněte si času, kdy příznaky začaly.
  - SK: Všimnite si čas, kedy príznaky začali.
- Krok 2 CZ: Volejte 155 a popište, co pozorujete.
  - SK: Volajte 155 a popíšte, čo pozorujete.
- Krok 3 CZ: Nedávejte člověku nic jíst ani pít.
  - SK: Nedávajte človeku nič jesť ani piť.
- Krok 4 CZ: Uložte ho do pohodlné polohy a zůstaňte u něj.
  - SK: Uložte ho do pohodlnej polohy a zostaňte pri ňom.
- Nácvik CZ: Člověku poklesl koutek úst a špatně mluví. Co uděláte?
  - · Počkáte do rána / SK: Počkáte do rána
  - ✔ Hned volejte 155 a zapamatujte si čas začátku / SK: Hneď volajte 155 a zapamätajte si čas začiatku
  - · Dáte mu najíst / SK: Dáte mu najesť
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 5. Silné krvácení / Silné krvácanie (`krvaceni`)

- Kdy volat CZ: Volejte 155 (alternativně 112), pokud krvácení nejde zastavit nebo je člověk bledý a slabý.
- Kedy volať SK: Volajte 155 (alternatívne 112), ak krvácanie nejde zastaviť alebo je človek bledý a slabý.
- Krok 1 CZ: Tlačte přímo na ránu čistou látkou.
  - SK: Tlačte priamo na ranu čistou látkou.
- Krok 2 CZ: Pokud látka prosákne, přidejte další vrstvu a tlačte dál.
  - SK: Ak látka presiakne, pridajte ďalšiu vrstvu a tlačte ďalej.
- Krok 3 CZ: Volejte 155 a řiďte se pokyny operátora.
  - SK: Volajte 155 a riaďte sa pokynmi operátora.
- Krok 4 CZ: Zraněnou část pokud možno zvedněte a člověka udržujte v teple.
  - SK: Zranenú časť pokiaľ možno zdvihnite a človeka udržujte v teple.
- Nácvik CZ: Rána silně krvácí. Co uděláte jako první?
  - ✔ Tlačíte na ránu čistou látkou a voláte 155 / SK: Tlačíte na ranu čistou látkou a voláte 155
  - · Ránu necháte volně krvácet / SK: Ranu necháte voľne krvácať
  - · Ránu polijete vodou a odejdete / SK: Ranu polejete vodou a odídete
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 6. Dušení — cizí těleso v dýchacích cestách / Dusenie — cudzie teleso v dýchacích cestách (`duseni`)

- Kdy volat CZ: Volejte 155 (alternativně 112), pokud člověk nemůže dýchat, mluvit ani kašlat.
- Kedy volať SK: Volajte 155 (alternatívne 112), ak človek nemôže dýchať, hovoriť ani kašľať.
- Krok 1 CZ: Povzbuďte člověka ke kašli, pokud kašlat může.
  - SK: Povzbuďte človeka ku kašľu, ak kašľať môže.
- Krok 2 CZ: Když kašel nepomáhá, udeřte dlaní mezi lopatky podle pokynů operátora.
  - SK: Keď kašeľ nepomáha, udrite dlaňou medzi lopatky podľa pokynov operátora.
- Krok 3 CZ: Volejte 155 a řiďte se pokyny operátora.
  - SK: Volajte 155 a riaďte sa pokynmi operátora.
- Krok 4 CZ: Nedávejte člověku nic pít.
  - SK: Nedávajte človeku nič piť.
- Nácvik CZ: Člověk se dusí, ale může kašlat. Co uděláte?
  - ✔ Povzbudíte ho ke kašli a sledujete ho / SK: Povzbudíte ho ku kašľu a sledujete ho
  - · Dáte mu napít vody / SK: Dáte mu napiť vody
  - · Odejdete / SK: Odídete
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 7. Popálenina / Popálenina (`popaleni`)

- Kdy volat CZ: Volejte 155 (alternativně 112) při rozsáhlé popálenině, popálenině obličeje nebo u dítěte a seniora.
- Kedy volať SK: Volajte 155 (alternatívne 112) pri rozsiahlej popálenine, popálenine tváre alebo u dieťaťa a seniora.
- Krok 1 CZ: Chlaďte popálené místo vlažnou tekoucí vodou.
  - SK: Chlaďte popálené miesto vlažnou tečúcou vodou.
- Krok 2 CZ: Sundejte prsteny a volné oblečení kolem rány, přilepené nestrhávejte.
  - SK: Zložte prstene a voľné oblečenie okolo rany, prilepené nestrhávajte.
- Krok 3 CZ: Ránu volně zakryjte čistou látkou.
  - SK: Ranu voľne zakryte čistou látkou.
- Krok 4 CZ: Nepoužívejte masti, máslo ani led.
  - SK: Nepoužívajte masti, maslo ani ľad.
- Nácvik CZ: Čím popáleninu ošetříte jako první?
  - ✔ Vlažnou tekoucí vodou / SK: Vlažnou tečúcou vodou
  - · Máslem / SK: Maslom
  - · Ledem přímo na ránu / SK: Ľadom priamo na ranu
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 8. Pád seniora doma / Pád seniora doma (`pad`)

- Kdy volat CZ: Volejte 155 (alternativně 112) při bolesti hlavy, zvracení, poruše vědomí nebo podezření na zlomeninu.
- Kedy volať SK: Volajte 155 (alternatívne 112) pri bolesti hlavy, vracaní, poruche vedomia alebo podozrení na zlomeninu.
- Krok 1 CZ: Nespěchejte se zvedáním. Nejdřív se zeptejte, kde to bolí.
  - SK: Neponáhľajte sa so zdvíhaním. Najprv sa opýtajte, kde to bolí.
- Krok 2 CZ: Zkontrolujte, zda člověk nemá zranění hlavy.
  - SK: Skontrolujte, či človek nemá zranenie hlavy.
- Krok 3 CZ: Když si nejste jistí, volejte 155 a řiďte se pokyny.
  - SK: Keď si nie ste istí, volajte 155 a riaďte sa pokynmi.
- Krok 4 CZ: Udržujte člověka v teple a zůstaňte u něj.
  - SK: Udržujte človeka v teple a zostaňte pri ňom.
- Nácvik CZ: Senior upadl a bolí ho kyčel. Co je správné?
  - · Rychle ho postavíte / SK: Rýchlo ho postavíte
  - ✔ Nezvedáte ho násilím, zeptáte se na bolest a při pochybách voláte 155 / SK: Nedvíhate ho násilím, opýtate sa na bolesť a pri pochybnostiach voláte 155
  - · Necháte ho ležet a odejdete / SK: Necháte ho ležať a odídete
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 9. Těžká alergická reakce / Ťažká alergická reakcia (`alergie`)

- Kdy volat CZ: Volejte 155 (alternativně 112) při otoku rtů či jazyka, dušnosti nebo slabosti.
- Kedy volať SK: Volajte 155 (alternatívne 112) pri opuchu pier či jazyka, dýchavičnosti alebo slabosti.
- Krok 1 CZ: Volejte 155 a popište příznaky.
  - SK: Volajte 155 a popíšte príznaky.
- Krok 2 CZ: Pokud má člověk vlastní adrenalinové pero a umí ho použít, pomozte mu s ním.
  - SK: Ak má človek vlastné adrenalínové pero a vie ho použiť, pomôžte mu s ním.
- Krok 3 CZ: Posaďte člověka do polohy, ve které se mu nejlépe dýchá.
  - SK: Posaďte človeka do polohy, v ktorej sa mu najlepšie dýcha.
- Krok 4 CZ: Sledujte dýchání a řiďte se pokyny operátora.
  - SK: Sledujte dýchanie a riaďte sa pokynmi operátora.
- Nácvik CZ: Po jídle člověku otékají rty a špatně se mu dýchá. Co uděláte?
  - ✔ Volejte 155 a pomozte mu s jeho adrenalinovým perem, pokud ho má / SK: Volajte 155 a pomôžte mu s jeho adrenalínovým perom, ak ho má
  - · Počkáte hodinu / SK: Počkáte hodinu
  - · Dáte mu další jídlo / SK: Dáte mu ďalšie jedlo
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 10. Přehřátí a úpal / Prehriatie a úpal (`prehra-ti`)

- Kdy volat CZ: Volejte 155 (alternativně 112) při zmatenosti, zvracení nebo poruše vědomí.
- Kedy volať SK: Volajte 155 (alternatívne 112) pri zmätenosti, vracaní alebo poruche vedomia.
- Krok 1 CZ: Přesuňte člověka do stínu a chladnějšího místa.
  - SK: Presuňte človeka do tieňa a chladnejšieho miesta.
- Krok 2 CZ: Uvolněte oblečení a chlaďte kůži vlhkou látkou.
  - SK: Uvoľnite oblečenie a chlaďte kožu vlhkou látkou.
- Krok 3 CZ: Pokud je při vědomí, nabídněte po malých doušcích vodu.
  - SK: Ak je pri vedomí, ponúknite po malých dúškoch vodu.
- Krok 4 CZ: Při zhoršení volejte 155.
  - SK: Pri zhoršení volajte 155.
- Nácvik CZ: Člověk je po horku zmatený a zvrací. Co uděláte?
  - ✔ Volejte 155 a chlaďte ho ve stínu / SK: Volajte 155 a chlaďte ho v tieni
  - · Necháte ho na slunci / SK: Necháte ho na slnku
  - · Dáte mu horký čaj / SK: Dáte mu horúci čaj
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

### 11. Nízký cukr u diabetika / Nízky cukor u diabetika (`nizky-cukr`)

- Kdy volat CZ: Volejte 155 (alternativně 112), pokud člověk nemůže polykat, je zmatený nebo v bezvědomí.
- Kedy volať SK: Volajte 155 (alternatívne 112), ak človek nemôže prehĺtať, je zmätený alebo v bezvedomí.
- Krok 1 CZ: Pokud je člověk při vědomí a může polykat, dejte mu sladký nápoj nebo hroznový cukr.
  - SK: Ak je človek pri vedomí a môže prehĺtať, dajte mu sladký nápoj alebo hroznový cukor.
- Krok 2 CZ: Počkejte a sledujte, zda se stav zlepší.
  - SK: Počkajte a sledujte, či sa stav zlepší.
- Krok 3 CZ: Když se nezlepší nebo nemůže polykat, volejte 155.
  - SK: Keď sa nezlepší alebo nemôže prehĺtať, volajte 155.
- Krok 4 CZ: Člověku v bezvědomí nedávejte nic do úst.
  - SK: Človeku v bezvedomí nedávajte nič do úst.
- Nácvik CZ: Diabetik je zpocený, třese se a je při vědomí. Co pomůže?
  - ✔ Sladký nápoj nebo hroznový cukr / SK: Sladký nápoj alebo hroznový cukor
  - · Inzulín navíc / SK: Inzulín navyše
  - · Nic, počkat / SK: Nič, počkať
- Revize: [ ] kroky [ ] kdy volat a čísla CZ [ ] čísla SK [ ] kontraindikace [ ] věk [ ] léky/pomůcky [ ] jazyk CZ [ ] jazyk SK — verdikt: ____

## Co balíček neřeší (dál NOT_VERIFIED)

Právní revize, test na zařízení, skutečný tisk krizové karty, čtení
nahlas na zařízení, test se seniory, WCAG 2.2 AA audit, adresa webu
a nasazení konkrétní verze. Katalog 11 situací není úplný seznam
nouzových stavů a web to tak i říká.
