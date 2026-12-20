// První pomoc se Samem pro dospělé a seniory — web 0.6.1 (jen lokálně), vlastní obsah CZ+SK.
// Obsah sestavený podle odborných zdrojů (ZDROJE níže); revize Sofie + GPT + Gemini 20. 12. 2026.
// Interně dál NOT_VERIFIED: AI revize podle zdrojů není schválení kvalifikovaným recenzentem,
// odborná a právní revize před veřejným vydáním dál nutná. Na webu se uvádějí zdroje (rozhodnutí Jiřího).
// Web nenahrazuje tísňové volání ani odbornou péči. Při ohrožení zdraví volejte 155 (alternativně 112).
// Nikdy netvrdíme, že je pomoc na cestě — to ví jen operátor tísňové linky.
export const PROJEKT = { id:"prvni-pomoc-se-samem", verze:"0.6.1",
  nazev:{cs:"První pomoc se Samem",sk:"Prvá pomoc so Samom"},
  proKoho:{cs:"Dospělí, senioři a pečující. Bez horní věkové hranice. Postupy jsou pro dospělého; u dětí se liší.",sk:"Dospelí, seniori a opatrovatelia. Bez hornej vekovej hranice. Postupy sú pre dospelého; u detí sa líšia."},
  revize:{stav:"NOT_VERIFIED",
    cs:"Obsah sestavený podle odborných zdrojů uvedených na webu. Interně dál bez schválení kvalifikovaným recenzentem; odborná a právní revize před veřejným vydáním nutná.",
    sk:"Obsah zostavený podľa odborných zdrojov uvedených na webe. Interne ďalej bez schválenia kvalifikovaným recenzentom; odborná a právna revízia pred verejným vydaním nutná."},
  upozorneni:{cs:"Při ohrožení zdraví volejte 155 (alternativně 112). Tento web nenahrazuje tísňové volání.",
               sk:"Pri ohrození zdravia volajte 155 (alternatívne 112). Tento web nenahrádza tiesňové volanie."} };
export const ZDROJE = [
 {
  "nazev": "ERC Guidelines 2025 — First Aid",
  "url": "https://www.erc.edu/media/i2vllpae/gl2025-12-faid-e.pdf"
 },
 {
  "nazev": "ERC Guidelines 2025 — Adult Basic Life Support",
  "url": "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines"
 },
 {
  "nazev": "Česká resuscitační rada — ke stažení",
  "url": "https://www.resuscitace.cz/ke-stazeni"
 },
 {
  "nazev": "HZS ČR — Kdy a jakou pomoc přivolat",
  "url": "https://hzscr.gov.cz/soubor/tisnova-linka-112-kdy-a-jakou-pomoc-privolat-pdf.aspx"
 },
 {
  "nazev": "slovensko.sk — Služby poskytované prostredníctvom tiesňových liniek",
  "url": "https://www.slovensko.sk/sk/zivotne-situacie/zivotna-situacia/_sluzby-poskytovane-prostrednic"
 },
 {
  "nazev": "NHS — Falls",
  "url": "https://www.nhs.uk/conditions/falls/"
 },
 {
  "nazev": "NHS — Burns and scalds",
  "url": "https://www.nhs.uk/content-widgets/health-a-to-z/burns-and-scalds"
 },
 {
  "nazev": "NHS — Blisters",
  "url": "https://www.nhs.uk/conditions/blisters/"
 },
 {
  "nazev": "NHS Inform — Stroke first aid",
  "url": "https://www.nhsinform.scot/tests-and-treatments/first-aid/stroke-first-aid"
 },
 {
  "nazev": "Aplikace Záchranka — mapa AED v Česku",
  "url": "https://www.zachrankaapp.cz/cs/aed"
 },
 {
  "nazev": "Operačné stredisko ZZS SR — mapa AED na Slovensku",
  "url": "https://aed.155.sk/"
 }
];
export const TISNOVA_CISLA = [{cislo:"155",cs:"Zdravotnická záchranná služba — při ohrožení zdraví",sk:"Záchranná zdravotná služba — pri ohrození zdravia"},
 {cislo:"112",cs:"Jednotné evropské tísňové číslo — více složek nebo nejistota",sk:"Jednotné európske tiesňové číslo — viac zložiek alebo neistota"},
 {cislo:"150",cs:"Hasiči",sk:"Hasiči"},{cislo:"158",cs:"Policie",sk:"Polícia"}];
export const SITUACE = [
 {
  "id": "kpr",
  "nazev": {
   "cs": "Zástava oběhu a resuscitace (KPR)",
   "sk": "Zástava obehu a resuscitácia (KPR)"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned, když člověk nereaguje. U dítěte volejte a řiďte se operátorem, postup se liší.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď, keď človek nereaguje. U dieťaťa volajte a riaďte sa operátorom, postup sa líši."
  },
  "kroky": [
   {
    "cs": "Zkontrolujte, že je místo bezpečné. Oslovte člověka nahlas a jemně s ním zatřeste za ramena.",
    "sk": "Skontrolujte, či je miesto bezpečné. Oslovte človeka nahlas a jemne ním zatraste za ramená."
   },
   {
    "cs": "Když nereaguje, hned volejte 155 (alternativně 112), zapněte hlasitý odposlech a řiďte se operátorem. Dýchání sledujte během hovoru; lapavé dechy nejsou normální dýchání. Při nejistotě stlačování zahajte, operátor vám pomůže.",
    "sk": "Keď nereaguje, hneď volajte 155 (alternatívne 112), zapnite hlasitý odposluch a riaďte sa operátorom. Dýchanie sledujte počas hovoru; lapavé dychy nie sú normálne dýchanie. Pri neistote stláčanie začnite, operátor vám pomôže."
   },
   {
    "cs": "Když nedýchá normálně, stlačujte střed hrudníku (dolní polovinu hrudní kosti) 100–120× za minutu do hloubky 5–6 cm, po každém stlačení hrudník zcela uvolněte a přerušení minimalizujte. Vycvičený zachránce střídá 30 stlačení a 2 vdechy, ostatní stlačují bez přestávek.",
    "sk": "Keď nedýcha normálne, stláčajte stred hrudníka (dolnú polovicu hrudnej kosti) 100–120× za minútu do hĺbky 5–6 cm, po každom stlačení hrudník celkom uvoľnite a prerušenia minimalizujte. Vycvičený záchranca strieda 30 stlačení a 2 vdychy, ostatní stláčajú bez prestávok."
   },
   {
    "cs": "Pošlete někoho pro AED — sami neodcházejte na úkor stlačování. Zapněte ho a řiďte se jeho pokyny; při analýze a výboji se člověka nedotýkejte. Stlačujte dál do předání záchranářům nebo dokud člověk nezačne normálně dýchat.",
    "sk": "Pošlite niekoho po AED — sami neodchádzajte na úkor stláčania. Zapnite ho a riaďte sa jeho pokynmi; pri analýze a výboji sa človeka nedotýkajte. Stláčajte ďalej do odovzdania záchranárom alebo kým človek nezačne normálne dýchať."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověk nereaguje a nedýchá normálně. Co uděláte?",
    "sk": "Človek nereaguje a nedýcha normálne. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Hned volejte 155 a stlačujte hrudník podle pokynů operátora",
     "sk": "Hneď volajte 155 a stláčajte hrudník podľa pokynov operátora"
    },
    {
     "cs": "Počkejte, jestli se sám probere",
     "sk": "Počkajte, či sa sám preberie"
    },
    {
     "cs": "Dejte mu napít",
     "sk": "Dajte mu napiť"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "bezvedomi",
  "nazev": {
   "cs": "Člověk v bezvědomí",
   "sk": "Človek v bezvedomí"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při každém nereagování.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri každom nereagovaní."
  },
  "kroky": [
   {
    "cs": "Zkontrolujte bezpečí místa, oslovte člověka nahlas a jemně s ním zatřeste za ramena.",
    "sk": "Skontrolujte bezpečie miesta, oslovte človeka nahlas a jemne ním zatraste za ramená."
   },
   {
    "cs": "Když nereaguje, hned volejte 155 (alternativně 112) na hlasitý odposlech a řiďte se operátorem.",
    "sk": "Keď nereaguje, hneď volajte 155 (alternatívne 112) na hlasitý odposluch a riaďte sa operátorom."
   },
   {
    "cs": "Sledujte dýchání během hovoru. Když nedýchá normálně (ani lapavé dechy), začněte stlačovat hrudník jako u KPR a pošlete někoho pro AED.",
    "sk": "Sledujte dýchanie počas hovoru. Keď nedýcha normálne (ani lapavé dychy), začnite stláčať hrudník ako pri KPR a pošlite niekoho po AED."
   },
   {
    "cs": "Když dýchá normálně a není známé trauma, uložte ho na bok do zotavovací polohy, nic mu nedávejte do úst a dýchání pravidelně kontrolujte, dokud pomoc nepřevezme záchranná služba.",
    "sk": "Keď dýcha normálne a nie je známa trauma, uložte ho na bok do zotavovacej polohy, nič mu nedávajte do úst a dýchanie pravidelne kontrolujte, kým pomoc neprevezme záchranná služba."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověk nereaguje, ale dýchá normálně a nemá známé trauma. Co uděláte?",
    "sk": "Človek nereaguje, ale dýcha normálne a nemá známu traumu. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Volejte 155, uložte ho na bok a sledujte dýchání",
     "sk": "Volajte 155, uložte ho na bok a sledujte dýchanie"
    },
    {
     "cs": "Dejte mu napít",
     "sk": "Dajte mu napiť"
    },
    {
     "cs": "Nechte ho a odejděte",
     "sk": "Nechajte ho a odíďte"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "infarkt",
  "nazev": {
   "cs": "Bolest na hrudi — podezření na infarkt",
   "sk": "Bolesť na hrudi — podozrenie na infarkt"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při bolesti nebo tlaku na hrudi, dušnosti či pocení. Nečekejte, zda to přejde.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri bolesti alebo tlaku na hrudi, dýchavičnosti či potení. Nečakajte, či to prejde."
  },
  "kroky": [
   {
    "cs": "Hned volejte 155 (alternativně 112) a popište příznaky a místo.",
    "sk": "Hneď volajte 155 (alternatívne 112) a popíšte príznaky a miesto."
   },
   {
    "cs": "Posaďte člověka do pohodlné polohy, uvolněte těsné oblečení a zajistěte klid. Nikam sám nejezděte ani ho sami nevozte.",
    "sk": "Posaďte človeka do pohodlnej polohy, uvoľnite tesné oblečenie a zabezpečte pokoj. Nikam sami nechoďte autom ani ho sami nevozte."
   },
   {
    "cs": "Pokud nemá známou alergii na aspirin, doporučuje se co nejdřív rozžvýkat 150–500 mg aspirinu; při nejistotě se zeptejte operátora. Vlastní nitroglycerin mu pomozte užít.",
    "sk": "Ak nemá známu alergiu na aspirín, odporúča sa čo najskôr rozžuť 150–500 mg aspirínu; pri neistote sa opýtajte operátora. Vlastný nitroglycerín mu pomôžte užiť."
   },
   {
    "cs": "Zůstaňte u něj, sledujte stav a dýchání a připravte seznam jeho léků. Když přestane normálně dýchat, začněte KPR.",
    "sk": "Zostaňte pri ňom, sledujte stav a dýchanie a pripravte zoznam jeho liekov. Keď prestane normálne dýchať, začnite KPR."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověka bolí na hrudi a špatně se mu dýchá. Co je správné?",
    "sk": "Človeka bolí na hrudi a zle sa mu dýcha. Čo je správne?"
   },
   "odpovedi": [
    {
     "cs": "Hned volat 155 a posadit do klidu",
     "sk": "Hneď volať 155 a posadiť do pokoja"
    },
    {
     "cs": "Nechat ho dojít domů pěšky",
     "sk": "Nechať ho dôjsť domov pešo"
    },
    {
     "cs": "Dát mu kávu",
     "sk": "Dať mu kávu"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "mrtvice",
  "nazev": {
   "cs": "Příznaky mrtvice",
   "sk": "Príznaky mozgovej príhody"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při poklesu koutku, slabosti ruky nebo poruše řeči. Nečekejte, zda příznaky odezní.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri poklese kútika, slabosti ruky alebo poruche reči. Nečakajte, či príznaky odznie."
  },
  "kroky": [
   {
    "cs": "Zkontrolujte FAST: pokles koutku při úsměvu, slabost ruky, porucha řeči.",
    "sk": "Skontrolujte FAST: pokles kútika pri úsmeve, slabosť ruky, porucha reči."
   },
   {
    "cs": "Hned volejte 155 (alternativně 112) a řekněte, kdy byl člověk naposledy v pořádku.",
    "sk": "Hneď volajte 155 (alternatívne 112) a povedzte, kedy bol človek naposledy v poriadku."
   },
   {
    "cs": "Nedávejte mu nic jíst ani pít, mohl by se dusit.",
    "sk": "Nedávajte mu nič jesť ani piť, mohol by sa dusiť."
   },
   {
    "cs": "Uložte ho do pohodlné polohy, zůstaňte u něj a sledujte dýchání a vědomí.",
    "sk": "Uložte ho do pohodlnej polohy, zostaňte pri ňom a sledujte dýchanie a vedomie."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověku poklesl koutek úst a špatně mluví. Co uděláte?",
    "sk": "Človeku poklesol kútik úst a zle hovorí. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Počkáte do rána",
     "sk": "Počkáte do rána"
    },
    {
     "cs": "Hned volejte 155 a řekněte, kdy byl naposledy v pořádku",
     "sk": "Hneď volajte 155 a povedzte, kedy bol naposledy v poriadku"
    },
    {
     "cs": "Dáte mu najíst",
     "sk": "Dáte mu najesť"
    }
   ],
   "spravna": 1
  }
 },
 {
  "id": "krvaceni",
  "nazev": {
   "cs": "Silné krvácení",
   "sk": "Silné krvácanie"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při silném krvácení, bledosti nebo slabosti.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri silnom krvácaní, bledosti alebo slabosti."
  },
  "kroky": [
   {
    "cs": "Tlačte pevně přímo na ránu čistou látkou a současně volejte 155 (alternativně 112), nebo někoho o volání požádejte.",
    "sk": "Tlačte pevne priamo na ranu čistou látkou a súčasne volajte 155 (alternatívne 112), alebo niekoho o volanie požiadajte."
   },
   {
    "cs": "Když látka prosákne, přidejte další vrstvu nebo hemostatický obvaz vtlačený do rány a tlačte dál; pak přiložte tlakový obvaz. Tlak nepovolujte.",
    "sk": "Keď látka presiakne, pridajte ďalšiu vrstvu alebo hemostatický obväz vtlačený do rany a tlačte ďalej; potom priložte tlakový obväz. Tlak nepovoľujte."
   },
   {
    "cs": "Když život ohrožující krvácení z končetiny tlak nezastaví, bez prodlení přiložte turniket 5–7 cm nad ránu, ne přes kloub, dotáhněte ho, napište čas přiložení a nepovolujte ho.",
    "sk": "Keď život ohrozujúce krvácanie z končatiny tlak nezastaví, bez meškania priložte turniket 5–7 cm nad ranu, nie cez kĺb, dotiahnite ho, napíšte čas priloženia a nepovoľujte ho."
   },
   {
    "cs": "Člověka udržujte v teple, sledujte vědomí a dýchání a řiďte se operátorem.",
    "sk": "Človeka udržujte v teple, sledujte vedomie a dýchanie a riaďte sa operátorom."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Rána silně krvácí. Co uděláte jako první?",
    "sk": "Rana silno krváca. Čo urobíte ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Pevně tlačíte na ránu a voláte 155",
     "sk": "Pevne tlačíte na ranu a voláte 155"
    },
    {
     "cs": "Ránu necháte volně krvácet",
     "sk": "Ranu necháte voľne krvácať"
    },
    {
     "cs": "Ránu polijete vodou a odejdete",
     "sk": "Ranu polejete vodou a odídete"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "duseni",
  "nazev": {
   "cs": "Dušení — cizí těleso v dýchacích cestách",
   "sk": "Dusenie — cudzie teleso v dýchacích cestách"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého; u dítěte je jiný. Volejte 155 (alternativně 112), pokud člověk nemůže dýchat, mluvit ani účinně kašlat.",
   "sk": "Postup pre dospelého; u dieťaťa je iný. Volajte 155 (alternatívne 112), ak človek nemôže dýchať, hovoriť ani účinne kašľať."
  },
  "kroky": [
   {
    "cs": "Zeptejte se „Dusíte se?“ Když kašle účinně, povzbuďte ho ke kašli a sledujte ho.",
    "sk": "Opýtajte sa „Dusíte sa?“ Keď kašle účinne, povzbuďte ho ku kašľu a sledujte ho."
   },
   {
    "cs": "Když kašel nepomáhá nebo nemůže kašlat, volejte 155 (alternativně 112) a dejte až 5 úderů dlaní mezi lopatky.",
    "sk": "Keď kašeľ nepomáha alebo nemôže kašľať, volajte 155 (alternatívne 112) a dajte až 5 úderov dlaňou medzi lopatky."
   },
   {
    "cs": "Když to nepomůže, dejte až 5 stlačení nadbřišku a střídejte s údery do zad podle pokynů operátora. Prsty do úst naslepo nesahejte a nic mu nedávejte pít.",
    "sk": "Keď to nepomôže, dajte až 5 stlačení nadbruška a striedajte s údermi do chrbta podľa pokynov operátora. Prsty do úst naslepo nesiahajte a nič mu nedávajte piť."
   },
   {
    "cs": "Když ztratí vědomí, začněte KPR. I po úspěšném uvolnění stlačením nadbřišku zajistěte lékařské vyšetření.",
    "sk": "Keď stratí vedomie, začnite KPR. Aj po úspešnom uvoľnení stlačením nadbruška zabezpečte lekárske vyšetrenie."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověk se dusí, ale kašle účinně. Co uděláte?",
    "sk": "Človek sa dusí, ale kašle účinne. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Povzbudíte ho ke kašli a sledujete ho",
     "sk": "Povzbudíte ho ku kašľu a sledujete ho"
    },
    {
     "cs": "Dáte mu napít vody",
     "sk": "Dáte mu napiť vody"
    },
    {
     "cs": "Sáhnete mu prsty do úst",
     "sk": "Siahnete mu prstami do úst"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "popaleni",
  "nazev": {
   "cs": "Popálenina",
   "sk": "Popálenina"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) při velké nebo hluboké popálenině, popálenině obličeje, rukou, genitálií či kloubů, chemické nebo elektrické popálenině a při potížích s dýcháním.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) pri veľkej alebo hlbokej popálenine, popálenine tváre, rúk, genitálií či kĺbov, chemickej alebo elektrickej popálenine a pri ťažkostiach s dýchaním."
  },
  "kroky": [
   {
    "cs": "Odveďte člověka od zdroje tepla a chlaďte popálené místo tekoucí chladnou nebo vlažnou vodou 20 minut. U chemikálie a elektřiny nejdřív zajistěte bezpečí a řiďte se operátorem.",
    "sk": "Odveďte človeka od zdroja tepla a chlaďte popálené miesto tečúcou chladnou alebo vlažnou vodou 20 minút. Pri chemikálii a elektrine najprv zabezpečte bezpečie a riaďte sa operátorom."
   },
   {
    "cs": "Sundejte prsteny a volné oblečení kolem rány, přilepené neodtrhávejte. Puchýře nepropichujte.",
    "sk": "Zložte prstene a voľné oblečenie okolo rany, prilepené neodtrhávajte. Pľuzgiere neprepichujte."
   },
   {
    "cs": "Po zchlazení ránu volně zakryjte nelepivým krytím nebo čistou látkou, neobtáčejte ji těsně.",
    "sk": "Po schladení ranu voľne zakryte nelepivým krytím alebo čistou látkou, neobtáčajte ju tesne."
   },
   {
    "cs": "Nepoužívejte led, masti ani máslo. Člověka udržujte v teple a sledujte jeho stav.",
    "sk": "Nepoužívajte ľad, masti ani maslo. Človeka udržujte v teple a sledujte jeho stav."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Čím popáleninu ošetříte jako první?",
    "sk": "Čím popáleninu ošetríte ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Tekoucí chladnou vodou 20 minut",
     "sk": "Tečúcou chladnou vodou 20 minút"
    },
    {
     "cs": "Máslem",
     "sk": "Maslom"
    },
    {
     "cs": "Ledem přímo na ránu",
     "sk": "Ľadom priamo na ranu"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "pad",
  "nazev": {
   "cs": "Pád seniora doma",
   "sk": "Pád seniora doma"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112), když člověk nemůže vstát, je zraněný, bolí ho hlava, záda, krk nebo kyčel, zvrací nebo má poruchu vědomí.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112), keď človek nemôže vstať, je zranený, bolí ho hlava, chrbát, krk alebo bedrový kĺb, vracia alebo má poruchu vedomia."
  },
  "kroky": [
   {
    "cs": "Nespěchejte. Zeptejte se, kde to bolí a jestli se uhodil do hlavy, a zkontrolujte vědomí a dýchání.",
    "sk": "Neponáhľajte sa. Opýtajte sa, kde to bolí a či sa udrel do hlavy, a skontrolujte vedomie a dýchanie."
   },
   {
    "cs": "Po vážném pádu ho sami automaticky nezvedejte. Když nemůže vstát, je zraněný nebo má červené vlajky, volejte 155 (alternativně 112).",
    "sk": "Po vážnom páde ho sami automaticky nedvíhajte. Keď nemôže vstať, je zranený alebo má červené vlajky, volajte 155 (alternatívne 112)."
   },
   {
    "cs": "Udržujte ho v teple a pohodlí, zůstaňte u něj a sledujte, zda se stav nemění.",
    "sk": "Udržujte ho v teple a pohodlí, zostaňte pri ňom a sledujte, či sa stav nemení."
   },
   {
    "cs": "Když si nejste jistí, volejte 155 a řiďte se pokyny operátora.",
    "sk": "Keď si nie ste istí, volajte 155 a riaďte sa pokynmi operátora."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Senior upadl a bolí ho kyčel. Co je správné?",
    "sk": "Senior spadol a bolí ho bedrový kĺb. Čo je správne?"
   },
   "odpovedi": [
    {
     "cs": "Rychle ho postavíte",
     "sk": "Rýchlo ho postavíte"
    },
    {
     "cs": "Nezvedáte ho násilím a voláte 155",
     "sk": "Nedvíhate ho násilím a voláte 155"
    },
    {
     "cs": "Necháte ho ležet a odejdete",
     "sk": "Necháte ho ležať a odídete"
    }
   ],
   "spravna": 1
  }
 },
 {
  "id": "alergie",
  "nazev": {
   "cs": "Těžká alergická reakce",
   "sk": "Ťažká alergická reakcia"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při otoku rtů či jazyka, dušnosti, slabosti nebo kolapsu.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri opuchu pier či jazyka, dýchavičnosti, slabosti alebo kolapse."
  },
  "kroky": [
   {
    "cs": "Volejte 155 (alternativně 112) a řekněte, že jde o těžkou alergickou reakci. Spouštěč odstraňte, pokud to jde bezpečně.",
    "sk": "Volajte 155 (alternatívne 112) a povedzte, že ide o ťažkú alergickú reakciu. Spúšťač odstráňte, ak to ide bezpečne."
   },
   {
    "cs": "Když má člověk adrenalinový autoinjektor, bez odkladu ho použijte nebo mu pomozte ho použít do vnější strany stehna podle návodu na peru.",
    "sk": "Keď má človek adrenalínový autoinjektor, bez meškania ho použite alebo mu pomôžte ho použiť do vonkajšej strany stehna podľa návodu na pere."
   },
   {
    "cs": "Nenechte ho vstávat ani chodit; nechte ho vsedě nebo vleže podle dýchání. Antihistaminikum adrenalin nenahrazuje.",
    "sk": "Nenechajte ho vstávať ani chodiť; nechajte ho v sede alebo v ľahu podľa dýchania. Antihistaminikum adrenalín nenahrádza."
   },
   {
    "cs": "Sledujte dýchání. Když příznaky po 5 minutách přetrvávají a má druhé pero, použijte ho podle pokynů operátora. Když přestane normálně dýchat, začněte KPR.",
    "sk": "Sledujte dýchanie. Keď príznaky po 5 minútach pretrvávajú a má druhé pero, použite ho podľa pokynov operátora. Keď prestane normálne dýchať, začnite KPR."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Po jídle člověku otékají rty a špatně se mu dýchá. Co uděláte?",
    "sk": "Po jedle človeku opúchajú pery a zle sa mu dýcha. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Volejte 155 a hned použijte jeho adrenalinové pero, pokud ho má",
     "sk": "Volajte 155 a hneď použite jeho adrenalínové pero, ak ho má"
    },
    {
     "cs": "Počkáte hodinu",
     "sk": "Počkáte hodinu"
    },
    {
     "cs": "Dáte mu jen antihistaminikum a počkáte",
     "sk": "Dáte mu len antihistaminikum a počkáte"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "prehra-ti",
  "nazev": {
   "cs": "Přehřátí a úpal",
   "sk": "Prehriatie a úpal"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112) hned při zmatenosti, zvracení, křečích nebo poruše vědomí po horku. Nečekejte na naměření 40 °C.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112) hneď pri zmätenosti, vracaní, kŕčoch alebo poruche vedomia po horúčave. Nečakajte na nameranie 40 °C."
  },
  "kroky": [
   {
    "cs": "Když je člověk po horku zmatený, zvrací nebo má poruchu vědomí, hned volejte 155 (alternativně 112) a současně začněte chladit.",
    "sk": "Keď je človek po horúčave zmätený, vracia alebo má poruchu vedomia, hneď volajte 155 (alternatívne 112) a súčasne začnite chladiť."
   },
   {
    "cs": "Přesuňte ho do stínu a sundejte přebytečné oblečení.",
    "sk": "Presuňte ho do tieňa a zložte prebytočné oblečenie."
   },
   {
    "cs": "Chlaďte aktivně dostupnou technikou: studená sprcha nebo voda, mokré látky a větrání, ledové obklady podle pokynů operátora.",
    "sk": "Chlaďte aktívne dostupnou technikou: studená sprcha alebo voda, mokré látky a vetranie, ľadové obklady podľa pokynov operátora."
   },
   {
    "cs": "Tekutiny dávejte jen při vědomí a bezpečném polykání, po malých doušcích. Zmatenému ani zvracejícímu pít nedávejte a sledujte vědomí a dýchání.",
    "sk": "Tekutiny dávajte len pri vedomí a bezpečnom prehĺtaní, po malých dúškoch. Zmätenému ani vracajúcemu piť nedávajte a sledujte vedomie a dýchanie."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Člověk je po horku zmatený a zvrací. Co uděláte?",
    "sk": "Človek je po horúčave zmätený a vracia. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Volejte 155 a současně ho chlaďte ve stínu",
     "sk": "Volajte 155 a súčasne ho chlaďte v tieni"
    },
    {
     "cs": "Necháte ho na slunci",
     "sk": "Necháte ho na slnku"
    },
    {
     "cs": "Dáte mu horký čaj",
     "sk": "Dáte mu horúci čaj"
    }
   ],
   "spravna": 0
  }
 },
 {
  "id": "nizky-cukr",
  "nazev": {
   "cs": "Nízký cukr u diabetika",
   "sk": "Nízky cukor u diabetika"
  },
  "kdyVolat": {
   "cs": "Postup pro dospělého. Volejte 155 (alternativně 112), pokud člověk nemůže bezpečně polykat, je v bezvědomí nebo se po cukru nezlepší.",
   "sk": "Postup pre dospelého. Volajte 155 (alternatívne 112), ak človek nemôže bezpečne prehĺtať, je v bezvedomí alebo sa po cukre nezlepší."
  },
  "kroky": [
   {
    "cs": "Když je člověk při vědomí a může bezpečně polykat, dejte mu 15–20 g hroznového cukru nebo 50–100 ml sladkého nápoje.",
    "sk": "Keď je človek pri vedomí a môže bezpečne prehĺtať, dajte mu 15–20 g hroznového cukru alebo 50–100 ml sladkého nápoja."
   },
   {
    "cs": "Počkejte 15 minut. Když příznaky trvají, cukr zopakujte.",
    "sk": "Počkajte 15 minút. Keď príznaky trvajú, cukor zopakujte."
   },
   {
    "cs": "Když se nezlepší, nemůže bezpečně polykat nebo je v bezvědomí, volejte 155 (alternativně 112). V bezvědomí nic do úst. Glukagon jen předepsaný a jen pokud jste vycvičení.",
    "sk": "Keď sa nezlepší, nemôže bezpečne prehĺtať alebo je v bezvedomí, volajte 155 (alternatívne 112). V bezvedomí nič do úst. Glukagón len predpísaný a len ak ste vycvičení."
   },
   {
    "cs": "Po zlepšení mu nabídněte lehkou svačinu a dál ho sledujte.",
    "sk": "Po zlepšení mu ponúknite ľahkú desiatu a ďalej ho sledujte."
   }
  ],
  "nacvik": {
   "otazka": {
    "cs": "Diabetik je zpocený, třese se a je při vědomí. Co pomůže?",
    "sk": "Diabetik je spotený, trasie sa a je pri vedomí. Čo pomôže?"
   },
   "odpovedi": [
    {
     "cs": "15–20 g hroznového cukru nebo sladký nápoj",
     "sk": "15–20 g hroznového cukru alebo sladký nápoj"
    },
    {
     "cs": "Inzulín navíc",
     "sk": "Inzulín navyše"
    },
    {
     "cs": "Nic, počkat",
     "sk": "Nič, počkať"
    }
   ],
   "spravna": 0
  }
 }
];
export function najdiSituaci(id){ return SITUACE.find(s=>s.id===id) ?? null; }
