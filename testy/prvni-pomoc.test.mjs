import { test } from "node:test"; import assert from "node:assert/strict";
import { PROJEKT, SITUACE, TISNOVA_CISLA } from "../src/obsah.mjs";
import { vytvorStav, nacvic, aktivujKrizovyRezim, ukonciKrizovyRezim, pokrok } from "../src/aplikace.mjs";
import { KATEGORIE_RODICU, vyzadujePin, UCET_RODICE } from "../src/rodice.mjs";
import { readFileSync } from "node:fs";
test("10 situací, každá CZ+SK kroky, kdy volat, nácvik",()=>{ assert.equal(SITUACE.length,10);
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
test("tísňová čísla obsahují 112 a 155",()=>{ const c=TISNOVA_CISLA.map(x=>x.cislo);
  assert.ok(c.includes("112")&&c.includes("155")); });
test("krizový režim offline s kroky a čísly, jde ukončit",()=>{
  let s=aktivujKrizovyRezim(vytvorStav(),"bezvedomi");
  assert.equal(s.krizovyRezim.offline,true); assert.ok(s.krizovyRezim.cisla.includes("112"));
  assert.ok(s.krizovyRezim.kroky.length>=3);
  s=ukonciKrizovyRezim(s); assert.equal(s.krizovyRezim,null); });
test("nácvik bez časového limitu, pokrok",()=>{ const s0=vytvorStav();
  assert.equal(s0.casovyLimit,null); assert.equal(s0.velikostPisma,"velke");
  const r=nacvic(s0,"mrtvice",1); assert.equal(r.spravne,true);
  assert.equal(pokrok(r.stav).celkem,10); });
test("rodičovská sekce 5 kategorií, aktualizace bez PINu, účet prepared off",()=>{
  assert.equal(KATEGORIE_RODICU.length,5); assert.equal(vyzadujePin("aktualizace"),false);
  assert.equal(UCET_RODICE.zapnuto,false); });
test("Control prepared/hidden/off",()=>{ const c=JSON.parse(
  readFileSync(new URL("../control-registrace.json",import.meta.url),"utf8"));
  assert.equal(c.stav,"prepared"); assert.equal(c.rozcestnik.viditelnost,"hidden");
  assert.ok(Object.values(c.prepinace).every(v=>v===false)); });
