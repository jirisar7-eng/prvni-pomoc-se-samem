import { test } from 'node:test';
import assert from 'node:assert/strict';
import { doporucDalsiNacvik } from '../src/opakovaci-plan.mjs';
import { vytvorStav, nacvic } from '../src/aplikace.mjs';
import { SITUACE } from '../src/obsah.mjs';

test('plan: nejdriv nenacvicena situace, CZ+SK, bez limitu', () => {
  const d = doporucDalsiNacvik(vytvorStav());
  assert.equal(d.situaceId, SITUACE[0].id); assert.equal(d.duvod, 'nova');
  assert.equal(d.casovyLimit, null); assert.match(d.pravidlo, /155/);
  assert.match(doporucDalsiNacvik(vytvorStav(), 'sk').pravidlo, /155/);
});
test('plan: chybna se opakuje az po vsech novych, pak vse hotovo', () => {
  let stav = vytvorStav();
  for (const s of SITUACE) stav = nacvic(stav, s.id, s.nacvik.spravna).stav;
  assert.equal(doporucDalsiNacvik(stav).duvod, 'vseHotovo');
  const spatna = (SITUACE[1].nacvik.spravna + 1) % SITUACE[1].nacvik.odpovedi.length;
  stav = nacvic(stav, SITUACE[1].id, spatna).stav;
  const d = doporucDalsiNacvik(stav);
  assert.equal(d.duvod, 'opakovani'); assert.equal(d.situaceId, SITUACE[1].id);
  assert.throws(() => doporucDalsiNacvik(stav, 'de'));
});
