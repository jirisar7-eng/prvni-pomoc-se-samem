import { test } from "node:test"; import assert from "node:assert/strict";
import { PROJEKT, SITUACE, TISNOVA_CISLA } from "../src/obsah.mjs";
import { vytvorStav, nacvic, aktivujKrizovyRezim, ukonciKrizovyRezim, pokrok } from "../src/aplikace.mjs";
import { readFileSync } from "node:fs";
test("20 situací ve 4 kategoriích, každá CZ+SK kroky, kdy volat, nácvik",()=>{ assert.equal(SITUACE.length,20);
  assert.deepEqual([...new Set(SITUACE.map(s=>s.kategorie))].sort(),["deti","dospeli","miminka","seniori"]);
  assert.equal(SITUACE.filter(s=>s.kategorie==="miminka").length,7);
  assert.equal(SITUACE.filter(s=>s.kategorie==="deti").length,2);
  for(const s of SITUACE){ assert.ok(s.nazev.cs&&s.nazev.sk&&s.kdyVolat.cs&&s.kdyVolat.sk,s.id);
    assert.ok(s.kroky.length>=3,s.id);
    for(const k of s.kroky) assert.ok(k.cs&&k.sk,s.id);
    assert.ok(s.nacvik.odpovedi.length<=3,s.id);
    assert.ok(s.nacvik.spravna>=0&&s.nacvik.spravna<s.nacvik.odpovedi.length,s.id); }});
test("revize pravdivě NOT_VERIFIED, odborná i právní nutná",()=>{
  assert.equal(PROJEKT.revize.stav,"NOT_VERIFIED");
  assert.match(PROJEKT.revize.cs,/odborn/); assert.match(PROJEKT.revize.cs,/právní/); });
test("nikdy netvrdíme, že pomoc jede / je na cestě",()=>{
  const text=JSON.stringify(SITUACE)+JSON.stringify(PROJEKT);
  for(const zakaz of ["už jedou","uz jedu","pomoc je na cestě","pomoc jede","záchranka jede"])
    assert.ok(!text.toLowerCase().includes(zakaz),zakaz); });
test("155 primárně, 112 alternativa",()=>{ const c=TISNOVA_CISLA.map(x=>x.cislo);
  assert.equal(c[0],"155"); assert.ok(c.includes("112"));
  assert.equal(SITUACE[0].id,"kpr");
  const text=JSON.stringify(SITUACE);
  assert.ok(!/Volejte 112(?! \(alternativně)/.test(text)); assert.ok(!/Volajte 112(?! \(alternatívne)/.test(text)); });
test("krizový rozcestník webu bez offline slibu, 155 první, jde ukončit",()=>{
  let s=aktivujKrizovyRezim(vytvorStav(),"kpr");
  assert.equal(s.krizovyRezim.rezim,"web"); assert.ok(!("offline" in s.krizovyRezim));
  assert.equal(s.krizovyRezim.cisla[0],"155"); assert.ok(s.krizovyRezim.cisla.includes("112"));
  assert.ok(s.krizovyRezim.kroky.length>=3);
  s=ukonciKrizovyRezim(s); assert.equal(s.krizovyRezim,null); });
test("nácvik bez časového limitu, pokrok",()=>{ const s0=vytvorStav();
  assert.equal(s0.casovyLimit,null); assert.equal(s0.velikostPisma,"velke");
  const r=nacvic(s0,"mrtvice",SITUACE.find(s=>s.id==="mrtvice").nacvik.spravna); assert.equal(r.spravne,true);
  assert.equal(pokrok(r.stav).celkem,20); });
test("trvale bez účtu a PINu: registrace nemá synthesisId ani registraci",()=>{ const c=JSON.parse(
  readFileSync(new URL("../control-registrace.json",import.meta.url),"utf8"));
  assert.ok(!("synthesisId" in c));
  for(const k of ["verejnaRegistrace","synthesisIdPrihlaseni","synchronizace"])
    assert.ok(!(k in c.prepinace),k); });
test("Control prepared/visible/off (veřejná prezentace 0.11.0)",()=>{ const c=JSON.parse(
  readFileSync(new URL("../control-registrace.json",import.meta.url),"utf8"));
  assert.equal(c.stav,"prepared"); assert.equal(c.rozcestnik.viditelnost,"visible");
  assert.ok(Object.values(c.prepinace).every(v=>v===false)); });

test("0.11.0 miminka a děti: klíčové postupy a zdroje",()=>{
  const t=JSON.stringify(SITUACE);
  for(const k of ["5 úvodních vdechů","dvěma palci kolem hrudníku asi 4 cm","5 úderů patou dlaně mezi lopatky",
    "Nikdy nedělejte stlačení nadbřišku","do 3 měsíců při 38 °C","Bezpečný spánek miminka","na záda",
    "jednou nebo oběma rukama asi 5 cm","5 stlačení nadbřišku","5 úvodných vdychov","dvoma palcami okolo hrudníka asi 4 cm"])
    assert.ok(t.includes(k),k);
  for(const id of ["kpr-miminka","duseni-miminka","horecka-miminka","pad-miminka","popalenina-miminka","alergie-miminka","bezpecny-spanek-miminka","kpr-dite","duseni-dite"]){
    const s=SITUACE.find(v=>v.id===id); assert.ok(s,id); assert.ok(s.zdroje.length>=1,id);
    assert.ok(s.zdroje.every(u=>u.startsWith("https://")),id); }
});
