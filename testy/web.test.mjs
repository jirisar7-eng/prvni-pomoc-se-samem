import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const web = readFileSync(new URL("../web/index.html", import.meta.url), "utf8");
const data = JSON.parse(readFileSync(new URL("../web/data/obsah.json", import.meta.url), "utf8"));

test("web: veřejná prezentace bez noindex, žádný service worker, manifest ani sledování", () => {
  assert.ok(!web.includes("noindex"));
  for (const zakaz of ["serviceWorker", 'rel="manifest"', "google-analytics", "gtag("])
    assert.ok(!web.includes(zakaz), zakaz);
});
test("web: 155 primárně, KPR první situace v datech", () => {
  assert.ok(web.indexOf("tel:155") < web.indexOf("tel:112"));
  assert.equal(data.situace.length, 20);
  assert.equal(data.situace[0].id, "kpr");
  assert.equal(data.tisnovaCisla[0].cislo, "155");
  assert.ok(!("revize" in data.projekt));
});
test("web: žádný offline/PIN/účet slib, jen localStorage se smazáním", () => {
  for (const zakaz of ["offline:true", "Krizová stránka (offline)", "i bez internetu. Řiďte",
                       "Účet rodiče", "Synthesis ID prepared"])
    assert.ok(!web.includes(zakaz), zakaz);
  assert.match(web, /localStorage/);
  assert.match(web, /clearAll/);
  assert.match(web, /cardDate/);
});
test("web: obrázky existují jako soubory", () => {
  for (const f of ["pomoc-hero.webp", "pomoc-telefon-scena.webp",
                   "pomoc-lekarnicka-scena.webp", "pomoc-senior-scena.webp"])
    assert.ok(existsSync(new URL("../web/assets/" + f, import.meta.url)), f);
});
test("web 0.11.0: veřejná prezentace, zdroje s odkazy, bez interních textů", () => {
  assert.ok(!/Lokální verze|Lokálna verzia|prototyp|NOT_VERIFIED|pro Jiřího ke schválení/.test(web));
  assert.match(web, /Verze webu 0\.11\.0/);
  assert.match(web, /og:title/);
  assert.match(web, /tatovacesta\.cz\/projekty/);
  assert.match(web, /obsah sestavený podle odborných zdrojů/);
  assert.match(web, /Zdroje odborných znalostí/);
  for (const u of ["erc.edu/media/i2vllpae/gl2025-12-faid-e.pdf",
    "resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines",
    "resuscitace.cz/ke-stazeni", "hzscr.gov.cz", "slovensko.sk",
    "nhs.uk/conditions/falls", "nhs.uk/conditions/blisters",
    "nhsinform.scot/tests-and-treatments/first-aid/stroke-first-aid"])
    assert.ok(web.includes(u), u);
  assert.ok(!web.includes("(NOT_VERIFIED)"));
  assert.equal(data.zdroje.length, 18);
  assert.equal(data.projekt.verze, "0.11.0");
  for (const k of ["Poslední obsahová revize: 20. 12. 2026",
    "Posledná obsahová revízia: 20. 12. 2026",
    "nejde o individuální zdravotnické doporučení ani o schválení odborným recenzentem",
    "nejde o individuálne zdravotnícke odporúčanie ani o schválenie odborným recenzentom",
    "V akutní situaci volejte 155 a řiďte se pokyny operátora",
    "V akútnej situácii volajte 155 a riaďte sa pokynmi operátora"])
    assert.ok(web.includes(k), k);
  assert.ok(!web.includes("řekne kód")); assert.ok(!web.includes("povie kód"));
});
test("revize: klíčové korekce GPT v obsahu CZ+SK", () => {
  const t = JSON.stringify(data.situace);
  for (const k of ["100–120", "5–6 cm", "lapavé dechy nejsou normální dýchání",
    "zotavovací polohy", "150–500 mg aspirinu", "FAST", "naposledy v pořádku",
    "turniket 5–7 cm nad ránu", "až 5 stlačení nadbřišku", "20 minut",
    "Puchýře nepropichujte", "druhé pero", "Antihistaminikum adrenalin nenahrazuje",
    "Nečekejte na naměření 40 °C", "15–20 g hroznového cukru", "Postup pro dospělého",
    "100–120", "zotavovacej polohy", "Postup pre dospelého"])
    assert.ok(t.includes(k), k);
  assert.ok(!t.includes("zraněnou část pokud možno zvedněte"));
});
test("web 0.11.0: stránka Mapa AED, oficiální odkazy a návod CZ+SK", () => {
  assert.match(web, /route==='aed'\?pageAed\(\)/);
  assert.match(web, /#\/aed/);
  for (const u of ["https://www.zachrankaapp.cz/cs/aed", "https://aed.155.sk/"])
    assert.ok(web.includes(u), u);
  for (const k of ["Mapa AED — kde je nejbližší defibrilátor",
    "Mapa AED — kde je najbližší defibrilátor",
    "podle dostupných informací poradí, kde je nejbližší AED",
    "sdělí dostupný způsob otevření", "sami neodcházejte na úkor stlačování",
    "podľa dostupných informácií poradí, kde je najbližšie AED",
    "sami neodchádzajte na úkor stláčania",
    "Skříňku otevřete", "Skrinku otvorte",
    "Elektrody nalepte na holý hrudník", "Elektródy nalepte na holý hrudník",
    "Při analýze a výboji se člověka nikdo nedotýká",
    "Pri analýze a výboji sa človeka nikto nedotýka",
    "Přístroj nevypínejte a elektrody nesundávejte",
    "Prístroj nevypínajte a elektródy nedávajte dole",
    "informativní charakter", "informatívny charakter",
    "skoro 6 000 přístrojů", "takmer 6 000 prístrojov"])
    assert.ok(web.includes(k), k);
  assert.equal(data.zdroje.length, 18);
  assert.ok(data.zdroje.some(z => z.url === "https://www.zachrankaapp.cz/cs/aed"));
  assert.ok(data.zdroje.some(z => z.url === "https://aed.155.sk/"));
  // navigace dál 6 položek
  assert.match(web, /nav:\[\["domov"/);
  assert.ok(!web.includes('["aed","Mapa AED"],["vice"'));
});

test("web 0.11.0: SK slovník je sourozenec CZ, přepnutí jazyka funguje", () => {
  // Regrese: sk bylo vnořené uvnitř cs, T.sk neexistovalo a setLang('sk') shodilo render.
  assert.ok(!web.includes('od miminek po seniory."]},\n},'), "cs nesmí pohltit sk");
  assert.match(web, /od miminek po seniory\."\]\},\nsk:\{title:"Prvá pomoc so Samom"/);
  assert.match(web, /if\(lang!=='cs'&&lang!=='sk'\)lang='cs'/);
  assert.match(web, /function setLang\(l\)\{if\(l!=='cs'&&l!=='sk'\)return;/);
  for (const k of ["Prvá pomoc so Samom", "Čo robiť teraz", "Krízová karta",
    "Mapa AED — kde je najbližší defibrilátor", "Verzia webu 0.11.0",
    "altHero:\"Sam, zlatý psík"])
    assert.ok(web.includes(k), k);
  // obě jazykové sady mají všech 6 položek menu
  assert.equal((web.match(/nav:\[\["domov"/g) || []).length, 2);
});

test("web 0.11.0: mobilní menu celé ve dvou řadách, bez vodorovného ořezu", () => {
  assert.ok(!web.includes("overflow-x:auto"), "menu se nesmí vodorovně posouvat");
  assert.match(web, /nav\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(web, /grid-template-areas:"logo" "tools" "nav"/);
  assert.match(web, /aria-label="Menu"/);
  assert.match(web, /id="langsk" aria-pressed=/);
});

test("web 0.11.0: vložený skript má platnou syntaxi", async () => {
  const { Script } = await import("node:vm");
  const js = web.match(/<script>([\s\S]*)<\/script>/)[1];
  assert.doesNotThrow(() => new Script(js));
});

test("web 0.11.0: kategorie podle věku na Domově i v Situacích, filtr", () => {
  for (const k of ["Miminka (0–1 rok)","Bábätká (0–1 rok)","Senioři a pečující","Seniori a opatrovatelia",
    "Podle věku","Podľa veku","#/situace/${c}","ageCards","catName"])
    assert.ok(web.includes(k), k);
  assert.match(web, /cats:\[\["vse"/);
  assert.match(web, /pageSituace\(arg\)/);
  assert.equal(data.situace.filter(s=>s.kategorie==="miminka").length,7);
  assert.equal(data.situace.filter(s=>s.kategorie==="deti").length,2);
  for (const u of ["gl2025-09-pls-e.pdf","how-to-resuscitate-a-child","how-to-stop-a-child-from-choking",
    "feverinchildren","safe-sleep-advice-for-babies","managing-anaphylaxis-in-children"])
    assert.ok(web.includes(u), u);
});
