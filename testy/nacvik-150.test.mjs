import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SITUACE } from "../src/obsah.mjs";
import { OTAZKY } from "../src/otazky.mjs";
const web = readFileSync(new URL("../web/index.html", import.meta.url), "utf8");
const data = JSON.parse(readFileSync(new URL("../web/data/obsah.json", import.meta.url), "utf8"));

test("banka: přesně 186 otázek, rozložených do 20 situací", () => {
  assert.equal(OTAZKY.length, 186);
  assert.equal(data.otazky.length, 186);
  const pocty = {};
  for (const q of OTAZKY) pocty[q.situace] = (pocty[q.situace] || 0) + 1;
  assert.deepEqual(Object.keys(pocty).sort(), SITUACE.map(s => s.id).sort());
  for (const s of SITUACE) assert.ok(pocty[s.id] >= (s.kategorie==="miminka"||s.kategorie==="deti" ? 4 : 13), s.id);
});

test("banka: každá 3 odpovědi, právě 1 správná, žádné duplicity textu", () => {
  assert.equal(new Set(OTAZKY.map(q => q.id)).size, 186);
  assert.equal(new Set(OTAZKY.map(q => q.otazka.cs)).size, 186);
  assert.equal(new Set(OTAZKY.map(q => q.otazka.sk)).size, 186);
  for (const q of OTAZKY) {
    assert.equal(q.odpovedi.length, 3, q.id);
    assert.ok(Number.isInteger(q.spravna) && q.spravna >= 0 && q.spravna < 3, q.id);
    assert.equal(new Set(q.odpovedi.map(a => a.cs)).size, 3, q.id);
    assert.equal(new Set(q.odpovedi.map(a => a.sk)).size, 3, q.id);
    assert.ok(q.otazka.cs.endsWith("?") && q.otazka.sk.endsWith("?"), q.id);
    assert.ok(q.vysvetleni.cs.length > 10 && q.vysvetleni.sk.length > 10, q.id);
  }
  // správná odpověď není pořád na stejném místě
  for (const i of [0, 1, 2]) assert.ok(OTAZKY.filter(q => q.spravna === i).length >= 30);
});

test("banka: správné odpovědi přepočítané z kroků situací", () => {
  // podkladText musí přesně odpovídat kroku (nebo kdyVolat) dané situace
  for (const q of OTAZKY) {
    const s = SITUACE.find(v => v.id === q.situace);
    const podklad = q.podkladKrok < 0 ? s.kdyVolat : s.kroky[q.podkladKrok];
    assert.ok(podklad, q.id);
    assert.equal(q.podkladText.cs, podklad.cs, q.id);
    assert.equal(q.podkladText.sk, podklad.sk, q.id);
  }
  // klíčová slova správné odpovědi musí sedět s podkladem kroku
  const klice = [
    ["kpr", 1, "155"], ["kpr", 2, "100"], ["bezvedomi", 3, "bok"],
    ["infarkt", 2, "aspirin"], ["mrtvice", 1, "155"], ["mrtvice", 2, "jíst"],
    ["krvaceni", 0, "tlačím"], ["krvaceni", 2, "škrtidlo"],
    ["duseni", 0, "kašle"], ["popaleni", 0, "20 minut"],
    ["pad", 1, "nezvedám"], ["alergie", 1, "stehna"],
    ["prehra-ti", 0, "155"], ["nizky-cukr", 0, "cukr"],
    ["kpr-miminka", 1, "5 úvodních vdechů"], ["kpr-miminka", 2, "4 cm"],
    ["duseni-miminka", 2, "břicho nikdy"], ["horecka-miminka", 0, "lékaře"],
    ["bezpecny-spanek-miminka", 0, "zádech"], ["kpr-dite", 2, "5 cm"],
    ["duseni-dite", 2, "pupek"],
  ];
  for (const [sit, krok, slovo] of klice) {
    const qs = OTAZKY.filter(q => q.situace === sit && q.podkladKrok === krok);
    assert.ok(qs.length > 0, sit + krok);
    for (const q of qs)
      assert.ok(q.odpovedi[q.spravna].cs.toLowerCase().includes(slovo.toLowerCase()), q.id);
  }
});

test("banka: prostý jazyk bez odborných výrazů bez vysvětlení", () => {
  const text = OTAZKY.map(q => q.otazka.cs + " " + q.odpovedi.map(a => a.cs).join(" ")).join(" ");
  for (const zakaz of ["trauma", "FAST", "autoinjektor", "turniket", "diabetik",
                       "resuscitace", "nadbřišku", "antihistaminikum"])
    assert.ok(!text.toLowerCase().includes(zakaz.toLowerCase()), zakaz);
});

test("nácvik 0.11.0: kolo bez opakování, čítač, auto-další, dokončení", () => {
  // 11 různých situací z 20, náhodný výběr i pořadí
  assert.match(web, /SITUACE\.map\(s=>\{const qs=OTAZKY\.filter\(q=>q\.situace===s\.id\)/);
  assert.match(web, /slice\(0,prvni\?10:11\)/);
  assert.match(web, /Math\.random\(\)\*qs\.length/);
  assert.match(web, /quizOrder=quizShuffle\(vybrane\)/);
  // čítač otázky i pokrok zvlášť
  assert.match(web, /qOf:"Otázka"/);
  assert.match(web, /quizPos\+1/);
  assert.match(web, /done:"Nacvičeno situací"/);
  // po správné odpovědi pochvala a automatický posun na další
  assert.match(web, /quizTimer=setTimeout\(\(\)=>\{quizPos\+\+;quizLocked=false;render\(\);quizScroll\(\)\},1800\)/);
  assert.match(web, /nextAuto:"Hned vám ukážu další otázku…"/);
  // po špatné vysvětlení a možnost zkusit znovu (špatná se zakáže)
  assert.match(web, /b\.disabled=true/);
  assert.match(web, /x\.again/);
  // dokončovací obrazovka a nové kolo
  assert.match(web, /quizPos>=celkem/);
  assert.match(web, /finishH:"Hotovo, prošli jste celé kolo"/);
  assert.match(web, /function quizRestart\(\)/);
  // staré opakování modulo a tlačítko Další situace jsou pryč
  assert.ok(!web.includes("quizIdx"));
  assert.ok(!web.includes("quizNext"));
  assert.ok(!web.includes("Další situace"));
  assert.match(web, /Verze webu 0\.11\.0/);
  assert.match(web, /Verzia webu 0\.11\.0/);
});
