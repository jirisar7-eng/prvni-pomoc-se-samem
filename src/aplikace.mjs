// Stav a logika webu: klidný nácvik bez časových limitů + krizový rozcestník.
// Pouze web bez offline slibu: v krizi bez internetu pomáhá tištěná karta
// a volání 155. Krizový režim nic neodesílá a nic neslibuje.
import { SITUACE, TISNOVA_CISLA, najdiSituaci } from "./obsah.mjs";
export function vytvorStav(){ return { verze:"0.11.0", jazyk:"cs", velikostPisma:"velke",
  nacviceno:{}, krizovyRezim:null, casovyLimit:null }; }
export function nacvic(stav, situaceId, volba){ const s=najdiSituaci(situaceId);
  if(!s) throw new Error("Neznámá situace: "+situaceId);
  if(!Number.isInteger(volba)||volba<0||volba>=s.nacvik.odpovedi.length)
    throw new Error("Neplatná volba odpovědi.");
  const spravne = volba===s.nacvik.spravna;
  return { stav:{...stav,nacviceno:{...stav.nacviceno,[situaceId]:{volba,spravne}}},
    spravne, kroky:s.kroky, kdyVolat:s.kdyVolat }; }
export function aktivujKrizovyRezim(stav, situaceId){ const s=najdiSituaci(situaceId);
  if(!s) throw new Error("Neznámá situace: "+situaceId);
  return { ...stav, krizovyRezim:{ situace:s.id, rezim:"web",
    cisla:TISNOVA_CISLA.map(c=>c.cislo), kroky:s.kroky, kdyVolat:s.kdyVolat,
    poznamka:{cs:"Volejte 155 (alternativně 112) a řiďte se pokyny operátora.",sk:"Volajte 155 (alternatívne 112) a riaďte sa pokynmi operátora."} } }; }
export function ukonciKrizovyRezim(stav){ return { ...stav, krizovyRezim:null }; }
export function pokrok(stav){ const zname=new Set(SITUACE.map(s=>s.id));
  return { nacviceno:Object.keys(stav.nacviceno??{}).filter(id=>zname.has(id)).length,
  celkem:SITUACE.length }; }
// Přehled nácviku (0.2.0): které situace už jsou nacvičené a které ještě ne.
// Jen lokální stav v zařízení, bez časových limitů a bez hodnocení známkou.
export function prehledNacviku(stav){ const nacvicene=[], nenacvicene=[];
  for(const s of SITUACE){ const zaznam=stav.nacviceno[s.id];
    if(zaznam) nacvicene.push({ id:s.id, nazev:s.nazev, spravne:zaznam.spravne===true });
    else nenacvicene.push({ id:s.id, nazev:s.nazev }); }
  return { celkem:SITUACE.length, nacvicenoPocet:nacvicene.length,
    nenacvicenoPocet:nenacvicene.length, nacvicene, nenacvicene,
    vseNacviceno:nenacvicene.length===0 }; }
export function uloz(stav, uloziste){ uloziste.setItem("prvni-pomoc-se-samem:stav", JSON.stringify(stav)); }
// Poškozený/cizí uložený stav aplikaci neshodí; krizový režim se obnoví jen
// pro známou situaci, jinak se začíná v klidném nácviku.
export function nacti(uloziste){ const s=uloziste.getItem("prvni-pomoc-se-samem:stav");
  if(!s) return vytvorStav();
  let data; try{ data=JSON.parse(s); }catch{ return vytvorStav(); }
  if(!data || typeof data!=="object" || Array.isArray(data)) return vytvorStav();
  const zname=new Set(SITUACE.map(x=>x.id));
  const nacviceno={};
  if(data.nacviceno && typeof data.nacviceno==="object" && !Array.isArray(data.nacviceno))
    for(const [id,o] of Object.entries(data.nacviceno))
      if(zname.has(id) && o && typeof o==="object")
        nacviceno[id]={ volba:Number.isInteger(o.volba)?o.volba:null, spravne:o.spravne===true };
  const zaklad={ ...vytvorStav(), jazyk:data.jazyk==="sk"?"sk":"cs",
    velikostPisma:"velke", nacviceno };
  return data.krizovyRezim && zname.has(data.krizovyRezim.situace)
    ? aktivujKrizovyRezim(zaklad, data.krizovyRezim.situace) : zaklad; }
