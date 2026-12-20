import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KRIZOVA_KARTA, overKrizovouKartu, vytvorKrizovouKartu, ulozKrizovouKartu,
  nactiKrizovouKartu, smazKrizovouKartu, synchronizujKrizovouKartu, sdilejKrizovouKartu,
  exportujKrizovouKartuText } from "../src/krizova-karta.mjs";
import { vytvorStav, nacvic, prehledNacviku } from "../src/aplikace.mjs";
import { PROJEKT, SITUACE } from "../src/obsah.mjs";

const PLATNA = { vlastniJmeno: "Jana Nováková", blizkaOsobaJmeno: "Petr Novák",
  blizkaOsobaTelefon: "+420 777 123 456", leky: "Ráno tableta na tlak (vlastní text).",
  alergie: "Penicilin (vlastní text)." };
function fakeUloziste() { const m = new Map(); return {
  setItem: (k, v) => m.set(k, v), getItem: k => m.get(k) ?? null,
  removeItem: k => m.delete(k), _m: m }; }

test("krizová karta jen lokálně, synchronizace i sdílení off, revize NOT_VERIFIED", () => {
  assert.equal(KRIZOVA_KARTA.ulozeni, "pouze-v-tomto-zarizeni");
  assert.equal(KRIZOVA_KARTA.synchronizace, false);
  assert.equal(KRIZOVA_KARTA.sdileni, false);
  assert.equal(KRIZOVA_KARTA.revize, "NOT_VERIFIED");
  assert.match(KRIZOVA_KARTA.popis.cs, /jen v tomto zařízení/);
  assert.match(KRIZOVA_KARTA.popis.sk, /len v tomto zariadení/);
  const k = vytvorKrizovouKartu(PLATNA);
  assert.equal(k.synchronizace, false); assert.equal(k.sdileni, false);
});

test("validace: platná karta projde, prázdná a neúplný kontakt ne", () => {
  assert.equal(overKrizovouKartu(PLATNA).platna, true);
  assert.equal(overKrizovouKartu({}).platna, false);
  assert.equal(overKrizovouKartu({ blizkaOsobaJmeno: "Petr" }).platna, false);
  assert.equal(overKrizovouKartu({ blizkaOsobaTelefon: "777123456" }).platna, false);
  // jen léky/alergie bez kontaktu jsou v pořádku (volný text uživatele)
  assert.equal(overKrizovouKartu({ alergie: "Ořechy" }).platna, true);
  // chyby mají CZ i SK text
  for (const c of overKrizovouKartu({}).chyby) assert.ok(c.cs && c.sk);
});

test("validace: telefon, délky, neznámá pole a pokus o zapnutí synchronizace", () => {
  assert.equal(overKrizovouKartu({ ...PLATNA, blizkaOsobaTelefon: "123" }).platna, false);
  assert.equal(overKrizovouKartu({ ...PLATNA, blizkaOsobaTelefon: "zavolej mi" }).platna, false);
  assert.equal(overKrizovouKartu({ ...PLATNA, leky: "x".repeat(501) }).platna, false);
  assert.equal(overKrizovouKartu({ ...PLATNA, rodneCislo: "123" }).platna, false);
  assert.equal(overKrizovouKartu({ ...PLATNA, synchronizace: true }).platna, false);
  assert.equal(overKrizovouKartu({ ...PLATNA, sdileni: true }).platna, false);
  assert.throws(() => vytvorKrizovouKartu({}), /Neplatná krizová karta/);
});

test("uložení jen lokálně: ulož, načti, smaž; poškozená data = žádná karta", () => {
  const u = fakeUloziste();
  assert.equal(nactiKrizovouKartu(u), null);
  ulozKrizovouKartu(PLATNA, u);
  const k = nactiKrizovouKartu(u);
  assert.equal(k.blizkaOsobaJmeno, "Petr Novák"); assert.equal(k.synchronizace, false);
  smazKrizovouKartu(u); assert.equal(nactiKrizovouKartu(u), null);
  u.setItem("prvni-pomoc-se-samem:krizova-karta", "{rozbite");
  assert.equal(nactiKrizovouKartu(u), null);
  assert.throws(() => ulozKrizovouKartu({}, fakeUloziste()), /Neplatná/);
});

test("synchronizace a sdílení vždy odmítnuté, i s vědomou akcí", () => {
  assert.throws(() => synchronizujKrizovouKartu(PLATNA, { vedomaAkce: true }), /nesynchronizuje/);
  assert.throws(() => sdilejKrizovouKartu(PLATNA, { vedomaAkce: true }), /nesdílí/);
});

test("export k tisku jen po vědomé akci, CZ i SK, bez tvrzení o pomoci na cestě", () => {
  assert.throws(() => exportujKrizovouKartuText(PLATNA, "cs"), /vědomou akci/);
  assert.throws(() => exportujKrizovouKartuText(PLATNA, "cs", { vedomaAkce: false }), /vědomou akci/);
  const cs = exportujKrizovouKartuText(PLATNA, "cs", { vedomaAkce: true });
  assert.match(cs, /Osobní krizová karta/); assert.match(cs, /Petr Novák/);
  assert.match(cs, /\+420 777 123 456/); assert.match(cs, /Penicilin/);
  assert.match(cs, /není to zdravotnický záznam/); assert.match(cs, /volejte 155/);
  const sk = exportujKrizovouKartuText(PLATNA, "sk", { vedomaAkce: true });
  assert.match(sk, /Osobná krízová karta/); assert.match(sk, /Blízka osoba/);
  assert.match(sk, /volajte 155/);
  for (const t of [cs, sk])
    for (const zakaz of ["už jedou", "pomoc je na cestě", "pomoc jede"])
      assert.ok(!t.toLowerCase().includes(zakaz), zakaz);
  assert.throws(() => exportujKrizovouKartuText({}, "cs", { vedomaAkce: true }), /Neplatná/);
  assert.throws(() => exportujKrizovouKartuText(PLATNA, "de", { vedomaAkce: true }), /Neznámý jazyk/);
});

test("modul krizové karty neobsahuje žádné síťové volání", () => {
  const zdroj = readFileSync(new URL("../src/krizova-karta.mjs", import.meta.url), "utf8");
  for (const zakaz of ["fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "http://", "https://"])
    assert.ok(!zdroj.includes(zakaz), zakaz);
});

test("přehled nácviku: nenacvičené situace CZ+SK, po nácviku ubývají", () => {
  const p0 = prehledNacviku(vytvorStav());
  assert.equal(p0.celkem, 11); assert.equal(p0.nacvicenoPocet, 0);
  assert.equal(p0.nenacvicenoPocet, 11); assert.equal(p0.vseNacviceno, false);
  for (const s of p0.nenacvicene) assert.ok(s.nazev.cs && s.nazev.sk, s.id);
  let stav = nacvic(vytvorStav(), "mrtvice", 1).stav;
  stav = nacvic(stav, "bezvedomi", 0).stav;
  const p = prehledNacviku(stav);
  assert.equal(p.nacvicenoPocet, 2); assert.equal(p.nenacvicenoPocet, 9);
  assert.ok(!p.nenacvicene.some(s => s.id === "mrtvice" || s.id === "bezvedomi"));
  assert.deepEqual(p.nacvicene.map(s => s.id).sort(), ["bezvedomi", "mrtvice"]);
  // všechny situace nacvičené
  for (const s of SITUACE) stav = nacvic(stav, s.id, s.nacvik.spravna).stav;
  const hotovo = prehledNacviku(stav);
  assert.equal(hotovo.vseNacviceno, true); assert.equal(hotovo.nenacvicene.length, 0);
});

test("verze 0.6.1 konzistentní: obsah, stav, package, Control prepared/hidden/off", () => {
  assert.equal(PROJEKT.verze, "0.6.1"); assert.equal(vytvorStav().verze, "0.6.1");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.version, "0.6.1");
  const c = JSON.parse(readFileSync(new URL("../control-registrace.json", import.meta.url), "utf8"));
  assert.equal(c.verze, "0.6.1"); assert.equal(c.stav, "prepared");
  assert.equal(c.rozcestnik.viditelnost, "hidden");
  assert.ok(Object.values(c.prepinace).every(v => v === false));
  assert.equal(c.prepinace.krizovaKartaSdileni, false);
  assert.ok(!("synthesisId" in c));
});
