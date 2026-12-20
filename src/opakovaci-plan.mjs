// Klidný opakovací plán nácviku: doporučí další situaci k nácviku
// jen z lokálního stavu. Pořadí: ještě nenacvičené, pak nacvičené chybně,
// pak všechny znovu od začátku. Bez časových limitů, známek a tlaku.
// Žádný nový zdravotnický obsah; revize dál NOT_VERIFIED.
import { SITUACE } from "./obsah.mjs";
export const PLAN_TEXTY = {
  nadpis: { cs: "Další klidný nácvik", sk: "Ďalší pokojný nácvik" },
  nova: { cs: "Tuhle situaci jste ještě nenacvičovali.", sk: "Túto situáciu ste ešte nenacvičovali." },
  opakovani: { cs: "Klidné zopakování situace, která minule nevyšla.", sk: "Pokojné zopakovanie situácie, ktorá minule nevyšla." },
  vseHotovo: { cs: "Všechny situace už máte nacvičené. Můžete si zopakovat první.", sk: "Všetky situácie už máte nacvičené. Môžete si zopakovať prvú." },
  pravidlo: { cs: "Bez časového limitu a bez známek. Při ohrožení zdraví volejte 155 (alternativně 112).", sk: "Bez časového limitu a bez známok. Pri ohrození zdravia volajte 155 (alternatívne 112)." },
};
export function doporucDalsiNacvik(stav, jazyk = "cs") {
  if (!["cs", "sk"].includes(jazyk)) throw new Error("Nepodporovaný jazyk: " + jazyk);
  const nacviceno = stav?.nacviceno ?? {};
  const nova = SITUACE.find((s) => !nacviceno[s.id]);
  const chybna = SITUACE.find((s) => nacviceno[s.id] && nacviceno[s.id].spravne !== true);
  const [situace, duvod] = nova ? [nova, "nova"]
    : chybna ? [chybna, "opakovani"] : [SITUACE[0], "vseHotovo"];
  return { nadpis: PLAN_TEXTY.nadpis[jazyk], situaceId: situace.id,
    nazev: situace.nazev[jazyk], duvod, text: PLAN_TEXTY[duvod][jazyk],
    pravidlo: PLAN_TEXTY.pravidlo[jazyk], casovyLimit: null, revize: "NOT_VERIFIED" };
}
