import { test } from "node:test"; import assert from "node:assert/strict";
import { vytvorStav, nacvic, pokrok, nacti } from "../src/aplikace.mjs";
import { PROJEKT, SITUACE } from "../src/obsah.mjs";
const ul = v => ({ getItem: () => v, setItem() {} });
test("audit P5: neplatná volba se nezapočítá jako nácvik", () => {
  assert.throws(() => nacvic(vytvorStav(), "bezvedomi", 99), /Neplatná volba/);
  assert.throws(() => nacvic(vytvorStav(), "bezvedomi", "0"), /Neplatná volba/);
  assert.equal(pokrok({ ...vytvorStav(), nacviceno: { x: {}, y: {} } }).nacviceno, 0);
});
test("audit P5: poškozený stav neshodí aplikaci, obsah dál NOT_VERIFIED", () => {
  assert.equal(nacti(ul("{broken")).krizovyRezim, null);
  assert.equal(nacti(ul(JSON.stringify({ krizovyRezim: { situace: "xxx" } }))).krizovyRezim, null);
  assert.equal(PROJEKT.revize.stav, "NOT_VERIFIED");
  const text = JSON.stringify(SITUACE);
  assert.ok(!text.includes("příjezdu pomoci") && !text.includes("príchodu pomoci"));
});
