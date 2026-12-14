// Dotazník pro Roberta Kubíčka – co chce nabízet, priority a podklady pro web.
// stav: 'ok' = kryje platné osvědčení / živnost, 'warn' = nutno doplnit nebo ověřit oprávnění, 'new' = nabízí konkurence, zvážit
export type Stav = 'ok' | 'warn' | 'new';
export interface Polozka { id: string; nazev: string; popis: string; stav: Stav; pozn?: string }
export interface Skupina { id: string; nazev: string; uvod: string; polozky: Polozka[] }

export const stavText: Record<Stav, string> = {
  ok: 'Máte oprávnění',
  warn: 'Nutno ověřit nebo doplnit',
  new: 'Nabízí konkurence',
};

export const sluzby: Skupina[] = [
  {
    id: 'revize-zz', nazev: 'Revize zdvihacích zařízení', uvod: 'Vyhrazená zdvihací zařízení smí revidovat jen revizní technik s osvědčením TIČR na danou skupinu (zákon 250/2021 Sb., NV 193/2022 Sb.).',
    polozky: [
      { id: 'rev-plosiny', nazev: 'Pohyblivé pracovní plošiny (kloubové, nůžkové, teleskopické)', popis: 'Revize a zkoušky pracovních plošin s motorickým pohonem a výškou zdvihu nad 1,5 m (NV 193/2022).', stav: 'ok', pozn: 'Osvědčení TIČR 3820/7/22, skupina c1, platí do 19. 1. 2027. V textu osvědčení je ještě „nad 3 m“ podle starého třídění.' },
      { id: 'rev-nakladaci-jeraby', nazev: 'Nakládací jeřáby (hydraulické ruky) nad 5 t', popis: 'Revize a zkoušky nakládacích jeřábů na nákladních autech.', stav: 'ok', pozn: 'Osvědčení TIČR, skupina b5. Jiné jeřáby (mostové, věžové, autojeřáby) osvědčení nepokrývá.' },
      { id: 'rev-stavebni-vytahy', nazev: 'Stavební výtahy s dopravou osob', popis: 'Revize a zkoušky stavebních výtahů pro přepravu osob a nákladu.', stav: 'ok', pozn: 'Osvědčení TIČR, skupina d.' },
      { id: 'rev-jeraby-ostatni', nazev: 'Ostatní jeřáby (mostové, sloupové, autojeřáby, věžové)', popis: 'Revize jeřábů nad 1 t, které osvědčení nyní nepokrývá.', stav: 'warn', pozn: 'Vyžaduje rozšíření osvědčení TIČR.' },
      { id: 'rev-zakladace', nazev: 'Regálové zakladače (ČR)', popis: 'Revize zakladačů se stanovištěm obsluhy.', stav: 'warn', pozn: 'Zakladače jsou VTZ I. třídy (NV 193/2022). V osvědčení TIČR je nevidím. Na Slovensku máte skupinu Bd2/E4. Ověřit, než to bude na webu.' },
      { id: 'rev-nevyhrazena', nazev: 'Nevyhrazená zdvihací zařízení', popis: 'Kladkostroje, zvedáky a jeřáby do 1 000 kg, zvedací čela, manipulační plošiny podle návodu výrobce.', stav: 'new' },
      { id: 'rev-vazaci', nazev: 'Kontroly vázacích prostředků', popis: 'Řetězy, lana, popruhy, třmeny, háky, evidence a vyřazování.', stav: 'new' },
      { id: 'rev-zkouska-bremenem', nazev: 'Zkoušky břemenem a statické zkoušky', popis: 'Včetně zapůjčení zkušebních závaží.', stav: 'new' },
      { id: 'rev-sk', nazev: 'Revize na Slovensku', popis: 'Pohyblivé pracovní plošiny (Ab), zdvíhacie plošiny (Bd2), elektrické časti ZZ (E4).', stav: 'warn', pozn: 'Osvedčenie TI SR platí, aktualizační příprava nejpozději 02/2027. Ověřit, zda firma potřebuje na SK další oprávnění.' },
    ],
  },
  {
    id: 'revize-el', nazev: 'Revize elektro', uvod: 'Osvědčení TIČR E2A: elektrická zařízení do 1 000 V AC / 1 500 V DC včetně hromosvodů, bez prostředí s nebezpečím výbuchu.',
    polozky: [
      { id: 'el-instalace', nazev: 'Revize elektrických instalací', popis: 'Výchozí a pravidelné revize v provozovnách, halách, na stavbách.', stav: 'ok', pozn: 'Osvědčení 13452/7/22, platí do 18. 1. 2027.' },
      { id: 'el-hromosvody', nazev: 'Revize hromosvodů', popis: 'Ochrana před bleskem.', stav: 'ok' },
      { id: 'el-spotrebice', nazev: 'Revize spotřebičů a ručního nářadí', popis: 'Prodlužovačky, nářadí, spotřebiče podle ČSN 33 1600.', stav: 'ok', pozn: 'Potřeba aktuální kalibrační listy přístrojů (máme jen z roku 2022).' },
      { id: 'el-stroje', nazev: 'Revize elektrických zařízení strojů', popis: 'Elektrovýzbroj strojů a zdvihacích zařízení (ČSN EN 60204‑1).', stav: 'ok' },
      { id: 'el-staveniste', nazev: 'Revize staveništních rozvaděčů', popis: 'Rozvaděče a přípojky na stavbách.', stav: 'ok' },
      { id: 'el-ex', nazev: 'Zařízení v prostředí s nebezpečím výbuchu', popis: 'Čerpací stanice, lakovny, sklady hořlavin.', stav: 'warn', pozn: 'Osvědčení E2A výbušné prostředí nepokrývá.' },
      { id: 'el-vn', nazev: 'Vysoké napětí (trafostanice)', popis: 'Zařízení nad 1 000 V.', stav: 'warn', pozn: 'Osvědčení E2A vysoké napětí nepokrývá.' },
      { id: 'el-montaze', nazev: 'Elektromontáže a opravy', popis: 'Drobné montáže, opravy a odstranění závad zjištěných při revizi.', stav: 'ok', pozn: 'Živnost „Montáž, opravy, revize a zkoušky elektrických zařízení“ je aktivní.' },
    ],
  },
  {
    id: 'kontroly', nazev: 'Další kontroly a dokumentace', uvod: 'Služby, které nabízí většina konkurence. Často na ně nestačí jen osvědčení TIČR, ale nevyžadují ho.',
    polozky: [
      { id: 'k-vzv', nazev: 'Technické kontroly VZV (vysokozdvižných vozíků)', popis: 'Pravidelné kontroly vozíků podle návodu výrobce.', stav: 'new' },
      { id: 'k-regaly', nazev: 'Inspekce skladových regálů', popis: 'Kontroly regálů podle ČSN EN 15635, obvykle 1× ročně.', stav: 'new', pozn: 'Konkurence často uvádí školení inspektora regálů.' },
      { id: 'k-zebriky', nazev: 'Kontroly žebříků a lešení', popis: 'Prohlídky žebříků, pojízdných lešení a ocelových konstrukcí.', stav: 'warn', pozn: 'Osvědčení ZEKA na konstrukce a žebříky vypršelo v roce 2019.' },
      { id: 'k-dokumentace', nazev: 'Provozní dokumentace k zařízením', popis: 'Místní provozní bezpečnostní předpis, provozní deník, kniha zdvihacího zařízení.', stav: 'new' },
      { id: 'k-hlidani', nazev: 'Hlídání termínů revizí a školení', popis: 'Automatické připomínky klientům před koncem platnosti.', stav: 'new' },
      { id: 'k-poradenstvi', nazev: 'Poradenství při kontrole z inspekce', popis: 'Příprava podkladů před kontrolou OIP nebo TIČR.', stav: 'new' },
    ],
  },
  {
    id: 'skoleni', nazev: 'Školení', uvod: 'U většiny školení zákon nestanoví licenci školitele, ale musíte umět doložit odbornost. U požární ochrany je to jinak.',
    polozky: [
      { id: 's-plosiny', nazev: 'Obsluha pracovních plošin', popis: 'Teorie a praxe, průkaz obsluhy.', stav: 'ok', pozn: 'Opírá se o odbornost revizního technika plošin.' },
      { id: 's-vzv', nazev: 'Obsluha VZV (vysokozdvižných vozíků)', popis: 'Základní a opakovací školení, průkaz řidiče VZV.', stav: 'warn', pozn: 'Certifikát „zkušební komisař VZV“ vypršel v 01/2021. Zákon ho nevyžaduje, ale na webu ho nelze uvádět jako platný. ČSN 26 8805 je podle odborných zdrojů zrušená, v praxi se jí řídí.' },
      { id: 's-jerabnici', nazev: 'Jeřábníci (obsluha jeřábů)', popis: 'Školení a přezkoušení obsluhy jeřábů.', stav: 'ok' },
      { id: 's-vazaci', nazev: 'Vazači břemen', popis: 'Vázání a signalizace, průkaz vazače.', stav: 'ok' },
      { id: 's-hr-ruka', nazev: 'Obsluha nakládacích jeřábů (hydraulických ruk)', popis: 'Pro řidiče aut s hydraulickou rukou.', stav: 'ok' },
      { id: 's-vytahy', nazev: 'Obsluha stavebních výtahů', popis: 'Pro obsluhu na stavbách.', stav: 'ok' },
      { id: 's-zakladace', nazev: 'Obsluha regálových zakladačů', popis: 'Pro skladové provozy.', stav: 'ok' },
      { id: 's-vysky', nazev: 'Práce ve výškách', popis: 'Podle NV 362/2005 Sb., osobní ochranné prostředky proti pádu.', stav: 'ok' },
      { id: 's-bozp', nazev: 'BOZP zaměstnanců a vedoucích', popis: 'Vstupní a periodická školení podle zákoníku práce.', stav: 'warn', pozn: 'Školení může vést i externista. Pokud chcete dělat i „prevenci rizik“ (outsourcing BOZP), je potřeba osvědčení odborně způsobilé osoby (zákon 309/2006 Sb.). Máte ho?' },
      { id: 's-po', nazev: 'Požární ochrana (PO)', popis: 'Školení zaměstnanců a vedoucích o PO.', stav: 'warn', pozn: 'Externě smí školit jen odborně způsobilá osoba nebo technik PO (§ 16a zákona 133/1985 Sb.). Osvědčení jsme mezi doklady nenašli.' },
      { id: 's-ridici', nazev: 'Řidiči referenti', popis: 'Školení řidičů služebních vozidel.', stav: 'ok' },
      { id: 's-elektro', nazev: 'Elektro – seznámení podle NV 194/2022', popis: 'Osoby poučené a znalé pro práci u elektrických zařízení.', stav: 'new' },
      { id: 's-motorove-pily', nazev: 'Motorové pily, křovinořezy', popis: 'Častá poptávka u stavebních a údržbových firem.', stav: 'new' },
      { id: 's-prvni-pomoc', nazev: 'První pomoc na pracovišti', popis: 'Krátký kurz pro zaměstnance.', stav: 'new' },
      { id: 's-elearning', nazev: 'Online školení (e‑learning)', popis: 'BOZP, PO, řidiči referenti a teorie VZV online, od ledna 2027.', stav: 'ok', pozn: 'Od 1. 1. 2026 lze u PO vést záznam o školení elektronicky (vyhl. 467/2025 Sb.).' },
    ],
  },
];

export const priority = [
  { v: 'vysoka', t: 'Vysoká', h: 'Hlavní byznys, hodně peněz' },
  { v: 'stredni', t: 'Střední', h: 'Děláme, ale není to tahoun' },
  { v: 'nizka', t: 'Nízká', h: 'Jen jako doplněk' },
];
