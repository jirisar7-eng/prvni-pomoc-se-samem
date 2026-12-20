// Sestaví statický web do web/ ze schváleného návrhu (navrh-webu-src.html)
// a dat obsahu (src/obsah.mjs). Jen lokálně; nasazení není součástí.
// Obsah je data: web/data/obsah.json je připravený pro budoucí editaci
// ze Synthesis Controlu, stránka sama data nese vložená (funguje i z disku).
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { SITUACE, TISNOVA_CISLA, PROJEKT, ZDROJE } from "../src/obsah.mjs";

const koren = new URL("../", import.meta.url);
let h = readFileSync(new URL("navrh-webu-src.html", koren), "utf8");
const nahrad = (a, b) => {
  if (!h.includes(a)) throw new Error("V návrhu chybí: " + a.slice(0, 80));
  h = h.replaceAll(a, b);
};

// Data z obsahu (KPR už je první situace v datech, návrh ji vkládal zvlášť)
nahrad("__DATA__", JSON.stringify(SITUACE));
const unshift = h.match(/SITUACE\.unshift\(\{id:"kpr"[\s\S]*?\}\);\n/);
if (!unshift) throw new Error("Nenalezeno vložení KPR v návrhu");
h = h.replace(unshift[0], "");

// Obrázky jako soubory vedle stránky, ne base64
nahrad("__IMG_HERO__", "assets/pomoc-hero.webp");
nahrad("__IMG_TELEFON__", "assets/pomoc-telefon-scena.webp");
nahrad("__IMG_LEKARNICKA__", "assets/pomoc-lekarnicka-scena.webp");
nahrad("__IMG_SENIOR__", "assets/pomoc-senior-scena.webp");

// Z návrhu na lokální verzi webu
nahrad("<title>První pomoc se Samem — návrh webu</title>",
  "<title>První pomoc se Samem</title>\n<meta name=\"description\" content=\"Klidný web první pomoci pro dospělé, seniory a pečující. Pouze web, bez instalace a bez účtu. Při ohrožení zdraví volejte 155.\">");
nahrad('decisionH:"Rozhodnutí v tomto návrhu"', 'decisionH:"Jak je web postavený"');
nahrad('decisionH:"Rozhodnutia v tomto návrhu"', 'decisionH:"Ako je web postavený"');
// rozhodnutí o účtu je po auditu uzavřené: trvale bez účtu
nahrad('"Bez účtu a bez PINu: dospělý uživatel, karta i nastavení jen v prohlížeči."',
  '"Trvale bez účtu a bez PINu: dospělý uživatel, karta i nastavení jen v prohlížeči."');
nahrad('"Bez účtu a bez PINu: dospelý používateľ, karta aj nastavenia len v prehliadači."',
  '"Trvalo bez účtu a bez PINu: dospelý používateľ, karta aj nastavenia len v prehliadači."');

// Smazání všeho lokálního (karta, pokrok, nastavení) ze stránky Více
nahrad("<h2 id=\"contact\">${x.contactH}</h2>",
  `<p><button class="btn ghost" onclick="clearAll()">\${lang==='cs'?'Smazat kartu, pokrok i nastavení z tohoto prohlížeče':'Zmazať kartu, pokrok aj nastavenia z tohto prehliadača'}</button></p>
<h2 id="contact">\${x.contactH}</h2>`);
nahrad("function render(keepFocus)",
  "function clearAll(){['pomoc-karta','pomoc-done','pomoc-lang','pomoc-big','pomoc-contrast'].forEach(k=>localStorage.removeItem(k));quizDone=[];document.body.classList.remove('big','contrast');render()}\nfunction render(keepFocus)");

mkdirSync(new URL("web/assets/", koren), { recursive: true });
mkdirSync(new URL("web/data/", koren), { recursive: true });
for (const f of ["pomoc-hero.webp", "pomoc-telefon-scena.webp", "pomoc-lekarnicka-scena.webp", "pomoc-senior-scena.webp"])
  copyFileSync(new URL("assets/" + f, koren), new URL("web/assets/" + f, koren));
writeFileSync(new URL("web/index.html", koren), h);
writeFileSync(new URL("web/data/obsah.json", koren), JSON.stringify({
  projekt: PROJEKT, tisnovaCisla: TISNOVA_CISLA, situace: SITUACE, zdroje: ZDROJE,
  zivotniCyklus: { stavy: ["DRAFT", "EXPERT_REVIEW", "APPROVED", "PUBLISHED", "REVIEW_DUE"],
    poznamka: "Obsah sestavený podle odborných zdrojů (zdroje výše), revize Sofie + GPT + Gemini 20. 12. 2026. Interně dál NOT_VERIFIED: bez schválení kvalifikovaným recenzentem, odborná a právní revize před veřejným vydáním nutná." },
}, null, 2) + "\n");
console.log("web sestaven:", h.length, "B, situací", SITUACE.length);
