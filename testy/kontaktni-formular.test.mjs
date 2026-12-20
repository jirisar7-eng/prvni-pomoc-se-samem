import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const web = readFileSync(new URL("../web/index.html", import.meta.url), "utf8");

test("kontakt 0.11.0: formulář CZ+SK v sekci Kontakt a podpora (#/vice, kotva contact)", () => {
  assert.match(web, /<h2 id="contact">\$\{x\.contactH\}<\/h2>/);
  assert.match(web, /\$\{contactForm\(\)\}/);
  for (const k of [
    // CZ
    "Jméno (nepovinné)", "E-mail pro odpověď (nepovinný)", "Vaše zpráva",
    "3 až 1500 znaků", "Souhlasím se zpracováním uvedených údajů pro vyřízení zprávy.",
    "Odeslat zprávu", "Odesílám…", "Neposílejte zdravotní údaje ani zprávy o nouzi.",
    "v nouzi volejte <b>155</b>", "Děkujeme, zpráva byla odeslaná.", "Číslo vaší zprávy",
    "Zprávu se nepodařilo odeslat", "text vám ve formuláři zůstal",
    "Zpráva musí mít 3 až 1500 znaků.", "Bez souhlasu se zpracováním údajů",
    // SK
    "Meno (nepovinné)", "E-mail na odpoveď (nepovinný)", "Vaša správa",
    "3 až 1500 znakov", "Súhlasím so spracovaním uvedených údajov na vybavenie správy.",
    "Odoslať správu", "Odosielam…", "Neposielajte zdravotné údaje ani správy o núdzi.",
    "v núdzi volajte <b>155</b>", "Ďakujeme, správa bola odoslaná.", "Číslo vašej správy",
    "Správu sa nepodarilo odoslať", "text vám vo formulári zostal",
    "Správa musí mať 3 až 1500 znakov.", "Bez súhlasu so spracovaním údajov",
  ]) assert.ok(web.includes(k), k);
  // soukromí pravdivě říká, že formulář jako jediný odesílá, a jen po souhlasu
  assert.ok(web.includes("Jediné, čo web odosiela, je správa z kontaktného formulára"));
  assert.ok(web.includes("Jediné, co web odesílá, je zpráva z kontaktního formuláře"));
});

test("kontakt 0.11.0: pole, labely, souhlas, honeypot, velká tlačítka", () => {
  for (const k of [
    '<label for="c-name">', '<label for="c-email">', '<label for="c-msg">',
    'id="c-name" name="name" autocomplete="name"',
    'type="email" id="c-email" name="email" autocomplete="email"',
    'id="c-msg" name="message" required minlength="3" maxlength="1500"',
    'aria-describedby="c-msg-hint c-count"',
    '<label class="consent" for="c-consent"><input type="checkbox" id="c-consent" required',
    // honeypot: skrytý, mimo tab pořadí, skrytý i čtečkám
    '<div class="hp" aria-hidden="true">',
    'id="c-web" name="web" tabindex="-1" autocomplete="off"',
    'role="status" aria-live="polite"',
    'onsubmit="return sendContact(event)"',
    // počítadlo znaků: uzavřený řetězec v inline handleru (regrese syntaxe)
    "this.value.trim().length+' / 1500 ${x.cChars}'\"",
  ]) assert.ok(web.includes(k), k);
  assert.match(web, /\.hp\{position:absolute;left:-9999px/);
  assert.match(web, /\.contact-form \.btn\{min-height:56px/);
  assert.match(web, /\.consent\{[^}]*min-height:56px/);
  assert.match(web, /\.contact-form input\[type=text\],\.contact-form input\[type=email\]\{min-height:56px/);
});

test("kontakt 0.11.0: jediné síťové volání webu je ticket do fronty Sofie", () => {
  assert.equal((web.match(/fetch\(/g) || []).length, 1, "právě jeden fetch");
  assert.ok(web.includes(
    "fetch('https://tatovacesta.cz/api/sofie-chat/questions',{method:'POST',"));
  assert.ok(web.includes("headers:{'Content-Type':'application/json'}"));
  assert.ok(web.includes("currentRoute:'/pomoc-kontakt'"));
  assert.ok(web.includes("'[První pomoc se Samem — ticket]'"));
  for (const zakaz of ["XMLHttpRequest", "WebSocket", "sendBeacon"])
    assert.ok(!web.includes(zakaz), zakaz);
});

// --- funkční testy sendContact se stubovaným DOM a fetch (nic se neodesílá) ---
const segment = web.slice(web.indexOf("// Kontaktní formulář"),
  web.indexOf("function pageVice()"));
assert.ok(segment.includes("async function sendContact"), "segment formuláře nalezen");
const slovnik = (langIdx) => {
  const d = {};
  for (const k of ["cOk", "cTicket", "cErr", "cErrShort", "cErrConsent",
                   "cErrEmail", "cSend", "cSending", "cChars"])
    d[k] = [...web.matchAll(new RegExp(k + ':"([^"]*)"', "g"))][langIdx][1];
  return d;
};
const DICT = { cs: slovnik(0), sk: slovnik(1) };

function prostredi({ lang = "cs", pole = {}, fetchImpl }) {
  const f = {
    "c-name": { value: pole.name ?? "" },
    "c-email": { value: pole.email ?? "" },
    "c-msg": { value: pole.msg ?? "Našel jsem nejasný krok u popálení." },
    "c-web": { value: pole.web ?? "" },
    "c-consent": { checked: pole.consent ?? true },
    "c-send": { disabled: false, textContent: DICT[lang].cSend },
    "c-status": { className: "form-status", textContent: "" },
    "c-count": { textContent: "" },
    "contact-form": { resetCalled: false,
      reset() { this.resetCalled = true;
        for (const id of ["c-name", "c-email", "c-msg", "c-web"]) f[id].value = "";
        f["c-consent"].checked = false; } },
  };
  for (const v of Object.values(f)) v.focus = () => {};
  const ctx = {
    lang, console,
    t: () => DICT[ctx.lang],
    esc: s => String(s ?? "").replace(/[&<>"]/g,
      c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])),
    document: { getElementById: id => f[id] },
    fetch: fetchImpl,
  };
  vm.createContext(ctx);
  vm.runInContext(segment, ctx);
  return { ctx, f, odesli: () => ctx.sendContact({ preventDefault() {} }) };
}

test("kontakt: úspěch až po odpovědi serveru, potvrzení s číslem ticketu, formulář vyčištěný", async () => {
  let volani = null;
  const { f, odesli } = prostredi({
    pole: { name: "Jana", email: "jana@example.cz" },
    fetchImpl: async (url, opt) => { volani = { url, opt };
      return { ok: true, status: 202, json: async () => ({ id: 42, pollToken: "x", status: "queued" }) }; },
  });
  await odesli();
  assert.equal(volani.url, "https://tatovacesta.cz/api/sofie-chat/questions");
  assert.equal(volani.opt.method, "POST");
  const telo = JSON.parse(volani.opt.body);
  assert.deepEqual(Object.keys(telo).sort(), ["currentRoute", "message"]);
  assert.equal(telo.currentRoute, "/pomoc-kontakt");
  assert.equal(telo.message,
    "[První pomoc se Samem — ticket]\nJméno: Jana\nE-mail: jana@example.cz\n\nNašel jsem nejasný krok u popálení.");
  assert.equal(f["c-status"].className, "form-status show ok");
  assert.ok(f["c-status"].textContent.includes("Děkujeme, zpráva byla odeslaná."));
  assert.ok(f["c-status"].textContent.includes("Číslo vaší zprávy: 42."));
  assert.equal(f["contact-form"].resetCalled, true);
  assert.equal(f["c-msg"].value, "");
  assert.equal(f["c-send"].disabled, false);
});

test("kontakt: bez jména a e-mailu ticket obsahuje jen hlavičku a text", async () => {
  let telo = null;
  const { odesli } = prostredi({
    fetchImpl: async (url, opt) => { telo = JSON.parse(opt.body);
      return { ok: true, status: 202, json: async () => ({ id: "abc-1" }) }; },
  });
  await odesli();
  assert.equal(telo.message,
    "[První pomoc se Samem — ticket]\n\nNašel jsem nejasný krok u popálení.");
});

test("kontakt: chyba sítě (i CORS) pravdivě ukáže chybu CZ i SK a text zůstane", async () => {
  for (const [lang, ocekavana] of [["cs", "Zprávu se nepodařilo odeslat"],
                                    ["sk", "Správu sa nepodarilo odoslať"]]) {
    const { f, odesli } = prostredi({ lang,
      fetchImpl: async () => { throw new TypeError("Failed to fetch"); } });
    await odesli();
    assert.equal(f["c-status"].className, "form-status show no", lang);
    assert.ok(f["c-status"].textContent.includes(ocekavana), lang);
    assert.ok(!f["c-status"].textContent.includes(DICT[lang].cOk), lang);
    assert.equal(f["contact-form"].resetCalled, false, lang);
    assert.equal(f["c-msg"].value, "Našel jsem nejasný krok u popálení.", lang);
    assert.equal(f["c-send"].disabled, false, lang);
    assert.equal(f["c-send"].textContent, DICT[lang].cSend, lang);
  }
});

test("kontakt: chyba serveru i odpověď bez čísla ticketu nejsou úspěch", async () => {
  for (const odpoved of [
    { ok: false, status: 500, json: async () => ({}) },
    { ok: true, status: 202, json: async () => ({ status: "queued" }) },
    { ok: true, status: 202, json: async () => { throw new Error("ne-json"); } },
  ]) {
    const { f, odesli } = prostredi({ fetchImpl: async () => odpoved });
    await odesli();
    assert.equal(f["c-status"].className, "form-status show no");
    assert.equal(f["contact-form"].resetCalled, false);
    assert.ok(f["c-msg"].value.length > 0);
  }
});

test("kontakt: validace — krátká/dlouhá zpráva, chybějící souhlas, špatný e-mail, honeypot; nic se neodešle", async () => {
  const pripady = [
    [{ msg: "ab" }, "Zpráva musí mít 3 až 1500 znaků."],
    [{ msg: "x".repeat(1501) }, "Zpráva musí mít 3 až 1500 znaků."],
    [{ consent: false }, "Bez souhlasu se zpracováním údajů"],
    [{ email: "neni-email" }, "E-mail nevypadá správně."],
    [{ web: "http://spam.example" }, "Zprávu se nepodařilo odeslat"],
  ];
  for (const [pole, ocekavana] of pripady) {
    let volano = false;
    const { f, odesli } = prostredi({ pole,
      fetchImpl: async () => { volano = true; throw new Error("nemá se volat"); } });
    await odesli();
    assert.equal(volano, false, JSON.stringify(pole).slice(0, 60));
    assert.equal(f["c-status"].className, "form-status show no");
    assert.ok(f["c-status"].textContent.includes(ocekavana), ocekavana);
    assert.equal(f["contact-form"].resetCalled, false);
  }
});
