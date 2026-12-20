// Osobní krizová karta — POUZE lokálně v tomto zařízení (0.2.0).
// Kontakt na blízkou osobu a volný text uživatele o lécích a alergiích.
// Karta se nikam neposílá, nesynchronizuje ani nesdílí: žádná síťová volání,
// synchronizace i sdílení jsou v této verzi vždy odmítnuté (přepínač off).
// Textový export k tisku vzniká jen po vědomé akci uživatele.
// Obsah karty píše uživatel sám; aplikace žádná zdravotnická tvrzení nepřidává
// a karta není zdravotnický záznam. Obsah projektu dál NOT_VERIFIED.
// Nikdy netvrdíme, že je pomoc na cestě — to ví jen operátor tísňové linky.
export const KRIZOVA_KARTA = {
  ulozeni: "pouze-v-tomto-zarizeni",
  synchronizace: false,
  sdileni: false,
  revize: "NOT_VERIFIED",
  popis: {
    cs: "Karta zůstává jen v tomto zařízení. Nic se neposílá ani nesynchronizuje. Léky a alergie píšete vlastními slovy; karta není zdravotnický záznam.",
    sk: "Karta zostáva len v tomto zariadení. Nič sa neposiela ani nesynchronizuje. Lieky a alergie píšete vlastnými slovami; karta nie je zdravotnícky záznam.",
  },
};
const KLIC = "prvni-pomoc-se-samem:krizova-karta";
const POLE = ["vlastniJmeno", "blizkaOsobaJmeno", "blizkaOsobaTelefon", "leky", "alergie"];
const LIMIT = { vlastniJmeno: 80, blizkaOsobaJmeno: 80, blizkaOsobaTelefon: 24, leky: 500, alergie: 500 };

function cistyText(hodnota) {
  if (typeof hodnota !== "string") return "";
  return hodnota.replace(/\r\n?/g, "\n").split("\n").map(r => r.trim()).join("\n").trim();
}
export function normalizujKrizovouKartu(vstup = {}) {
  const karta = {};
  for (const pole of POLE) karta[pole] = cistyText(vstup[pole]);
  return karta;
}
const CHYBY = {
  neznamaPole: { cs: "Karta obsahuje neznámá pole.", sk: "Karta obsahuje neznáme polia." },
  prazdna: { cs: "Karta je prázdná — vyplňte aspoň jeden údaj.", sk: "Karta je prázdna — vyplňte aspoň jeden údaj." },
  kratkeJmeno: { cs: "Jméno je příliš krátké.", sk: "Meno je príliš krátke." },
  dlouhe: { cs: "Text je příliš dlouhý.", sk: "Text je príliš dlhý." },
  ridiciZnaky: { cs: "Text obsahuje nepovolené znaky.", sk: "Text obsahuje nepovolené znaky." },
  kontaktNeuplny: { cs: "U blízké osoby vyplňte jméno i telefon.", sk: "Pri blízkej osobe vyplňte meno aj telefón." },
  telefon: { cs: "Telefon musí mít 9 až 15 číslic (může začínat +).", sk: "Telefón musí mať 9 až 15 číslic (môže začínať +)." },
};
function chyba(pole, druh) { return { pole, ...CHYBY[druh] }; }

export function overKrizovouKartu(vstup = {}) {
  const chyby = [];
  for (const klic of Object.keys(vstup ?? {})) {
    if (POLE.includes(klic)) continue;
    // Meta z uložené karty je přípustná jen v bezpečné podobě (jen lokálně).
    if (klic === "ulozeni" && vstup.ulozeni === KRIZOVA_KARTA.ulozeni) continue;
    if ((klic === "synchronizace" || klic === "sdileni") && vstup[klic] === false) continue;
    chyby.push(chyba(klic, "neznamaPole"));
  }
  const karta = normalizujKrizovouKartu(vstup ?? {});
  if (POLE.every(p => karta[p] === "")) chyby.push(chyba("karta", "prazdna"));
  for (const pole of POLE) {
    const v = karta[pole];
    if (v.length > LIMIT[pole]) chyby.push(chyba(pole, "dlouhe"));
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v)) chyby.push(chyba(pole, "ridiciZnaky"));
  }
  for (const pole of ["vlastniJmeno", "blizkaOsobaJmeno"])
    if (karta[pole] !== "" && karta[pole].length < 2) chyby.push(chyba(pole, "kratkeJmeno"));
  const maJmeno = karta.blizkaOsobaJmeno !== "", maTelefon = karta.blizkaOsobaTelefon !== "";
  if (maJmeno !== maTelefon) chyby.push(chyba("blizkaOsoba", "kontaktNeuplny"));
  if (maTelefon) {
    const cislice = karta.blizkaOsobaTelefon.replace(/\D/g, "");
    if (!/^\+?[0-9\s()/-]+$/.test(karta.blizkaOsobaTelefon) || cislice.length < 9 || cislice.length > 15)
      chyby.push(chyba("blizkaOsobaTelefon", "telefon"));
  }
  return { platna: chyby.length === 0, chyby, karta };
}
export function vytvorKrizovouKartu(vstup = {}) {
  const { platna, chyby, karta } = overKrizovouKartu(vstup);
  if (!platna) throw new Error("Neplatná krizová karta: " + chyby.map(c => c.cs).join(" "));
  return { ...karta, ulozeni: KRIZOVA_KARTA.ulozeni, synchronizace: false, sdileni: false };
}
// Uložení jen do lokálního úložiště zařízení (injektované, např. localStorage).
export function ulozKrizovouKartu(karta, uloziste) {
  const overena = vytvorKrizovouKartu(karta);
  uloziste.setItem(KLIC, JSON.stringify(overena));
  return overena;
}
export function nactiKrizovouKartu(uloziste) {
  const s = uloziste.getItem(KLIC);
  if (!s) return null;
  try {
    const { platna, karta } = overKrizovouKartu(JSON.parse(s));
    return platna ? { ...karta, ulozeni: KRIZOVA_KARTA.ulozeni, synchronizace: false, sdileni: false } : null;
  } catch { return null; }
}
export function smazKrizovouKartu(uloziste) { uloziste.removeItem(KLIC); }

// Synchronizace a sdílení v této verzi neexistují — vždy odmítnuto,
// i kdyby o ně uživatel požádal. Karta nikdy neopouští zařízení sama.
export function synchronizujKrizovouKartu() {
  throw new Error("Krizová karta se nesynchronizuje. Zůstává jen v tomto zařízení.");
}
export function sdilejKrizovouKartu() {
  throw new Error("Krizová karta se nesdílí. Zůstává jen v tomto zařízení; k tisku použijte vědomý textový export.");
}

// Textový export k tisku CZ+SK — jen po vědomé akci uživatele.
const POPISKY = {
  cs: { nadpis: "Osobní krizová karta", vlastniJmeno: "Jméno", blizkaOsoba: "Blízká osoba",
        telefon: "telefon", leky: "Léky (vlastní text)", alergie: "Alergie (vlastní text)",
        neuvedeno: "neuvedeno",
        paticka: "Vyplněno uživatelem vlastními slovy; není to zdravotnický záznam. Při ohrožení zdraví volejte 155 (alternativně 112) a řiďte se pokyny operátora." },
  sk: { nadpis: "Osobná krízová karta", vlastniJmeno: "Meno", blizkaOsoba: "Blízka osoba",
        telefon: "telefón", leky: "Lieky (vlastný text)", alergie: "Alergie (vlastný text)",
        neuvedeno: "neuvedené",
        paticka: "Vyplnené používateľom vlastnými slovami; nie je to zdravotnícky záznam. Pri ohrození zdravia volajte 155 (alternatívne 112) a riaďte sa pokynmi operátora." },
};
export function exportujKrizovouKartuText(karta, jazyk = "cs", volby = {}) {
  if (volby.vedomaAkce !== true)
    throw new Error("Export krizové karty vyžaduje vědomou akci uživatele.");
  if (!POPISKY[jazyk]) throw new Error("Neznámý jazyk: " + jazyk);
  const k = vytvorKrizovouKartu(karta);
  const p = POPISKY[jazyk];
  const radky = [p.nadpis, ""];
  radky.push(`${p.vlastniJmeno}: ${k.vlastniJmeno || p.neuvedeno}`);
  radky.push(k.blizkaOsobaJmeno
    ? `${p.blizkaOsoba}: ${k.blizkaOsobaJmeno} (${p.telefon}: ${k.blizkaOsobaTelefon})`
    : `${p.blizkaOsoba}: ${p.neuvedeno}`);
  radky.push(`${p.leky}: ${k.leky || p.neuvedeno}`);
  radky.push(`${p.alergie}: ${k.alergie || p.neuvedeno}`);
  radky.push("", p.paticka);
  return radky.join("\n");
}
