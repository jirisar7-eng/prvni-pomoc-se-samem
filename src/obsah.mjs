// První pomoc se Samem pro dospělé a seniory — web 0.9.0, vlastní obsah CZ+SK.
// Obsah sestavený podle odborných zdrojů (ZDROJE níže); revize Sofie + GPT + Gemini 20. 12. 2026.
// Interně dál NOT_VERIFIED: AI revize podle zdrojů není schválení kvalifikovaným recenzentem,
// odborná a právní revize před veřejným vydáním dál nutná. Na webu se uvádějí zdroje (rozhodnutí Jiřího).
// Web nenahrazuje tísňové volání ani odbornou péči. Při ohrožení zdraví volejte 155 (alternativně 112).
// Nikdy netvrdíme, že je pomoc na cestě — to ví jen operátor tísňové linky.
export const PROJEKT = { id:"prvni-pomoc-se-samem", verze:"0.9.0",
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
    "cs": "Soused leží na chodbě a na volání neodpovídá. Co uděláte jako první?",
    "sk": "Sused leží na chodbe a na volanie neodpovedá. Čo urobíte ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Nejdřív se podívám, jestli je kolem bezpečno. Pak na něj nahlas zavolám a jemně s ním zatřesu za ramena.",
     "sk": "Najprv sa pozriem, či je okolo bezpečne. Potom na neho nahlas zavolám a jemne ním zatrasim za ramená."
    },
    {
     "cs": "Hned mu naliju vodu do úst.",
     "sk": "Hneď mu nalejem vodu do úst."
    },
    {
     "cs": "Nechám ho ležet a odejdu pryč.",
     "sk": "Nechám ho ležať a odídem preč."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Nejdřív bezpečí a oslovení. Tak poznáte, jestli opravdu nereaguje.",
    "sk": "Najprv bezpečie a oslovenie. Tak spoznáte, či naozaj nereaguje."
   }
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
    "cs": "Teta sedí v křesle, oči zavřené a na volání nic. Co jako první?",
    "sk": "Teta sedí v kresle, oči zatvorené a na volanie nič. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Podívám se, jestli je kolem bezpečno, nahlas na něj zavolám a jemně zatřesu rameny.",
     "sk": "Pozriem sa, či je okolo bezpečne, nahlas na neho zavolám a jemne zatrasim ramenami."
    },
    {
     "cs": "Hned ho posadím na židli.",
     "sk": "Hneď ho posadím na stoličku."
    },
    {
     "cs": "Poliju ho studenou vodou.",
     "sk": "Polejem ho studenou vodou."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Nejdřív bezpečí a oslovení, ať víte, jestli reaguje.",
    "sk": "Najprv bezpečie a oslovenie, nech viete, či reaguje."
   }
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
    "cs": "Souseda tlačí na hrudi a potí se. Říká, že to přejde. Co uděláte?",
    "sk": "Suseda tlačí na hrudi a potí sa. Hovorí, že to prejde. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Hned volám 155. Čekat, jestli to přejde, nebudu.",
     "sk": "Hneď volám 155. Čakať, či to prejde, nebudem."
    },
    {
     "cs": "Počkám do večera, třeba to přejde.",
     "sk": "Počkám do večera, možno to prejde."
    },
    {
     "cs": "Dám si prášek na pálení žáhy a půjdu spát.",
     "sk": "Dám si liek na pálenie záhy a pôjdem spať."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Bolest nebo tlak na hrudi, dušnost a pocení znamenají volat 155 hned.",
    "sk": "Bolesť alebo tlak na hrudi, dýchavičnosť a potenie znamenajú volať 155 hneď."
   }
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
    "cs": "Babičce poklesl koutek úst. Co rychle zkusíte?",
    "sk": "Babke poklesol kútik úst. Čo rýchlo skúsite?"
   },
   "odpovedi": [
    {
     "cs": "Zkusím úsměv, zvednutí obou rukou a jednoduchou větu. Když něco nejde, volám 155.",
     "sk": "Skúsim úsmev, zdvihnutie oboch rúk a jednoduchú vetu. Keď niečo nejde, volám 155."
    },
    {
     "cs": "Počkám do rána, jestli to zmizí.",
     "sk": "Počkám do rána, či to zmizne."
    },
    {
     "cs": "Dám mu najíst a uvidím.",
     "sk": "Dám mu najesť a uvidím."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Křivý úsměv, slabá ruka a špatná řeč jsou varování. Pak se hned volá 155.",
    "sk": "Krivý úsmev, slabá ruka a zlá reč sú varovanie. Potom sa hneď volá 155."
   }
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
    "cs": "Soused se řízl do ruky a krev teče proudem. Co jako první?",
    "sk": "Sused sa porezal do ruky a krv tečie prúdom. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Pevně tlačím čistou látkou přímo na ránu a hned volám 155.",
     "sk": "Pevne tlačím čistou látkou priamo na ranu a hneď volám 155."
    },
    {
     "cs": "Ránu nechám volně krvácet a jdu pro náplast.",
     "sk": "Ranu nechám voľne krvácať a idem po náplasť."
    },
    {
     "cs": "Nejdřív ránu dlouho oplachuju vodou.",
     "sk": "Najprv ranu dlho oplachujem vodou."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Přímý tlak na ránu a volání 155 je první krok.",
    "sk": "Priamy tlak na ranu a volanie 155 je prvý krok."
   }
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
    "cs": "U oběda se soused zakuckal, ale kašle silně. Co uděláte?",
    "sk": "Pri obede sa sused zakuckal, ale kašle silno. Čo urobíte?"
   },
   "odpovedi": [
    {
     "cs": "Povzbudím ho, ať kašle dál, a budu ho hlídat.",
     "sk": "Povzbudím ho, nech kašle ďalej, a budem ho strážiť."
    },
    {
     "cs": "Hned mu dám napít vody.",
     "sk": "Hneď mu dám napiť vody."
    },
    {
     "cs": "Sáhnu mu prsty do úst.",
     "sk": "Siahnem mu prstami do úst."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Když kašle silně a účinně, kašel pomáhá. Povzbuďte ho a sledujte.",
    "sk": "Keď kašle silno a účinne, kašeľ pomáha. Povzbuďte ho a sledujte."
   }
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
    "cs": "Polili jste si ruku horkou vodou. Co jako první?",
    "sk": "Poliali ste si ruku horúcou vodou. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Chladím tekoucí chladnou nebo vlažnou vodou celých 20 minut.",
     "sk": "Chladím tečúcou chladnou alebo vlažnou vodou celých 20 minút."
    },
    {
     "cs": "Chladím jen chvilku a pak namažu máslem.",
     "sk": "Chladím len chvíľku a potom namažem maslom."
    },
    {
     "cs": "Přiložím led přímo na ránu.",
     "sk": "Priložím ľad priamo na ranu."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Popálenina se chladí tekoucí chladnou či vlažnou vodou 20 minut.",
    "sk": "Popálenina sa chladí tečúcou chladnou či vlažnou vodou 20 minút."
   }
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
    "cs": "Babička upadla v kuchyni a sedí na zemi. Co jako první?",
    "sk": "Babka upadla v kuchyni a sedí na zemi. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Nespěchám. Zeptám se, kde to bolí a jestli se uhodil do hlavy, a zkontroluju vědomí a dýchání.",
     "sk": "Neponáhľam sa. Opýtam sa, kde to bolí a či sa udrel do hlavy, a skontrolujem vedomie a dýchanie."
    },
    {
     "cs": "Hned ho rychle postavím.",
     "sk": "Hneď ho rýchlo postavím."
    },
    {
     "cs": "Nechám ho ležet a odejdu.",
     "sk": "Nechám ho ležať a odídem."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Po pádu se nejdřív ptá na bolest a úder do hlavy a kontroluje vědomí a dýchání.",
    "sk": "Po páde sa najprv pýta na bolesť a úder do hlavy a kontroluje vedomie a dýchanie."
   }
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
    "cs": "Po ořechách sousedce otékají rty a špatně dýchá. Co jako první?",
    "sk": "Po orechoch susedke opúchajú pery a zle dýcha. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Volám 155 a řeknu, že jde o těžkou alergickou reakci.",
     "sk": "Volám 155 a poviem, že ide o ťažkú alergickú reakciu."
    },
    {
     "cs": "Počkám hodinu, jestli otok zmizí.",
     "sk": "Počkám hodinu, či opuch zmizne."
    },
    {
     "cs": "Zavolám jen rodině.",
     "sk": "Zavolám len rodine."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Otok rtů či jazyka, dušnost, slabost nebo kolaps znamenají volat 155 hned.",
    "sk": "Opuch pier či jazyka, dýchavičnosť, slabosť alebo kolaps znamenajú volať 155 hneď."
   }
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
    "cs": "Na zahradě v horku je děda zmatený a zvrací. Co jako první?",
    "sk": "V záhrade v horúčave je dedko zmätený a zvracia. Čo ako prvé?"
   },
   "odpovedi": [
    {
     "cs": "Hned volám 155 a současně začínám chladit.",
     "sk": "Hneď volám 155 a súčasne začínam chladiť."
    },
    {
     "cs": "Nejdřív hodinu chladím a pak možná volám.",
     "sk": "Najprv hodinu chladím a potom možno volám."
    },
    {
     "cs": "Nechám ho na slunci, ať se vzpamatuje.",
     "sk": "Nechám ho na slnku, nech sa spamätá."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Zmatenost, zvracení nebo porucha vědomí po horku znamenají volat a chladit současně.",
    "sk": "Zmätenosť, zvracanie alebo porucha vedomia po horúčave znamenajú volať a chladiť súčasne."
   }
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
    "cs": "Soused s cukrovkou je zpocený a třese se, ale mluví. Co pomůže?",
    "sk": "Sused s cukrovkou je spotený a trasie sa, ale hovorí. Čo pomôže?"
   },
   "odpovedi": [
    {
     "cs": "Dám mu hroznový cukr nebo sladký nápoj, asi 15 až 20 gramů cukru.",
     "sk": "Dám mu hroznový cukor alebo sladký nápoj, asi 15 až 20 gramov cukru."
    },
    {
     "cs": "Dám mu inzulín navíc.",
     "sk": "Dám mu inzulín navyše."
    },
    {
     "cs": "Nic nedám a počkám.",
     "sk": "Nič nedám a počkám."
    }
   ],
   "spravna": 0,
   "vysvetleni": {
    "cs": "Při vědomí a bezpečném polykání pomáhá 15–20 g hroznového cukru nebo 50–100 ml sladkého nápoje.",
    "sk": "Pri vedomí a bezpečnom prehĺtaní pomáha 15–20 g hroznového cukru alebo 50–100 ml sladkého nápoja."
   }
  }
 }
];
export function najdiSituaci(id){ return SITUACE.find(s=>s.id===id) ?? null; }
