// Stav a logika: klidný nácvik bez časových limitů + krizový režim.
// Krizová stránka je navržená pro offline použití: kroky a čísla jsou součástí
// obsahu v zařízení, krizový režim nic neodesílá a nic neslibuje.
import { SITUACE, TISNOVA_CISLA, najdiSituaci } from "./obsah.mjs";
export function vytvorStav(){ return { verze:"0.1.0", jazyk:"cs", velikostPisma:"velke",
  nacviceno:{}, krizovyRezim:null, casovyLimit:null }; }
export function nacvic(stav, situaceId, volba){ const s=najdiSituaci(situaceId);
  if(!s) throw new Error("Neznámá situace: "+situaceId);
  const spravne = volba===s.nacvik.spravna;
  return { stav:{...stav,nacviceno:{...stav.nacviceno,[situaceId]:{volba,spravne}}},
    spravne, kroky:s.kroky, kdyVolat:s.kdyVolat }; }
export function aktivujKrizovyRezim(stav, situaceId){ const s=najdiSituaci(situaceId);
  if(!s) throw new Error("Neznámá situace: "+situaceId);
  return { ...stav, krizovyRezim:{ situace:s.id, offline:true,
    cisla:TISNOVA_CISLA.map(c=>c.cislo), kroky:s.kroky, kdyVolat:s.kdyVolat,
    poznamka:{cs:"Volejte 112 a řiďte se pokyny operátora.",sk:"Volajte 112 a riaďte sa pokynmi operátora."} } }; }
export function ukonciKrizovyRezim(stav){ return { ...stav, krizovyRezim:null }; }
export function pokrok(stav){ return { nacviceno:Object.keys(stav.nacviceno).length,
  celkem:SITUACE.length }; }
export function uloz(stav, uloziste){ uloziste.setItem("prvni-pomoc-se-samem:stav", JSON.stringify(stav)); }
export function nacti(uloziste){ const s=uloziste.getItem("prvni-pomoc-se-samem:stav");
  return s ? { ...vytvorStav(), ...JSON.parse(s) } : vytvorStav(); }
