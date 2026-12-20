// První pomoc se Samem pro dospělé a seniory — web 0.11.0, vlastní obsah CZ+SK.
// Obsah sestavený podle odborných zdrojů (ZDROJE níže); revize Sofie + GPT + Gemini 20. 12. 2026.
// Interně dál NOT_VERIFIED: AI revize podle zdrojů není schválení kvalifikovaným recenzentem,
// odborná a právní revize před veřejným vydáním dál nutná. Na webu se uvádějí zdroje (rozhodnutí Jiřího).
// Web nenahrazuje tísňové volání ani odbornou péči. Při ohrožení zdraví volejte 155 (alternativně 112).
// Nikdy netvrdíme, že je pomoc na cestě — to ví jen operátor tísňové linky.
export const PROJEKT = { id:"prvni-pomoc-se-samem", verze:"0.11.0",
  nazev:{cs:"První pomoc se Samem",sk:"Prvá pomoc so Samom"},
  proKoho:{cs:"Miminka, děti, dospělí, senioři a pečující. Každá kategorie má vlastní postup podle věku.",sk:"Bábätká, deti, dospelí, seniori a opatrovatelia. Každá kategória má vlastný postup podľa veku."},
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
 } ,
 {
  "nazev": "ERC Guidelines 2025 — Paediatric Life Support",
  "url": "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf"
 },
 {
  "nazev": "NHS — How to resuscitate a child",
  "url": "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-resuscitate-a-child/"
 },
 {
  "nazev": "NHS — How to stop a child from choking",
  "url": "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/"
 },
 {
  "nazev": "NHS — What to do if your child has an accident",
  "url": "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/what-to-do-if-your-child-has-an-accident/"
 },
 {
  "nazev": "NHS 111 Wales — Fever in children",
  "url": "https://111.wales.nhs.uk/feverinchildren/"
 },
 {
  "nazev": "NHS — Safe sleep advice for babies",
  "url": "https://www.nhs.uk/best-start-in-life/baby/baby-basics/newborn-and-baby-sleeping-advice-for-parents/safe-sleep-advice-for-babies/"
 },
 {
  "nazev": "NHS Highland — Managing anaphylaxis in children",
  "url": "https://www.nhshighland.scot.nhs.uk/your-services/all-services-a-z/paediatrics/managing-anaphylaxis-in-children/"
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
 },
{
 "id": "kpr-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Miminko nereaguje a nedýchá — KPR miminka",
  "sk": "Bábätko nereaguje a nedýcha — KPR bábätka"
 },
 "kdyVolat": {
  "cs": "Miminko do 1 roku. Volejte 155 (alternativně 112) hned, když miminko nereaguje. Lapavé dechy nejsou normální dýchání.",
  "sk": "Bábätko do 1 roka. Volajte 155 (alternatívne 112) hneď, keď bábätko nereaguje. Lapavé dychy nie sú normálne dýchanie."
 },
 "kroky": [
  {
   "cs": "Zkontrolujte bezpečí, nahlas miminko oslovte a jemně ho poplácejte. Hned volejte 155 (alternativně 112) na hlasitý odposlech, nebo o volání někoho požádejte. Položte miminko na záda na pevnou rovnou plochu, hlavu nechte v neutrální poloze, zvedněte bradičku a nejvýš 10 sekund sledujte dýchání.",
   "sk": "Skontrolujte bezpečie, nahlas bábätko oslovte a jemne ho potľapkajte. Hneď volajte 155 (alternatívne 112) na hlasitý odposluch, alebo o volanie niekoho požiadajte. Položte bábätko na chrbát na pevnú rovnú plochu, hlavu nechajte v neutrálnej polohe, zdvihnite bradičku a najviac 10 sekúnd sledujte dýchanie."
  },
  {
   "cs": "Když nedýchá normálně, dejte 5 úvodních vdechů: ústa přiložte přes ústa i nos miminka a foukněte asi 1 sekundu, jen aby se hrudník zvedl. Po každém vdechu sledujte, jak hrudník klesá.",
   "sk": "Keď nedýcha normálne, dajte 5 úvodných vdychov: ústa priložte cez ústa aj nos bábätka a fúknite asi 1 sekundu, len aby sa hrudník zdvihol. Po každom vdychnutí sledujte, ako hrudník klesá."
  },
  {
   "cs": "Když nejsou známky života, stlačujte dolní polovinu hrudní kosti dvěma palci kolem hrudníku asi 4 cm hluboko, 100–120× za minutu. Střídejte 30 stlačení a 2 vdechy; vycvičený v dětské resuscitaci 15 stlačení a 2 vdechy. Jakákoli resuscitace je lepší než žádná.",
   "sk": "Keď nie sú známky života, stláčajte dolnú polovicu hrudnej kosti dvoma palcami okolo hrudníka asi 4 cm hlboko, 100–120× za minútu. Striedajte 30 stlačení a 2 vdychy; vycvičený v detskej resuscitácii 15 stlačení a 2 vdychy. Akákoľvek resuscitácia je lepšia než žiadna."
  },
  {
   "cs": "AED použijte co nejdřív, jakmile je k dispozici, a řiďte se jeho pokyny; dětské elektrody jsou vhodné, ale čekáním na ně resuscitaci neodkládejte. Pokračujte do předání záchranářům nebo dokud miminko nezačne normálně dýchat; pak ho otočte na bok a dýchání dál hlídejte.",
   "sk": "AED použite čo najskôr, ako je k dispozícii, a riaďte sa jeho pokynmi; detské elektródy sú vhodné, ale čakaním na ne resuscitáciu neodkladajte. Pokračujte do odovzdania záchranárom alebo kým bábätko nezačne normálne dýchať; potom ho otočte na bok a dýchanie ďalej strážte."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Miminko nereaguje a jen občas lapavě zalapá po dechu. Co uděláte?",
   "sk": "Bábätko nereaguje a len občas lapavo zalapá po dychu. Čo urobíte?"
  },
  "odpovedi": [
   {
    "cs": "Hned volám 155 na hlasitý odposlech a začínám podle kroků pro miminko.",
    "sk": "Hneď volám 155 na hlasitý odposluch a začínam podľa krokov pre bábätko."
   },
   {
    "cs": "Počkám, lapavé dechy stačí.",
    "sk": "Počkám, lapavé dychy stačia."
   },
   {
    "cs": "Dám mu napít.",
    "sk": "Dám mu napiť."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Lapavé dechy nejsou normální dýchání. Volá se 155 hned a postupuje se jako u miminka.",
   "sk": "Lapavé dychy nie sú normálne dýchanie. Volá sa 155 hneď a postupuje sa ako pri bábätku."
  }
 },
 "zdroje": [
  "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf",
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-resuscitate-a-child/"
 ]
},
{
 "id": "duseni-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Miminko se dusí",
  "sk": "Bábätko sa dusí"
 },
 "kdyVolat": {
  "cs": "Miminko do 1 roku. Volejte 155 (alternativně 112), když miminko nemůže účinně kašlat, plakat ani dýchat, nebo když se předmět po úderu a stlačeních neuvolní.",
  "sk": "Bábätko do 1 roka. Volajte 155 (alternatívne 112), keď bábätko nemôže účinne kašľať, plakať ani dýchať, alebo keď sa predmet po úderoch a stlačeniach neuvoľní."
 },
 "kroky": [
  {
   "cs": "Když miminko kašle silně a účinně, povzbuzujte kašel a hlídejte ho. Když kašel není účinný, volejte o pomoc a 155 (alternativně 112) na hlasitý odposlech.",
   "sk": "Keď bábätko kašle silno a účinne, povzbudzujte kašeľ a strážte ho. Keď kašeľ nie je účinný, volajte o pomoc a 155 (alternatívne 112) na hlasitý odposluch."
  },
  {
   "cs": "Položte miminko obličejem dolů na předloktí nebo stehno, hlavu níž než hrudník a krk podepřete. Dejte až 5 úderů patou dlaně mezi lopatky a po každém zkontrolujte ústa.",
   "sk": "Položte bábätko tvárou dolu na predlaktie alebo stehno, hlavu nižšie než hrudník a krk podoprite. Dajte až 5 úderov pätou dlane medzi lopatky a po každom skontrolujte ústa."
  },
  {
   "cs": "Když to nepomůže, otočte miminko obličejem nahoru a dejte až 5 stlačení hrudníku dvěma palci na dolní polovinu hrudní kosti, ostřeji a pomaleji než při KPR. Nikdy nedělejte stlačení nadbřišku, prsty do úst naslepo nesahejte a miminko netřeste ani nedržte za nohy hlavou dolů.",
   "sk": "Keď to nepomôže, otočte bábätko tvárou nahor a dajte až 5 stlačení hrudníka dvoma palcami na dolnú polovicu hrudnej kosti, ostrejšie a pomalšie než pri KPR. Nikdy nerobte stlačenia nadbruška, prsty do úst naslepo nesiahajte a bábätko netraste ani nedržte za nohy hlavou dolu."
  },
  {
   "cs": "Střídejte 5 úderů do zad a 5 stlačení hrudníku. Když miminko ztratí vědomí, položte ho na pevnou plochu, volejte 155 a začněte KPR miminka 5 úvodními vdechy. I když předmět vyjde, zajistěte lékařskou kontrolu.",
   "sk": "Striedajte 5 úderov do chrbta a 5 stlačení hrudníka. Keď bábätko stratí vedomie, položte ho na pevnú plochu, volajte 155 a začnite KPR bábätka 5 úvodnými vdychmi. Aj keď predmet vyjde, zabezpečte lekársku kontrolu."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Miminko nemůže plakat ani účinně kašlat. Co jako první?",
   "sk": "Bábätko nemôže plakať ani účinne kašľať. Čo ako prvé?"
  },
  "odpovedi": [
   {
    "cs": "Volám o pomoc a 155 a položím ho obličejem dolů na předloktí.",
    "sk": "Volám o pomoc a 155 a položím ho tvárou dolu na predlaktie."
   },
   {
    "cs": "Stlačím mu břicho jako dospělému.",
    "sk": "Stlačím mu brucho ako dospelému."
   },
   {
    "cs": "Sáhnu mu prsty naslepo do úst.",
    "sk": "Siahnem mu prstami naslepo do úst."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "U miminka se dělají údery do zad a stlačení hrudníku, nikdy stlačení břicha.",
   "sk": "Pri bábätku sa robia údery do chrbta a stlačenia hrudníka, nikdy stlačenia brucha."
  }
 },
 "zdroje": [
  "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf",
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/"
 ]
},
{
 "id": "horecka-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Horečka miminka",
  "sk": "Horúčka bábätka"
 },
 "kdyVolat": {
  "cs": "Miminko do 3 měsíců s teplotou 38 °C a víc, nebo i jen s podezřením na horečku, potřebuje hned lékařské posouzení. Miminko 3–6 měsíců s 39 °C a víc také. Při potížích s dýcháním, modré či šedé kůži, křečích nebo neobvyklé ospalosti volejte 155 (alternativně 112).",
  "sk": "Bábätko do 3 mesiacov s teplotou 38 °C a viac, alebo aj len s podozrením na horúčku, potrebuje hneď lekárske posúdenie. Bábätko 3–6 mesiacov s 39 °C a viac tiež. Pri ťažkostiach s dýchaním, modrej či sivej koži, kŕčoch alebo nezvyčajnej ospalosti volajte 155 (alternatívne 112)."
 },
 "kroky": [
  {
   "cs": "Teplotu změřte digitálním teploměrem v podpaží podle návodu. U miminka do 3 měsíců při 38 °C a víc nečekejte doma, hned vyhledejte lékaře; při varovných příznacích volejte 155 (alternativně 112).",
   "sk": "Teplotu zmerajte digitálnym teplomerom v podpazuší podľa návodu. Pri bábätku do 3 mesiacov pri 38 °C a viac nečakajte doma, hneď vyhľadajte lekára; pri varovných príznakoch volajte 155 (alternatívne 112)."
  },
  {
   "cs": "Nabízejte kojení nebo tekutiny jako obvykle, sledujte mokré pleny a známky odvodnění: míň močení, suchá ústa, zapadlé oči, neobvyklá ospalost. Miminko nepřehřívejte ani příliš nebalte.",
   "sk": "Ponúkajte dojčenie alebo tekutiny ako zvyčajne, sledujte mokré plienky a známky odvodnenia: menej močenia, suché ústa, zapadnuté oči, nezvyčajná ospalosť. Bábätko neprehrievajte ani príliš nebaľte."
  },
  {
   "cs": "Lék na horečku dávejte jen podle věku, hmotnosti a příbalové informace. Paracetamol nedávejte pod 2 měsíce, ibuprofen pod 3 měsíce nebo pod 5 kg a aspirin dětem pod 16 let jen na předpis lékaře. Snížení teploty nenahrazuje lékařské posouzení malého miminka.",
   "sk": "Liek na horúčku dávajte len podľa veku, hmotnosti a príbalovej informácie. Paracetamol nedávajte pod 2 mesiace, ibuprofen pod 3 mesiace alebo pod 5 kg a aspirín deťom pod 16 rokov len na predpis lekára. Zníženie teploty nenahrádza lekárske posúdenie malého bábätka."
  },
  {
   "cs": "Volejte 155 hned při potížích s dýcháním, modré, šedé nebo velmi bledé kůži, vyrážce nemizející pod tlakem skleničky, ztuhlém krku, citlivosti na světlo, křečích, ochablosti nebo když miminko nejde probudit.",
   "sk": "Volajte 155 hneď pri ťažkostiach s dýchaním, modrej, sivej alebo veľmi bledej koži, vyrážke nemiznúcej pod tlakom pohára, stuhnutom krku, citlivosti na svetlo, kŕčoch, ochabnutosti alebo keď bábätko nejde prebudiť."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Dvouměsíční miminko má 38,2 °C. Co uděláte?",
   "sk": "Dvojmesačné bábätko má 38,2 °C. Čo urobíte?"
  },
  "odpovedi": [
   {
    "cs": "Hned vyhledám lékaře, doma nečekám.",
    "sk": "Hneď vyhľadám lekára, doma nečakám."
   },
   {
    "cs": "Počkám do zítra, horečka je běžná.",
    "sk": "Počkám do zajtra, horúčka je bežná."
   },
   {
    "cs": "Dám aspirin.",
    "sk": "Dám aspirín."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Do 3 měsíců je 38 °C a víc důvod k okamžitému lékařskému posouzení.",
   "sk": "Do 3 mesiacov je 38 °C a viac dôvod na okamžité lekárske posúdenie."
  }
 },
 "zdroje": [
  "https://111.wales.nhs.uk/feverinchildren/"
 ]
},
{
 "id": "pad-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Pád miminka a úder do hlavy",
  "sk": "Pád bábätka a úder do hlavy"
 },
 "kdyVolat": {
  "cs": "Volejte 155 (alternativně 112) hned, když miminko nereaguje, nedýchá normálně, má křeče, opakovaně zvrací, je neobvykle ospalé nebo ho nejde probudit. Miminko do 1 roku po pádu z výšky větší než jeho vlastní délka, při zvracení nebo velké bouli potřebuje urgentní lékařské posouzení.",
  "sk": "Volajte 155 (alternatívne 112) hneď, keď bábätko nereaguje, nedýcha normálne, má kŕče, opakovane zvracia, je nezvyčajne ospalé alebo ho nejde prebudiť. Bábätko do 1 roka po páde z výšky väčšej než jeho vlastná dĺžka, pri zvracaní alebo veľkej hrči potrebuje urgentné lekárske posúdenie."
 },
 "kroky": [
  {
   "cs": "Miminko netřeste. Zkontrolujte reakci, dýchání a krvácení. Když nereaguje nebo nedýchá normálně, volejte 155 (alternativně 112) a začněte KPR miminka. Při podezření na vážný úraz miminkem zbytečně nehýbejte a řiďte se operátorem.",
   "sk": "Bábätko netraste. Skontrolujte reakciu, dýchanie a krvácanie. Keď nereaguje alebo nedýcha normálne, volajte 155 (alternatívne 112) a začnite KPR bábätka. Pri podozrení na vážny úraz bábätkom zbytočne nehýbte a riaďte sa operátorom."
  },
  {
   "cs": "Když je miminko při vědomí a dýchá, uklidněte ho, udržujte v teple a na bouli můžete přiložit chladný obklad přes látku. Silné krvácení tlačte čistou látkou a volejte 155.",
   "sk": "Keď je bábätko pri vedomí a dýcha, upokojte ho, udržujte v teple a na hrču môžete priložiť chladný obklad cez látku. Silné krvácanie tlačte čistou látkou a volajte 155."
  },
  {
   "cs": "Urgentně vyhledejte lékaře po pádu z výšky větší než délka miminka, při zvracení, velké bouli, modřině nebo ráně nad 5 cm, neustálém pláči, odmítání krmení nebo neobvyklém chování.",
   "sk": "Urgentne vyhľadajte lekára po páde z výšky väčšej než dĺžka bábätka, pri zvracaní, veľkej hrči, modrine alebo rane nad 5 cm, neustálom plači, odmietaní kŕmenia alebo nezvyčajnom správaní."
  },
  {
   "cs": "Dalších 24–48 hodin miminko hlídejte. Volejte 155 při opakovaném zvracení, křečích, ospalosti a obtížném probouzení, slabosti, poruše rovnováhy nebo krvi či čiré tekutině z nosu nebo ucha.",
   "sk": "Ďalších 24–48 hodín bábätko strážte. Volajte 155 pri opakovanom zvracaní, kŕčoch, ospalosti a ťažkom prebúdzaní, slabosti, poruche rovnováhy alebo krvi či čírej tekutine z nosa alebo ucha."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Miminko spadlo z přebalovacího pultu a zvrací. Co uděláte?",
   "sk": "Bábätko spadlo z prebaľovacieho pultu a zvracia. Čo urobíte?"
  },
  "odpovedi": [
   {
    "cs": "Urgentně vyhledám lékaře, při varovných příznacích volám 155.",
    "sk": "Urgentne vyhľadám lekára, pri varovných príznakoch volám 155."
   },
   {
    "cs": "Počkám týden, jestli to přejde.",
    "sk": "Počkám týždeň, či to prejde."
   },
   {
    "cs": "Miminkem zatřesu, aby se probralo.",
    "sk": "Bábätkom zatrasim, aby sa prebralo."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Pád z výšky a zvracení u miminka do roka patří k urgentnímu posouzení.",
   "sk": "Pád z výšky a zvracanie pri bábätku do roka patrí k urgentnému posúdeniu."
  }
 },
 "zdroje": [
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/what-to-do-if-your-child-has-an-accident/"
 ]
},
{
 "id": "popalenina-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Popálenina miminka",
  "sk": "Popálenina bábätka"
 },
 "kdyVolat": {
  "cs": "Volejte 155 (alternativně 112) při velké nebo hluboké popálenině, popálenině obličeje, rukou, nohou, genitálií, zadečku či kloubů, chemické nebo elektrické popálenině a při potížích s dýcháním. U miminka při nejistotě vždy vyhledejte urgentní radu.",
  "sk": "Volajte 155 (alternatívne 112) pri veľkej alebo hlbokej popálenine, popálenine tváre, rúk, nôh, genitálií, zadočka či kĺbov, chemickej alebo elektrickej popálenine a pri ťažkostiach s dýchaním. Pri bábätku pri neistote vždy vyhľadajte urgentnú radu."
 },
 "kroky": [
  {
   "cs": "Odveďte miminko od zdroje tepla a popálené místo hned chlaďte tekoucí chladnou nebo vlažnou vodou 20 minut. Zbytek těla udržujte v teple. U chemikálie a elektřiny nejdřív zajistěte bezpečí a řiďte se operátorem.",
   "sk": "Odveďte bábätko od zdroja tepla a popálené miesto hneď chlaďte tečúcou chladnou alebo vlažnou vodou 20 minút. Zvyšok tela udržujte v teple. Pri chemikálii a elektrine najprv zabezpečte bezpečie a riaďte sa operátorom."
  },
  {
   "cs": "Sundejte oblečení a plenu blízko popáleniny, přilepené neodtrhávejte. Puchýře nepropichujte.",
   "sk": "Zložte oblečenie a plienku blízko popáleniny, prilepené neodtrhávajte. Pľuzgiere neprepichujte."
  },
  {
   "cs": "Po zchlazení popáleninu volně zakryjte potravinářskou fólií položenou naplocho, ne obtáčenou kolem těla, nebo čistou nelepivou látkou. Nepoužívejte led, máslo, masti ani náplasti na ránu.",
   "sk": "Po schladení popáleninu voľne zakryte potravinárskou fóliou položenou naplocho, nie obtáčanou okolo tela, alebo čistou nelepivou látkou. Nepoužívajte ľad, maslo, masti ani náplasti na ranu."
  },
  {
   "cs": "Volejte 155 při velké, hluboké nebo bílé či zuhelnatělé popálenině, na citlivých místech, po chemikálii či elektřině, při bledosti, ospalosti nebo potížích s dýcháním. Miminko dál udržujte v teple.",
   "sk": "Volajte 155 pri veľkej, hlbokej alebo bielej či zuhoľnatenej popálenine, na citlivých miestach, po chemikálii či elektrine, pri bledosti, ospalosti alebo ťažkostiach s dýchaním. Bábätko ďalej udržujte v teple."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Miminko si polilo nožičku horkým čajem. Co jako první?",
   "sk": "Bábätko si polialo nožičku horúcim čajom. Čo ako prvé?"
  },
  "odpovedi": [
   {
    "cs": "Chladím tekoucí chladnou vodou 20 minut a zbytek těla držím v teple.",
    "sk": "Chladím tečúcou chladnou vodou 20 minút a zvyšok tela držím v teple."
   },
   {
    "cs": "Namažu máslem.",
    "sk": "Namažem maslom."
   },
   {
    "cs": "Přiložím led.",
    "sk": "Priložím ľad."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Popálenina miminka se chladí 20 minut a miminko se nesmí prochladit.",
   "sk": "Popálenina bábätka sa chladí 20 minút a bábätko nesmie prechladnúť."
  }
 },
 "zdroje": [
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/what-to-do-if-your-child-has-an-accident/"
 ]
},
{
 "id": "alergie-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Těžká alergická reakce miminka",
  "sk": "Ťažká alergická reakcia bábätka"
 },
 "kdyVolat": {
  "cs": "Volejte 155 (alternativně 112) hned při otoku rtů, jazyka či obličeje, potížích s dýcháním, pískání, bledosti, ochablosti nebo kolapsu. Předepsané adrenalinové pero použijte bez odkladu.",
  "sk": "Volajte 155 (alternatívne 112) hneď pri opuchu pier, jazyka či tváre, ťažkostiach s dýchaním, pískaní, bledosti, ochabnutosti alebo kolapse. Predpísané adrenalínové pero použite bez meškania."
 },
 "kroky": [
  {
   "cs": "Když má miminko předepsané adrenalinové pero a jsou známky těžké reakce, hned ho použijte do vnější strany stehna podle návodu na peru. Současně volejte 155 (alternativně 112) a řekněte, že jde o těžkou alergickou reakci. Spouštěč odstraňte, pokud to jde bezpečně.",
   "sk": "Keď má bábätko predpísané adrenalínové pero a sú známky ťažkej reakcie, hneď ho použite do vonkajšej strany stehna podľa návodu na pere. Súčasne volajte 155 (alternatívne 112) a povedzte, že ide o ťažkú alergickú reakciu. Spúšťač odstráňte, ak to ide bezpečne."
  },
  {
   "cs": "Miminko nenechte stát ani chodit. Nechte ho vleže; když se mu špatně dýchá, může být vsedě v náručí. Antihistaminikum adrenalin nenahrazuje.",
   "sk": "Bábätko nenechajte stáť ani chodiť. Nechajte ho v ľahu; keď sa mu zle dýcha, môže byť v sede v náručí. Antihistaminikum adrenalín nenahrádza."
  },
  {
   "cs": "Když se stav po 5 minutách jasně nelepší a máte druhé pero, použijte ho podle pokynů operátora. Zapamatujte si čas podání.",
   "sk": "Keď sa stav po 5 minútach jasne nelepší a máte druhé pero, použite ho podľa pokynov operátora. Zapamätajte si čas podania."
  },
  {
   "cs": "I když se miminku uleví, musí do nemocnice. Když přestane normálně dýchat, začněte KPR miminka.",
   "sk": "Aj keď sa bábätku uľaví, musí do nemocnice. Keď prestane normálne dýchať, začnite KPR bábätka."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Po jídle miminku otékají rty a špatně dýchá, pero má předepsané. Co jako první?",
   "sk": "Po jedle bábätku opúchajú pery a zle dýcha, pero má predpísané. Čo ako prvé?"
  },
  "odpovedi": [
   {
    "cs": "Hned použiju pero do stehna a volám 155.",
    "sk": "Hneď použijem pero do stehna a volám 155."
   },
   {
    "cs": "Počkám hodinu.",
    "sk": "Počkám hodinu."
   },
   {
    "cs": "Dám jen lék na alergii a počkám.",
    "sk": "Dám len liek na alergiu a počkám."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Adrenalin bez odkladu a volání 155. Lék na alergii adrenalin nenahrazuje.",
   "sk": "Adrenalín bez meškania a volanie 155. Liek na alergiu adrenalín nenahrádza."
  }
 },
 "zdroje": [
  "https://www.nhshighland.scot.nhs.uk/your-services/all-services-a-z/paediatrics/managing-anaphylaxis-in-children/"
 ]
},
{
 "id": "bezpecny-spanek-miminka",
 "kategorie": "miminka",
 "nazev": {
  "cs": "Bezpečný spánek miminka",
  "sk": "Bezpečný spánok bábätka"
 },
 "kdyVolat": {
  "cs": "Tohle je příprava, ne nouzový postup. Když miminko nereaguje nebo nedýchá normálně, volejte 155 (alternativně 112) a začněte KPR miminka.",
  "sk": "Toto je príprava, nie núdzový postup. Keď bábätko nereaguje alebo nedýcha normálne, volajte 155 (alternatívne 112) a začnite KPR bábätka."
 },
 "kroky": [
  {
   "cs": "Miminko pokládejte ke spánku vždy na záda, ve vlastní postýlce nebo košíku. Prvních 6 měsíců má spát ve stejné místnosti jako vy.",
   "sk": "Bábätko ukladajte na spánok vždy na chrbát, vo vlastnej postieľke alebo košíku. Prvých 6 mesiacov má spať v rovnakej miestnosti ako vy."
  },
  {
   "cs": "Matrace má být pevná, rovná, voděodolná a dobře sedět v postýlce. Postýlka má být prázdná: bez polštáře, hraček, mantinelů, volných dek, hnízd a klínů.",
   "sk": "Matrac má byť pevný, rovný, vodoodolný a dobre sedieť v postieľke. Postieľka má byť prázdna: bez vankúša, hračiek, mantinelov, voľných diek, hniezd a klinov."
  },
  {
   "cs": "Když používáte deku, položte miminko nohama k dolnímu konci postýlky a deku pevně zastrčte nejvýš k ramenům. Hlava má zůstat odkrytá. Vhodný je i dobře padnoucí spací pytel podle teploty.",
   "sk": "Keď používate deku, položte bábätko nohami k dolnému koncu postieľky a deku pevne zastrčte najvyššie k ramenám. Hlava má zostať odkrytá. Vhodný je aj dobre sediaci spací vak podľa teploty."
  },
  {
   "cs": "Místnost udržujte asi 16–20 °C a miminko nepřehřívejte. Nikdy s miminkem nespěte na pohovce nebo v křesle a chraňte ho před kouřem. Když miminko nereaguje nebo nedýchá normálně, volejte 155 a začněte KPR miminka.",
   "sk": "Miestnosť udržujte asi 16–20 °C a bábätko neprehrievajte. Nikdy s bábätkom nespite na pohovke alebo v kresle a chráňte ho pred dymom. Keď bábätko nereaguje alebo nedýcha normálne, volajte 155 a začnite KPR bábätka."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Jak má miminko bezpečně spát?",
   "sk": "Ako má bábätko bezpečne spať?"
  },
  "odpovedi": [
   {
    "cs": "Na zádech ve vlastní prázdné postýlce.",
    "sk": "Na chrbte vo vlastnej prázdnej postieľke."
   },
   {
    "cs": "Na břiše mezi polštáři.",
    "sk": "Na bruchu medzi vankúšmi."
   },
   {
    "cs": "Na pohovce s dospělým.",
    "sk": "Na pohovke s dospelým."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Na zádech, vlastní postýlka, prázdný prostor a žádný spánek na pohovce.",
   "sk": "Na chrbte, vlastná postieľka, prázdny priestor a žiadny spánok na pohovke."
  }
 },
 "zdroje": [
  "https://www.nhs.uk/best-start-in-life/baby/baby-basics/newborn-and-baby-sleeping-advice-for-parents/safe-sleep-advice-for-babies/"
 ]
},
{
 "id": "kpr-dite",
 "kategorie": "deti",
 "nazev": {
  "cs": "Dítě nereaguje a nedýchá — KPR dítěte",
  "sk": "Dieťa nereaguje a nedýcha — KPR dieťaťa"
 },
 "kdyVolat": {
  "cs": "Dítě od 1 roku do puberty. Volejte 155 (alternativně 112) hned, když dítě nereaguje. Lapavé dechy nejsou normální dýchání.",
  "sk": "Dieťa od 1 roka do puberty. Volajte 155 (alternatívne 112) hneď, keď dieťa nereaguje. Lapavé dychy nie sú normálne dýchanie."
 },
 "kroky": [
  {
   "cs": "Zkontrolujte bezpečí, dítě nahlas oslovte a jemně s ním zatřeste. Hned volejte 155 (alternativně 112) na hlasitý odposlech. Položte dítě na záda na pevnou plochu, zakloňte hlavu a zvedněte bradu, nejvýš 10 sekund sledujte dýchání.",
   "sk": "Skontrolujte bezpečie, dieťa nahlas oslovte a jemne ním zatraste. Hneď volajte 155 (alternatívne 112) na hlasitý odposluch. Položte dieťa na chrbát na pevnú plochu, zakloňte hlavu a zdvihnite bradu, najviac 10 sekúnd sledujte dýchanie."
  },
  {
   "cs": "Když nedýchá normálně, dejte 5 úvodních vdechů: stiskněte nos, ústa přiložte na ústa dítěte a foukněte asi 1 sekundu, jen aby se hrudník zvedl.",
   "sk": "Keď nedýcha normálne, dajte 5 úvodných vdychov: stlačte nos, ústa priložte na ústa dieťaťa a fúknite asi 1 sekundu, len aby sa hrudník zdvihol."
  },
  {
   "cs": "Když nejsou známky života, stlačujte dolní polovinu hrudní kosti jednou nebo oběma rukama asi 5 cm hluboko, 100–120× za minutu. Střídejte 30 stlačení a 2 vdechy; vycvičený v dětské resuscitaci 15 stlačení a 2 vdechy.",
   "sk": "Keď nie sú známky života, stláčajte dolnú polovicu hrudnej kosti jednou alebo oboma rukami asi 5 cm hlboko, 100–120× za minútu. Striedajte 30 stlačení a 2 vdychy; vycvičený v detskej resuscitácii 15 stlačení a 2 vdychy."
  },
  {
   "cs": "AED použijte co nejdřív a řiďte se jeho pokyny; dětské elektrody jsou vhodné, ale čekáním na ně resuscitaci neodkládejte. Pokračujte do předání záchranářům nebo dokud dítě nezačne normálně dýchat; pak ho otočte na bok a dýchání hlídejte.",
   "sk": "AED použite čo najskôr a riaďte sa jeho pokynmi; detské elektródy sú vhodné, ale čakaním na ne resuscitáciu neodkladajte. Pokračujte do odovzdania záchranárom alebo kým dieťa nezačne normálne dýchať; potom ho otočte na bok a dýchanie strážte."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Pětileté dítě nereaguje a nedýchá normálně. Čím začnete po volání 155?",
   "sk": "Päťročné dieťa nereaguje a nedýcha normálne. Čím začnete po volaní 155?"
  },
  "odpovedi": [
   {
    "cs": "Pěti úvodními vdechy, pak stlačováním hrudníku.",
    "sk": "Piatimi úvodnými vdychmi, potom stláčaním hrudníka."
   },
   {
    "cs": "Jen čekáním.",
    "sk": "Len čakaním."
   },
   {
    "cs": "Vodou do úst.",
    "sk": "Vodou do úst."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "U dítěte se začíná 5 úvodními vdechy, pak stlačováním.",
   "sk": "Pri dieťati sa začína 5 úvodnými vdychmi, potom stláčaním."
  }
 },
 "zdroje": [
  "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf",
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-resuscitate-a-child/"
 ]
},
{
 "id": "duseni-dite",
 "kategorie": "deti",
 "nazev": {
  "cs": "Dítě se dusí",
  "sk": "Dieťa sa dusí"
 },
 "kdyVolat": {
  "cs": "Dítě od 1 roku do puberty. Volejte 155 (alternativně 112), když dítě nemůže účinně kašlat, mluvit ani dýchat, nebo když se předmět neuvolní.",
  "sk": "Dieťa od 1 roka do puberty. Volajte 155 (alternatívne 112), keď dieťa nemôže účinne kašľať, hovoriť ani dýchať, alebo keď sa predmet neuvoľní."
 },
 "kroky": [
  {
   "cs": "Když dítě kašle silně a účinně, povzbuzujte kašel a hlídejte ho. Když kašel není účinný, volejte o pomoc a 155 (alternativně 112) na hlasitý odposlech.",
   "sk": "Keď dieťa kašle silno a účinne, povzbudzujte kašeľ a strážte ho. Keď kašeľ nie je účinný, volajte o pomoc a 155 (alternatívne 112) na hlasitý odposluch."
  },
  {
   "cs": "Dítě podepřete v předklonu a dejte až 5 úderů patou dlaně mezi lopatky. Po každém úderu zkontrolujte ústa; viditelný předmět vyjměte jen když ho lze snadno uchopit, prsty naslepo nesahejte.",
   "sk": "Dieťa podoprite v predklone a dajte až 5 úderov pätou dlane medzi lopatky. Po každom údere skontrolujte ústa; viditeľný predmet vyberte len keď ho možno ľahko uchopiť, prsty naslepo nesiahajte."
  },
  {
   "cs": "Když to nepomůže, stoupněte nebo klekněte si za dítě, pěst položte mezi pupek a dolní konec hrudní kosti, druhou rukou ji chyťte a až 5× prudce zatáhněte dovnitř a nahoru. Netlačte na spodní žebra.",
   "sk": "Keď to nepomôže, postavte alebo kľaknite si za dieťa, päsť položte medzi pupok a dolný koniec hrudnej kosti, druhou rukou ju chyťte a až 5× prudko zatiahnite dovnútra a nahor. Netlačte na spodné rebrá."
  },
  {
   "cs": "Střídejte 5 úderů do zad a 5 stlačení nadbřišku. Když dítě ztratí vědomí, položte ho na pevnou plochu, volejte 155 a začněte KPR dítěte 5 úvodními vdechy. Po stlačeních nadbřišku zajistěte lékařské vyšetření, i když předmět vyjde.",
   "sk": "Striedajte 5 úderov do chrbta a 5 stlačení nadbruška. Keď dieťa stratí vedomie, položte ho na pevnú plochu, volajte 155 a začnite KPR dieťaťa 5 úvodnými vdychmi. Po stlačeniach nadbruška zabezpečte lekárske vyšetrenie, aj keď predmet vyjde."
  }
 ],
 "nacvik": {
  "otazka": {
   "cs": "Dítě nemůže mluvit ani účinně kašlat. Co jako první?",
   "sk": "Dieťa nemôže hovoriť ani účinne kašľať. Čo ako prvé?"
  },
  "odpovedi": [
   {
    "cs": "Volám o pomoc a 155, dítě předkloním a dám údery mezi lopatky.",
    "sk": "Volám o pomoc a 155, dieťa predkloním a dám údery medzi lopatky."
   },
   {
    "cs": "Dám mu napít.",
    "sk": "Dám mu napiť."
   },
   {
    "cs": "Sáhnu prsty naslepo do úst.",
    "sk": "Siahnem prstami naslepo do úst."
   }
  ],
  "spravna": 0,
  "vysvetleni": {
   "cs": "Nejdřív údery mezi lopatky, pak stlačení nadbřišku.",
   "sk": "Najprv údery medzi lopatky, potom stlačenia nadbruška."
  }
 },
 "zdroje": [
  "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf",
  "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/"
 ]
}
];
export const KATEGORIE = [
 {id:"miminka",nazev:{cs:"Miminka (0–1 rok)",sk:"Bábätká (0–1 rok)"}},
 {id:"deti",nazev:{cs:"Děti",sk:"Deti"}},
 {id:"dospeli",nazev:{cs:"Dospělí",sk:"Dospelí"}},
 {id:"seniori",nazev:{cs:"Senioři a pečující",sk:"Seniori a opatrovatelia"}}
];
const KATEGORIE_SITUACI={kpr:"dospeli",bezvedomi:"dospeli",infarkt:"dospeli",mrtvice:"dospeli",krvaceni:"dospeli",duseni:"dospeli",popaleni:"dospeli",pad:"seniori",alergie:"dospeli","prehra-ti":"dospeli","nizky-cukr":"dospeli"};
for(const s of SITUACE) if(!s.kategorie) s.kategorie=KATEGORIE_SITUACI[s.id];
export function najdiSituaci(id){ return SITUACE.find(s=>s.id===id) ?? null; }
