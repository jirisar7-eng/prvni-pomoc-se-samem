// První pomoc se Samem pro dospělé a seniory — kostra 0.1.0, vlastní obsah CZ+SK.
// ODBORNÁ A PRÁVNÍ REVIZE NUTNÁ: obsah není odborně ani právně ověřený (NOT_VERIFIED).
// Aplikace nenahrazuje tísňové volání ani odbornou péči. V ohrožení života volejte 112.
// Nikdy netvrdíme, že je pomoc na cestě — to ví jen operátor tísňové linky.
export const PROJEKT = { id:"prvni-pomoc-se-samem", verze:"0.1.0",
  nazev:{cs:"První pomoc se Samem",sk:"Prvá pomoc so Samom"},
  proKoho:{cs:"Dospělí, senioři a pečující. Bez horní věkové hranice.",sk:"Dospelí, seniori a opatrovatelia. Bez hornej vekovej hranice."},
  revize:{stav:"NOT_VERIFIED",
    cs:"Obsah zatím není odborně ani právně ověřený. Před vydáním je nutná odborná a právní revize.",
    sk:"Obsah zatiaľ nie je odborne ani právne overený. Pred vydaním je nutná odborná a právna revízia."},
  upozorneni:{cs:"V ohrožení života volejte 112. Tato aplikace nenahrazuje tísňové volání.",
               sk:"V ohrození života volajte 112. Táto aplikácia nenahrádza tiesňové volanie."} };
export const TISNOVA_CISLA = [{cislo:"112",cs:"Jednotné evropské tísňové číslo",sk:"Jednotné európske tiesňové číslo"},
 {cislo:"155",cs:"Zdravotnická záchranná služba",sk:"Záchranná zdravotná služba"},
 {cislo:"150",cs:"Hasiči",sk:"Hasiči"},{cislo:"158",cs:"Policie",sk:"Polícia"}];
export const SITUACE = [
  {
    "id": "bezvedomi",
    "nazev": {
      "cs": "Člověk v bezvědomí",
      "sk": "Človek v bezvedomí"
    },
    "kdyVolat": {
      "cs": "Volejte 112 nebo 155, pokud člověk nereaguje a nedýchá normálně.",
      "sk": "Volajte 112 alebo 155, ak človek nereaguje a nedýcha normálne."
    },
    "kroky": [
      {
        "cs": "Oslovte člověka nahlas a jemně s ním zatřeste za ramena.",
        "sk": "Oslovte človeka nahlas a jemne ním zatraste za ramená."
      },
      {
        "cs": "Pokud nereaguje, volejte 112 a řiďte se pokyny operátora.",
        "sk": "Ak nereaguje, volajte 112 a riaďte sa pokynmi operátora."
      },
      {
        "cs": "Zkontrolujte dýchání. Když nedýchá normálně, začněte stlačovat hrudník podle pokynů operátora.",
        "sk": "Skontrolujte dýchanie. Keď nedýcha normálne, začnite stláčať hrudník podľa pokynov operátora."
      },
      {
        "cs": "Pošlete někoho pro nejbližší AED, pokud je v okolí.",
        "sk": "Pošlite niekoho po najbližšie AED, ak je v okolí."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Člověk nereaguje a nedýchá normálně. Co uděláte?",
        "sk": "Človek nereaguje a nedýcha normálne. Čo urobíte?"
      },
      "odpovedi": [
        {
          "cs": "Volejte 112 a řiďte se pokyny operátora",
          "sk": "Volajte 112 a riaďte sa pokynmi operátora"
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
    "id": "infarkt",
    "nazev": {
      "cs": "Bolest na hrudi — podezření na infarkt",
      "sk": "Bolesť na hrudi — podozrenie na infarkt"
    },
    "kdyVolat": {
      "cs": "Volejte 112 nebo 155 při bolesti nebo tlaku na hrudi, dušnosti či pocení.",
      "sk": "Volajte 112 alebo 155 pri bolesti alebo tlaku na hrudi, dýchavičnosti či potení."
    },
    "kroky": [
      {
        "cs": "Posaďte člověka do klidné polohy a uvolněte těsné oblečení.",
        "sk": "Posaďte človeka do pokojnej polohy a uvoľnite tesné oblečenie."
      },
      {
        "cs": "Volejte 112 a popište příznaky a místo.",
        "sk": "Volajte 112 a popíšte príznaky a miesto."
      },
      {
        "cs": "Nenechávejte člověka samotného a sledujte jeho stav.",
        "sk": "Nenechávajte človeka samého a sledujte jeho stav."
      },
      {
        "cs": "Připravte seznam léků, které člověk užívá, pokud ho znáte.",
        "sk": "Pripravte zoznam liekov, ktoré človek užíva, ak ho poznáte."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Člověka bolí na hrudi a špatně se mu dýchá. Co je správné?",
        "sk": "Človeka bolí na hrudi a zle sa mu dýcha. Čo je správne?"
      },
      "odpovedi": [
        {
          "cs": "Posadit do klidu a volat 112",
          "sk": "Posadiť do pokoja a volať 112"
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
      "cs": "Volejte 112 nebo 155 hned při poklesu koutku, slabosti ruky nebo poruše řeči.",
      "sk": "Volajte 112 alebo 155 hneď pri poklese kútika, slabosti ruky alebo poruche reči."
    },
    "kroky": [
      {
        "cs": "Všimněte si času, kdy příznaky začaly.",
        "sk": "Všimnite si čas, kedy príznaky začali."
      },
      {
        "cs": "Volejte 112 a popište, co pozorujete.",
        "sk": "Volajte 112 a popíšte, čo pozorujete."
      },
      {
        "cs": "Nedávejte člověku nic jíst ani pít.",
        "sk": "Nedávajte človeku nič jesť ani piť."
      },
      {
        "cs": "Uložte ho do pohodlné polohy a zůstaňte u něj.",
        "sk": "Uložte ho do pohodlnej polohy a zostaňte pri ňom."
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
          "cs": "Hned volejte 112 a zapamatujte si čas začátku",
          "sk": "Hneď volajte 112 a zapamätajte si čas začiatku"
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
      "cs": "Volejte 112 nebo 155, pokud krvácení nejde zastavit nebo je člověk bledý a slabý.",
      "sk": "Volajte 112 alebo 155, ak krvácanie nejde zastaviť alebo je človek bledý a slabý."
    },
    "kroky": [
      {
        "cs": "Tlačte přímo na ránu čistou látkou.",
        "sk": "Tlačte priamo na ranu čistou látkou."
      },
      {
        "cs": "Pokud látka prosákne, přidejte další vrstvu a tlačte dál.",
        "sk": "Ak látka presiakne, pridajte ďalšiu vrstvu a tlačte ďalej."
      },
      {
        "cs": "Volejte 112 a řiďte se pokyny operátora.",
        "sk": "Volajte 112 a riaďte sa pokynmi operátora."
      },
      {
        "cs": "Zraněnou část pokud možno zvedněte a člověka udržujte v teple.",
        "sk": "Zranenú časť pokiaľ možno zdvihnite a človeka udržujte v teple."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Rána silně krvácí. Co uděláte jako první?",
        "sk": "Rana silno krváca. Čo urobíte ako prvé?"
      },
      "odpovedi": [
        {
          "cs": "Tlačíte na ránu čistou látkou a voláte 112",
          "sk": "Tlačíte na ranu čistou látkou a voláte 112"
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
      "cs": "Volejte 112 nebo 155, pokud člověk nemůže dýchat, mluvit ani kašlat.",
      "sk": "Volajte 112 alebo 155, ak človek nemôže dýchať, hovoriť ani kašľať."
    },
    "kroky": [
      {
        "cs": "Povzbuďte člověka ke kašli, pokud kašlat může.",
        "sk": "Povzbuďte človeka ku kašľu, ak kašľať môže."
      },
      {
        "cs": "Když kašel nepomáhá, udeřte dlaní mezi lopatky podle pokynů operátora.",
        "sk": "Keď kašeľ nepomáha, udrite dlaňou medzi lopatky podľa pokynov operátora."
      },
      {
        "cs": "Volejte 112 a řiďte se pokyny operátora.",
        "sk": "Volajte 112 a riaďte sa pokynmi operátora."
      },
      {
        "cs": "Nedávejte člověku nic pít.",
        "sk": "Nedávajte človeku nič piť."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Člověk se dusí, ale může kašlat. Co uděláte?",
        "sk": "Človek sa dusí, ale môže kašľať. Čo urobíte?"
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
          "cs": "Odejdete",
          "sk": "Odídete"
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
      "cs": "Volejte 112 nebo 155 při rozsáhlé popálenině, popálenině obličeje nebo u dítěte a seniora.",
      "sk": "Volajte 112 alebo 155 pri rozsiahlej popálenine, popálenine tváre alebo u dieťaťa a seniora."
    },
    "kroky": [
      {
        "cs": "Chlaďte popálené místo vlažnou tekoucí vodou.",
        "sk": "Chlaďte popálené miesto vlažnou tečúcou vodou."
      },
      {
        "cs": "Sundejte prsteny a volné oblečení kolem rány, přilepené nestrhávejte.",
        "sk": "Zložte prstene a voľné oblečenie okolo rany, prilepené nestrhávajte."
      },
      {
        "cs": "Ránu volně zakryjte čistou látkou.",
        "sk": "Ranu voľne zakryte čistou látkou."
      },
      {
        "cs": "Nepoužívejte masti, máslo ani led.",
        "sk": "Nepoužívajte masti, maslo ani ľad."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Čím popáleninu ošetříte jako první?",
        "sk": "Čím popáleninu ošetríte ako prvé?"
      },
      "odpovedi": [
        {
          "cs": "Vlažnou tekoucí vodou",
          "sk": "Vlažnou tečúcou vodou"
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
      "cs": "Volejte 112 nebo 155 při bolesti hlavy, zvracení, poruše vědomí nebo podezření na zlomeninu.",
      "sk": "Volajte 112 alebo 155 pri bolesti hlavy, vracaní, poruche vedomia alebo podozrení na zlomeninu."
    },
    "kroky": [
      {
        "cs": "Nespěchejte se zvedáním. Nejdřív se zeptejte, kde to bolí.",
        "sk": "Neponáhľajte sa so zdvíhaním. Najprv sa opýtajte, kde to bolí."
      },
      {
        "cs": "Zkontrolujte, zda člověk nemá zranění hlavy.",
        "sk": "Skontrolujte, či človek nemá zranenie hlavy."
      },
      {
        "cs": "Když si nejste jistí, volejte 112 a řiďte se pokyny.",
        "sk": "Keď si nie ste istí, volajte 112 a riaďte sa pokynmi."
      },
      {
        "cs": "Udržujte člověka v teple a zůstaňte u něj.",
        "sk": "Udržujte človeka v teple a zostaňte pri ňom."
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
          "cs": "Nezvedáte ho násilím, zeptáte se na bolest a při pochybách voláte 112",
          "sk": "Nedvíhate ho násilím, opýtate sa na bolesť a pri pochybnostiach voláte 112"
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
      "cs": "Volejte 112 nebo 155 při otoku rtů či jazyka, dušnosti nebo slabosti.",
      "sk": "Volajte 112 alebo 155 pri opuchu pier či jazyka, dýchavičnosti alebo slabosti."
    },
    "kroky": [
      {
        "cs": "Volejte 112 a popište příznaky.",
        "sk": "Volajte 112 a popíšte príznaky."
      },
      {
        "cs": "Pokud má člověk vlastní adrenalinové pero a umí ho použít, pomozte mu s ním.",
        "sk": "Ak má človek vlastné adrenalínové pero a vie ho použiť, pomôžte mu s ním."
      },
      {
        "cs": "Posaďte člověka do polohy, ve které se mu nejlépe dýchá.",
        "sk": "Posaďte človeka do polohy, v ktorej sa mu najlepšie dýcha."
      },
      {
        "cs": "Sledujte dýchání až do příjezdu pomoci.",
        "sk": "Sledujte dýchanie až do príchodu pomoci."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Po jídle člověku otékají rty a špatně se mu dýchá. Co uděláte?",
        "sk": "Po jedle človeku opúchajú pery a zle sa mu dýcha. Čo urobíte?"
      },
      "odpovedi": [
        {
          "cs": "Volejte 112 a pomozte mu s jeho adrenalinovým perem, pokud ho má",
          "sk": "Volajte 112 a pomôžte mu s jeho adrenalínovým perom, ak ho má"
        },
        {
          "cs": "Počkáte hodinu",
          "sk": "Počkáte hodinu"
        },
        {
          "cs": "Dáte mu další jídlo",
          "sk": "Dáte mu ďalšie jedlo"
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
      "cs": "Volejte 112 nebo 155 při zmatenosti, zvracení nebo poruše vědomí.",
      "sk": "Volajte 112 alebo 155 pri zmätenosti, vracaní alebo poruche vedomia."
    },
    "kroky": [
      {
        "cs": "Přesuňte člověka do stínu a chladnějšího místa.",
        "sk": "Presuňte človeka do tieňa a chladnejšieho miesta."
      },
      {
        "cs": "Uvolněte oblečení a chlaďte kůži vlhkou látkou.",
        "sk": "Uvoľnite oblečenie a chlaďte kožu vlhkou látkou."
      },
      {
        "cs": "Pokud je při vědomí, nabídněte po malých doušcích vodu.",
        "sk": "Ak je pri vedomí, ponúknite po malých dúškoch vodu."
      },
      {
        "cs": "Při zhoršení volejte 112.",
        "sk": "Pri zhoršení volajte 112."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Člověk je po horku zmatený a zvrací. Co uděláte?",
        "sk": "Človek je po horúčave zmätený a vracia. Čo urobíte?"
      },
      "odpovedi": [
        {
          "cs": "Volejte 112 a chlaďte ho ve stínu",
          "sk": "Volajte 112 a chlaďte ho v tieni"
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
      "cs": "Volejte 112 nebo 155, pokud člověk nemůže polykat, je zmatený nebo v bezvědomí.",
      "sk": "Volajte 112 alebo 155, ak človek nemôže prehĺtať, je zmätený alebo v bezvedomí."
    },
    "kroky": [
      {
        "cs": "Pokud je člověk při vědomí a může polykat, dejte mu sladký nápoj nebo hroznový cukr.",
        "sk": "Ak je človek pri vedomí a môže prehĺtať, dajte mu sladký nápoj alebo hroznový cukor."
      },
      {
        "cs": "Počkejte a sledujte, zda se stav zlepší.",
        "sk": "Počkajte a sledujte, či sa stav zlepší."
      },
      {
        "cs": "Když se nezlepší nebo nemůže polykat, volejte 112.",
        "sk": "Keď sa nezlepší alebo nemôže prehĺtať, volajte 112."
      },
      {
        "cs": "Člověku v bezvědomí nedávejte nic do úst.",
        "sk": "Človeku v bezvedomí nedávajte nič do úst."
      }
    ],
    "nacvik": {
      "otazka": {
        "cs": "Diabetik je zpocený, třese se a je při vědomí. Co pomůže?",
        "sk": "Diabetik je spotený, trasie sa a je pri vedomí. Čo pomôže?"
      },
      "odpovedi": [
        {
          "cs": "Sladký nápoj nebo hroznový cukr",
          "sk": "Sladký nápoj alebo hroznový cukor"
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
