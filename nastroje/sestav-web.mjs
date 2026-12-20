// Sestaví statický web do web/ ze schváleného návrhu (navrh-webu-src.html)
// a dat obsahu (src/obsah.mjs). Nasazení dělá Sofie přes Cockpit.
// Obsah je data: web/data/obsah.json je připravený pro budoucí editaci
// ze Synthesis Controlu, stránka sama data nese vložená (funguje i z disku).
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { SITUACE, TISNOVA_CISLA, PROJEKT, ZDROJE } from "../src/obsah.mjs";
import { OTAZKY } from "../src/otazky.mjs";

const koren = new URL("../", import.meta.url);
let h = readFileSync(new URL("navrh-webu-src.html", koren), "utf8");
const nahrad = (a, b) => {
  if (!h.includes(a)) throw new Error("V návrhu chybí: " + a.slice(0, 80));
  h = h.replaceAll(a, b);
};

// Data z obsahu (KPR už je první situace v datech, návrh ji vkládal zvlášť)
nahrad("__DATA__", JSON.stringify(SITUACE));
nahrad("__OTAZKY__", JSON.stringify(OTAZKY));
const unshift = h.match(/SITUACE\.unshift\(\{id:"kpr"[\s\S]*?\}\);\n/);
if (!unshift) throw new Error("Nenalezeno vložení KPR v návrhu");
h = h.replace(unshift[0], "");

// Obrázky jako soubory vedle stránky, ne base64
nahrad("__IMG_HERO__", "assets/pomoc-hero.webp");
nahrad("__IMG_TELEFON__", "assets/pomoc-telefon-scena.webp");
nahrad("__IMG_LEKARNICKA__", "assets/pomoc-lekarnicka-scena.webp");
nahrad("__IMG_SENIOR__", "assets/pomoc-senior-scena.webp");

// Veřejná prezentace webu
nahrad("<title>První pomoc se Samem — návrh webu</title>",
  "<title>První pomoc se Samem — klidný web první pomoci od miminek po seniory</title>\n"
  + "<meta name=\"description\" content=\"První pomoc se Samem: klidné kroky, nácvik a mapa AED podle kategorií věku: miminka, děti, dospělí, senioři a pečující. Bez instalace a bez účtu, obsah sestavený podle odborných zdrojů. Při ohrožení zdraví volejte 155.\">\n"
  + "<meta property=\"og:type\" content=\"website\">\n"
  + "<meta property=\"og:site_name\" content=\"První pomoc se Samem\">\n"
  + "<meta property=\"og:title\" content=\"První pomoc se Samem — když se něco stane, budete vědět, co dělat\">\n"
  + "<meta property=\"og:description\" content=\"Klidný web první pomoci od miminek po seniory: kategorie podle věku, situace krok za krokem, nácvik, krizová karta k vytištění a mapa AED. Bez instalace a bez účtu.\">\n"
  + "<meta property=\"og:url\" content=\"https://pomoc.tatovacesta.cz/\">\n"
  + "<meta property=\"og:image\" content=\"https://pomoc.tatovacesta.cz/assets/pomoc-hero.webp\">\n"
  + "<meta property=\"og:locale\" content=\"cs_CZ\">\n"
  + "<meta name=\"twitter:card\" content=\"summary_large_image\">");

// Smazání všeho lokálního (karta, pokrok, nastavení) ze stránky Více
nahrad("<h2 id=\"contact\">${x.contactH}</h2>",
  `<p><button class="btn ghost" onclick="clearAll()">\${lang==='cs'?'Smazat kartu, pokrok i nastavení z tohoto prohlížeče':'Zmazať kartu, pokrok aj nastavenia z tohto prehliadača'}</button></p>
<h2 id="contact">\${x.contactH}</h2>`);
nahrad("function render(keepFocus)",
  "function clearAll(){['pomoc-karta','pomoc-done','pomoc-lang','pomoc-big','pomoc-contrast'].forEach(k=>localStorage.removeItem(k));quizDone=[];quizOrder=[];quizPos=0;quizArg='__none__';clearTimeout(quizTimer);document.body.classList.remove('big','contrast');render()}\nfunction render(keepFocus)");

mkdirSync(new URL("web/assets/", koren), { recursive: true });
mkdirSync(new URL("web/data/", koren), { recursive: true });
for (const f of ["pomoc-hero.webp", "pomoc-telefon-scena.webp", "pomoc-lekarnicka-scena.webp", "pomoc-senior-scena.webp"])
  copyFileSync(new URL("assets/" + f, koren), new URL("web/assets/" + f, koren));
writeFileSync(new URL("web/index.html", koren), h);
writeFileSync(new URL("web/data/obsah.json", koren), JSON.stringify({
  projekt: { ...PROJEKT, revize: undefined }, tisnovaCisla: TISNOVA_CISLA, situace: SITUACE, otazky: OTAZKY, zdroje: ZDROJE,
  zivotniCyklus: { stavy: ["DRAFT", "EXPERT_REVIEW", "APPROVED", "PUBLISHED", "REVIEW_DUE"],
    poznamka: "Obsah sestavený podle odborných zdrojů uvedených výše; poslední obsahová revize 20. 12. 2026. Informační pomůcka, nejde o schválení odborným recenzentem." },
}, null, 2) + "\n");
console.log("web sestaven:", h.length, "B, situací", SITUACE.length);
