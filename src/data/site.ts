// Veškerý obsah webu na jednom místě. Struktura odpovídá budoucím kolekcím v CMS.

// Google Analytics 4 – měřicí ID (G-XXXXXXX). Prázdné = měření vypnuté.
export const GA_ID = '';
// PostHog (EU): veřejný klíč projektu. Načte se jen po souhlasu s cookies. Prázdné = vypnuto.
export const POSTHOG_KEY = 'phc_qeTYESKpdmtmGy5PjzJSd27GSMBLFezgMUynAsz8zH9F';
// Web3Forms: jeden klíč = jedna adresa příjemce (zdarma bez kopie). Formulář odešle zprávu na každý klíč v seznamu.
// Každý klíč odejde jako samostatný e‑mail, příjemci o sobě nevědí. 1. klíč: Mirkův e‑mail. Druhý klíč pro info@skoleniarevize.cz doplnit, až ho Robert vytvoří na web3forms.com.
export const WEB3_KEYS = ['a6655ebc-4e0a-4e82-a96c-0a6bb2c7967d'];

export const firma = {
  nazev: 'REVIZE KUBÍČEK s.r.o.',
  jednatel: 'Robert Kubíček',
  ulice: 'Pátova 1504/8',
  mesto: '716 00 Ostrava‑Radvanice',
  telefon: '+420 602 713 877',
  telefonHref: 'tel:+420602713877',
  email: 'info@skoleniarevize.cz',
  ico: '08044520',
  dic: 'CZ08044520',
  rejstrik: 'Zapsáno v obchodním rejstříku u Krajského soudu v Ostravě, oddíl C, vložka 78148',
  justice: 'https://or.justice.cz/ias/ui/rejstrik-$firma?ico=08044520',
  ares: 'https://ares.gov.cz/ekonomicke-subjekty?ico=08044520',
  mapa: 'https://www.google.com/maps/search/?api=1&query=P%C3%A1tova%201504%2F8%2C%20716%2000%20Ostrava-Radvanice',
};

// Čísla potvrdil Robert Kubíček v dotazníku (12/2026).
export const cisla = [
  { hodnota: 35000, plus: true, popis: 'provedených revizí' },
  { hodnota: 18000, plus: true, popis: 'proškolených pracovníků' },
  { hodnota: 2008, plus: false, popis: 'v oboru od roku', rok: true },
  { hodnota: 2, plus: false, popis: 'země – Česko i Slovensko' },
]

export const mestaCZ = ['Praha', 'Brno', 'Ostrava', 'Plzeň', 'Olomouc', 'Pardubice', 'Hradec Králové', 'Liberec', 'Ústí nad Labem', 'Karlovy Vary', 'České Budějovice', 'Jihlava', 'Zlín', 'Opava', 'Frýdek‑Místek', 'Havířov', 'Karviná', 'Most', 'Teplice', 'Děčín'];
export const mestaSK = ['Bratislava', 'Trenčín', 'Nitra', 'Žilina', 'Trnava', 'Banská Bystrica', 'Martin', 'Prešov', 'Košice'];

export type Ikona = 'vzv' | 'plosina' | 'vysky' | 'jerab' | 'bozp' | 'pozar' | 'auto' | 'vytah' | 'zakladac' | 'elektro' | string;

export interface Kategorie { slug: string; fpos?: string; ipos?: string; ikona: Ikona; nazev: string; kratce: string; perex: string; foto?: string; jednotka: string }

export interface Skoleni {
  slug: string; kat: 'obsluha-techniky' | 'bezpecnost-prace'; foto?: string; fpos?: string; ikona: Ikona; nazev: string; kratce: string; perex: string;
  proKoho: string[]; obsah: string[]; prubeh: string[];
  forma: string; doklad: string; periodicita: string; predpisy: string[]; online: boolean;
}

export const skoleni: Skoleni[] = [
  {
    slug: 'obsluha-vzv', fpos: '--fx:10%', foto: 'skoleni-obsluhy-vzv', kat: 'obsluha-techniky', ikona: 'vzv', nazev: 'Obsluha vysokozdvižných vozíků (VZV)',
    kratce: 'Vstupní i opakovací školení řidičů VZV s praktickým zácvikem a ověřením znalostí.',
    perex: 'Připravíme obsluhu motorových i elektrických vysokozdvižných vozíků přímo na technice, se kterou ve vašem skladu nebo výrobě skutečně jezdí.',
    proKoho: ['Noví řidiči VZV před prvním nasazením (vstupní školení)', 'Stávající obsluha v pravidelných intervalech (opakovací školení)', 'Sklady, výroba, logistická centra a stavby'],
    obsah: ['Konstrukce a stabilita vozíku, diagram nosnosti', 'Kontrola vozíku před směnou a postup při závadě', 'Bezpečná manipulace s břemenem, jízda ve skladu a mezi lidmi', 'Doplňování paliva a nabíjení trakčních baterií', 'Povinnosti a odpovědnost obsluhy'],
    prubeh: ['Teorie v učebně nebo v zasedačce u vás', 'Praktický zácvik na vašich vozících', 'Test a praktická zkouška jízdy', 'Zápis a doklad o školení pro každého účastníka'],
    forma: 'Prezenčně u vás, teorie od 2027 i online', doklad: 'Záznam o školení a ověření znalostí, průkaz obsluhy',
    periodicita: 'Periodicitu určuje zaměstnavatel; v praxi se postupuje podle zásad ČSN 26 8805, obvykle 1× za 1–2 roky.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103', 'NV č. 378/2001 Sb.', 'ČSN 26 8805'], online: true,
  },
  {
    slug: 'obsluha-pracovnich-plosin', fpos: '--fit:contain;--ox:100%;--fy:5%', kat: 'obsluha-techniky', foto: 'skoleni-obsluhy-pracovnich-plosin', ikona: 'plosina', nazev: 'Obsluha pracovních plošin',
    kratce: 'Praktické zaškolení obsluhy nůžkových, kloubových a teleskopických plošin.',
    perex: 'Plošiny revidujeme každý den, takže víme, kde obsluha nejčastěji chybuje. Na školení se naučí plošinu zkontrolovat, bezpečně ustavit a v krizi i nouzově spustit.',
    proKoho: ['Nová obsluha pojízdných zdvihacích pracovních plošin', 'Stávající obsluha na opakovacím školení', 'Stavebnictví, údržba, energetika, půjčovny techniky'],
    obsah: ['Typy plošin a jejich omezení (vítr, svah, únosnost podloží)', 'Kontrola před zahájením práce, deník zdvihacího zařízení', 'Ustavení stroje, podpěry, stabilita', 'Ovládání z koše i ze země, nouzové spuštění', 'Osobní zajištění proti pádu v koši'],
    prubeh: ['Krátká teorie a ukázka na konkrétním stroji', 'Praktická obsluha pod dohledem', 'Ověření znalostí a dovedností', 'Doklad o zaškolení pro daný typ plošiny'],
    forma: 'Prezenčně na vašem stroji', doklad: 'Záznam o zaškolení obsluhy pro konkrétní typ plošiny',
    periodicita: 'Opakovací školení stanoví zaměstnavatel podle návodu výrobce a rizik práce, obvykle 1× za 1–2 roky.',
    predpisy: ['NV č. 378/2001 Sb.', 'NV č. 193/2022 Sb. (pracovní plošiny s výškou zdvihu nad 1,5 m)', 'Návod výrobce plošiny'], online: false,
  },
  {
    slug: 'hydraulicke-ruky', foto: 'skoleni-hydraulicke-ruky', kat: 'obsluha-techniky', ikona: 'jerab', nazev: 'Obsluha hydraulických rukou',
    kratce: 'Školení obsluhy nakládacích jeřábů (hydraulických rukou) na vašem voze.',
    perex: 'Řidiče a obsluhu nakládacích jeřábů proškolíme přímo na jejich autě. Ustavení, podpěry, diagram nosnosti a bezpečné vázání břemen.',
    proKoho: ['Řidiči nákladních aut s hydraulickou rukou', 'Nová i stávající obsluha', 'Stavební firmy, dopravci, stavebniny'],
    obsah: ['Konstrukce jeřábu a diagram nosnosti', 'Ustavení vozidla, podpěry a únosnost podloží', 'Kontrola před prací a deník jeřábu', 'Vázání břemen a dorozumívací znamení', 'Práce v blízkosti elektrického vedení'],
    prubeh: ['Teorie u vás ve firmě', 'Praktický výcvik na vašem voze', 'Ověření znalostí a dovedností', 'Doklad o školení'],
    forma: 'Prezenčně na vašem voze', doklad: 'Záznam o školení a ověření znalostí, průkaz obsluhy',
    periodicita: 'Opakovací školení podle NV č. 193/2022 Sb. a provozní dokumentace; lhůtu nastavíme a pohlídáme.',
    predpisy: ['NV č. 193/2022 Sb.', 'NV č. 378/2001 Sb.', 'Návod výrobce jeřábu'], online: false,
  },
  {
    slug: 'obsluha-stavebnich-vytahu', fpos: '--fx:-15%;--fy:-30%;--fs:1.4', foto: 'skoleni-obsluha-stavebnich-vytahu', kat: 'obsluha-techniky', ikona: 'vytah', nazev: 'Obsluha stavebních výtahů',
    kratce: 'Zaškolení obsluhy stavebních výtahů pro osoby a náklad přímo na stavbě.',
    perex: 'Obsluhu stavebního výtahu zaškolíme na stavbě, kde výtah právě stojí. Kontrola před směnou, nakládání, nouzové situace.',
    proKoho: ['Obsluha stavebních výtahů', 'Stavbyvedoucí a mistři', 'Montážní firmy'],
    obsah: ['Typy stavebních výtahů a jejich omezení', 'Kontrola před zahájením práce', 'Nakládání osob a materiálu, nosnost', 'Postup při poruše a nouzovém zastavení'],
    prubeh: ['Krátká teorie na stavbě', 'Praktická obsluha pod dohledem', 'Ověření znalostí', 'Záznam o zaškolení'],
    forma: 'Prezenčně na stavbě', doklad: 'Záznam o zaškolení obsluhy',
    periodicita: 'Podle návodu výrobce a provozní dokumentace, obvykle 1× ročně.',
    predpisy: ['NV č. 193/2022 Sb.', 'NV č. 378/2001 Sb.', 'Návod výrobce'], online: false,
  },
  {
    slug: 'obsluha-zakladacu', fpos: '--fit:contain;--fx:-15%', foto: 'skoleni-obsluha-zakladacu', kat: 'obsluha-techniky', ikona: 'zakladac', nazev: 'Obsluha regálových zakladačů',
    kratce: 'Zaškolení obsluhy zakladačů ve výškových skladech. Rozsah upřesníme.',
    perex: 'Školení obsluhy regálových zakladačů připravíme podle typu stroje a provozu skladu. Rozsah a doklad upřesníme v nabídce.',
    proKoho: ['Obsluha zakladačů s kabinou', 'Skladníci ve výškových skladech', 'Vedoucí skladu'],
    obsah: ['Konstrukce a bezpečnostní prvky zakladače', 'Kontrola před směnou', 'Bezpečný pohyb v uličce', 'Postup při poruše a evakuace z kabiny'],
    prubeh: ['Teorie ve skladu', 'Praktická ukázka na zakladači', 'Ověření znalostí', 'Záznam o školení'],
    forma: 'Prezenčně ve vašem skladu', doklad: 'Záznam o školení a ověření znalostí',
    periodicita: 'Podle NV č. 193/2022 Sb., návodu výrobce a místního provozního předpisu.',
    predpisy: ['NV č. 193/2022 Sb.', 'ČSN EN 528', 'Návod výrobce'], online: false,
  },
  {
    slug: 'prace-ve-vyskach', fpos: '--fit:contain;--ox:100%;--fy:6%', kat: 'bezpecnost-prace', foto: 'skoleni-prace-ve-vyskach', ikona: 'vysky', nazev: 'Práce ve výškách',
    kratce: 'Bezpečná práce ve výškách a nad volnou hloubkou, kotvení a osobní zajištění.',
    perex: 'Pro všechny, kdo pracují na střechách, lešeních, konstrukcích nebo z plošin. Školení stavíme na rizicích vašeho konkrétního pracoviště.',
    proKoho: ['Montéři, údržbáři, pokrývači, stavebníci', 'Obsluha plošin a lešení', 'Vedoucí pracovníci, kteří práci ve výšce organizují'],
    obsah: ['Kdy jde o práci ve výšce (od 1,5 m) a nad volnou hloubkou', 'Kolektivní a osobní zajištění proti pádu', 'Kotvicí body, kontrola a evidence OOPP', 'Postup po zachycení pádu a záchrana', 'Rizika konkrétního pracoviště'],
    prubeh: ['Teorie s praktickými ukázkami výstroje', 'Nácvik nasazení a kontroly postroje', 'Ověření znalostí testem', 'Záznam o školení do vaší dokumentace'],
    forma: 'Prezenčně, teorie od 2027 i online', doklad: 'Záznam o školení s ověřením znalostí',
    periodicita: 'Periodicitu určuje zaměstnavatel podle rizik; doporučujeme 1× ročně.',
    predpisy: ['NV č. 362/2005 Sb.', 'Zákoník práce č. 262/2006 Sb., § 103'], online: true,
  },
  {
    slug: 'jerabnici-a-vazaci', foto: 'skoleni-jerabniku-a-vazacu', kat: 'obsluha-techniky', ikona: 'jerab', nazev: 'Jeřábníci a vazači břemen',
    kratce: 'Teorie i praxe podle typu jeřábu, vázacích prostředků a vašeho pracoviště.',
    perex: 'Školíme nové i stávající jeřábníky a vazače. Praxi děláme na jeřábu a s vázacími prostředky, které u vás opravdu používáte.',
    proKoho: ['Noví jeřábníci a vazači břemen', 'Stávající obsluha na opakovacím školení', 'Výroba, sklady a stavby s jeřáby a kladkostroji'],
    obsah: ['Obsluha konkrétního typu jeřábu a kontrola před prací', 'Volba, kontrola a vyřazování vázacích prostředků', 'Bezpečné vázání, zvedání a přemisťování břemen', 'Dorozumívací znamení jeřábník – vazač', 'Pohyb osob v okolí břemene'],
    prubeh: ['Teorie s ukázkami vázacích prostředků', 'Praktický nácvik na vašem pracovišti', 'Ověření znalostí a dovedností', 'Doklad o školení podle rozsahu'],
    forma: 'Prezenčně u vás', doklad: 'Záznam o školení a ověření znalostí',
    periodicita: 'Pravidelně podle NV č. 193/2022 Sb., provozní dokumentace a místních předpisů; lhůtu vám nastavíme a pohlídáme.',
    predpisy: ['NV č. 193/2022 Sb.', 'ČSN ISO 12480‑1', 'NV č. 378/2001 Sb.'], online: false,
  },
  {
    slug: 'bozp', fpos: '--fit:contain;--ox:100%', foto: 'skoleni-bozp', kat: 'bezpecnost-prace', ikona: 'bozp', nazev: 'Školení BOZP',
    kratce: 'Vstupní a periodické školení bezpečnosti práce na míru vašim pozicím.',
    perex: 'Žádné uspávání předpisy. Školení BOZP přizpůsobíme pracovním pozicím a rizikům vašeho provozu, od kanceláře po výrobu a sklad.',
    proKoho: ['Noví zaměstnanci při nástupu', 'Stávající zaměstnanci v pravidelných intervalech', 'Vedoucí pracovníci'],
    obsah: ['Povinnosti zaměstnavatele a zaměstnanců', 'Rizika pracovních pozic a jejich prevence', 'Osobní ochranné pracovní prostředky', 'Pracovní úrazy, první pomoc a evidence', 'Manipulace s břemeny, skladování, nebezpečné látky'],
    prubeh: ['Výklad u vás ve firmě, po skupinách nebo všichni najednou', 'Test znalostí', 'Záznamy a osnovy pro kontrolu inspekce práce', 'Nastavení lhůt dalších školení'],
    forma: 'Prezenčně, od 2027 i online', doklad: 'Záznam o školení, prezenční listina, osnova',
    periodicita: 'Zákoník práce lhůtu nestanoví, určuje ji zaměstnavatel podle rizik; obvykle 1× za 1–2 roky.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103 odst. 2', 'Zákon č. 309/2006 Sb.'], online: true,
  },
  {
    slug: 'ridici-referenti', foto: 'skoleni-ridici-referenti', kat: 'bezpecnost-prace', ikona: 'auto', nazev: 'Řidiči referentských vozidel',
    kratce: 'Pro zaměstnance, kteří řídí služební nebo vlastní auto při práci.',
    perex: 'Školení pro všechny, kdo za volantem plní pracovní úkoly. Povinnost vyplývá ze zákoníku práce a pojišťovny se na ni při nehodě ptají.',
    proKoho: ['Zaměstnanci se služebními vozidly', 'Zaměstnanci, kteří na pracovní cesty jezdí vlastním autem', 'Firmy s vozovým parkem'],
    obsah: ['Pravidla provozu a novinky v legislativě', 'Zásady bezpečné a defenzivní jízdy', 'Povinnosti řidiče a zaměstnavatele', 'Postup při dopravní nehodě a pojistné události'],
    prubeh: ['Výklad pro celou skupinu řidičů najednou', 'Test znalostí', 'Záznam o školení'],
    forma: 'Prezenčně, od 2027 i online', doklad: 'Záznam o školení s ověřením znalostí',
    periodicita: 'Lhůtu určuje zaměstnavatel ve vnitřním předpisu, obvykle 1× ročně.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103', 'Zákon č. 361/2000 Sb. o silničním provozu'], online: true,
  },
  {
    slug: 'prvni-pomoc', fpos: '--fx:-10%;--fy:10%;--fs:1.2', foto: 'skoleni-prvni-pomoc', kat: 'bezpecnost-prace', ikona: 'bozp', nazev: 'První pomoc na pracovišti',
    kratce: 'Praktický kurz první pomoci pro zaměstnance přímo u vás ve firmě.',
    perex: 'Krátký praktický kurz, po kterém vaši lidé vědí, co dělat při úrazu na pracovišti. Hodně praxe, málo teorie.',
    proKoho: ['Všichni zaměstnanci', 'Vedoucí směn a mistři', 'Provozy s vyšším rizikem úrazu'],
    obsah: ['Zajištění bezpečí a přivolání pomoci', 'Resuscitace a použití AED', 'Krvácení, zlomeniny, popáleniny', 'Úraz elektrickým proudem a pád z výšky', 'Lékárnička a evidence úrazů'],
    prubeh: ['Výklad s ukázkami', 'Nácvik na figuríně', 'Modelové situace z vašeho provozu', 'Záznam o školení'],
    forma: 'Prezenčně u vás', doklad: 'Záznam o školení',
    periodicita: 'Doporučujeme jednou za 2 roky, u rizikových provozů častěji.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 102 a 103'], online: false,
  },
  {
    slug: 'motorove-pily', foto: 'skoleni-motorove-pily', kat: 'bezpecnost-prace', ikona: 'bozp', nazev: 'Motorové pily a křovinořezy',
    kratce: 'Školení obsluhy motorových pil a křovinořezů pro údržbu a stavby.',
    perex: 'Pro údržbáře, zahradníky a stavebníky, kteří pracují s motorovou pilou nebo křovinořezem. Bezpečná obsluha, údržba a ochranné pomůcky.',
    proKoho: ['Údržba areálů a zeleně', 'Stavební a montážní firmy', 'Obce a technické služby'],
    obsah: ['Konstrukce a bezpečnostní prvky pily', 'Osobní ochranné pracovní prostředky', 'Bezpečné řezání a kácení', 'Údržba řetězu a stroje', 'Postup při úrazu'],
    prubeh: ['Teorie u vás ve firmě', 'Praktická ukázka na stroji', 'Ověření znalostí', 'Záznam o školení'],
    forma: 'Prezenčně u vás', doklad: 'Záznam o školení a ověření znalostí',
    periodicita: 'Lhůtu určuje zaměstnavatel podle rizik, obvykle jednou za 1–2 roky.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103', 'NV č. 378/2001 Sb.', 'Návod výrobce'], online: false,
  },
];

export const skoleniKategorie: Kategorie[] = [
  {
    slug: 'obsluha-techniky', fpos: '--fx:20%', ikona: 'vzv', nazev: 'Obsluha techniky', foto: 'skoleni-obsluha-techniky', jednotka: 'os.',
    kratce: 'Plošiny, VZV, jeřáby a vazači, hydraulické ruky, stavební výtahy, zakladače.',
    perex: 'Školíme obsluhu přímo na technice, se kterou vaši lidé opravdu pracují. Teorie, praxe, ověření znalostí a doklad pro každého účastníka.',
  },
  {
    slug: 'bezpecnost-prace', fpos: '--fit:contain;--fs:.85;--fx:-20%', ipos: '100% 50%', ikona: 'bozp', nazev: 'Bezpečnost práce', foto: 'skoleni-bezpecnost-prace', jednotka: 'os.',
    kratce: 'Práce ve výškách, BOZP, řidiči referenti, první pomoc, motorové pily.',
    perex: 'Školení BOZP, práce ve výškách, řidičů referentů, první pomoci a obsluhy motorových pil na míru vašemu provozu. Klidně všechno při jedné návštěvě.',
  },
];

export interface Revize {
  slug: string; fpos?: string; kat: 'zdvihaci-zarizeni' | 'elektricka-zarizeni' | 'kontroly'; ikona: Ikona; nazev: string; kratce: string; perex: string;
  foto?: string; stav?: 'pripravujeme';
  zarizeni: string[]; ukony: { nazev: string; popis: string }[];
  lhuty: string; predpisy: string[]; pripravit: string[];
}


// Strom revizí: kategorie → zařízení (jako katalog v půjčovně)
export const revizeKategorie: Kategorie[] = [
  {
    slug: 'zdvihaci-zarizeni', ikona: 'plosina', nazev: 'Zdvihací zařízení', foto: 'revize-zdvihacich-zarizeni', jednotka: 'ks',
    kratce: 'Pracovní plošiny, jeřáby, stavební výtahy, regálové zakladače, kladkostroje a zvedáky.',
    perex: 'Revize, zkoušky a kontroly zdvihacích zařízení podle NV č. 193/2022 Sb. Strojní i elektrickou část uděláme při jedné návštěvě a protokol necháme rovnou u stroje.',
  },
  {
    slug: 'elektricka-zarizeni', foto: 'revize-elektrickych-zarizeni', ikona: 'elektro', nazev: 'Elektrická zařízení', jednotka: 'ks',
    kratce: 'Elektrické instalace, hromosvody, nářadí a spotřebiče, elektrická zařízení strojů.',
    perex: 'Revize elektrických instalací, hromosvodů, spotřebičů a elektrických zařízení strojů. Když přijedeme na plošinu nebo jeřáb, zrevidujeme rovnou i jeho elektro.',
  },
  {
    slug: 'kontroly', ikona: 'clipboard-check', nazev: 'Kontroly a dokumentace', foto: 'kontroly-a-dokumentace', jednotka: 'ks',
    kratce: 'Kontroly VZV, regálů a vázacích prostředků, provozní dokumentace, hlídání termínů.',
    perex: 'Vše, co kolem techniky potřebujete mimo revize: kontroly vozíků, regálů a vázacích prostředků, dokumentaci a pomoc před kontrolou z inspekce.',
  },
];

export const revize: Revize[] = [
  {
    slug: 'pracovni-plosiny', fpos: '--fit:contain;--ox:100%;--fs:.85;--org:100% 50%', kat: 'zdvihaci-zarizeni', ikona: 'plosina', nazev: 'Pracovní plošiny', foto: 'revize-pracovni-plosiny',
    kratce: 'Nůžkové, kloubové, teleskopické a závěsné plošiny s výškou zdvihu nad 1,5 m.',
    perex: 'Plošiny jsou naše denní chleba. Zkontrolujeme a vyzkoušíme stroj i jeho elektrickou část, protokol vytiskneme na místě a plošina může pokračovat v práci.',
    zarizeni: ['Nůžkové plošiny', 'Kloubové a teleskopické plošiny', 'Plošiny na podvozku automobilu', 'Závěsné a fasádní plošiny', 'Stožárové šplhací plošiny'],
    ukony: [
      { nazev: 'Kontrola', popis: 'Průběžná kontrola technického stavu, nejpozději po 3 měsících.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkouška podle NV č. 193/2022 Sb. a návodu výrobce, 1× ročně.' },
      { nazev: 'Revize', popis: 'Před uvedením do provozu, po opravě, přestavbě nebo přemístění.' },
    ],
    lhuty: 'Pracovní plošiny s výškou zdvihu nad 1,5 m: kontrola nejpozději po 3 měsících, zkouška 1× ročně (NV č. 193/2022 Sb.). Kratší lhůty může stanovit výrobce.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN EN 280', 'Návod výrobce'],
    pripravit: ['Typ a výrobní číslo (foto štítku)', 'Poslední protokol a deník zdvihacího zařízení', 'Přístup ke stroji a obsluhu na místě'],
  },
  {
    slug: 'nakladaci-jeraby', foto: 'revize-nakladaci-jeraby', kat: 'zdvihaci-zarizeni', ikona: 'jerab', nazev: 'Nakládací jeřáby',
    kratce: 'Hydraulické ruky na nákladních autech, kontejnerové a hákové nosiče s jeřábem.',
    perex: 'Hydraulickou ruku zrevidujeme u vás na dvoře nebo na stavbě. Zkontrolujeme nosnou konstrukci, hydrauliku, jistící prvky i elektro.',
    zarizeni: ['Nakládací jeřáby (hydraulické ruce) na automobilech', 'Jeřáby s drapákem a rotátorem', 'Jeřáby na kontejnerových nosičích'],
    ukony: [
      { nazev: 'Revize', popis: 'Ověření technického stavu, bezpečnostních prvků a dokumentace, 1× ročně.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkouška 1× za 2 roky, u jeřábů starších 14 let každý rok.' },
      { nazev: 'Kontrola', popis: 'Průběžná kontrola mezi revizemi podle provozní dokumentace.' },
    ],
    lhuty: 'Nakládací jeřáby: revize 1× ročně, zkouška 1× za 2 roky, u jeřábů starších 14 let zkouška každý rok (NV č. 193/2022 Sb.).',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN ISO 9927‑1', 'ČSN EN 12999'],
    pripravit: ['Typ jeřábu a SPZ vozidla', 'Poslední revizní zprávu a knihu jeřábu', 'Místo, kde jeřáb bude stát'],
  },
  {
    slug: 'stavebni-vytahy', fpos: '--fit:contain;--ox:100%;--fs:.85;--org:100% 50%;--fy:-6%', kat: 'zdvihaci-zarizeni', ikona: 'vytah', nazev: 'Stavební výtahy', foto: 'revize-stavebni-vytahy',
    kratce: 'Revize a zkoušky stavebních výtahů pro přepravu osob a nákladu.',
    perex: 'Stavební výtah musí mít platnou revizi dřív, než na něj nastoupí první člověk. Přijedeme na stavbu a domluvíme se podle postupu výstavby.',
    zarizeni: ['Stavební výtahy pro přepravu osob a nákladu', 'Výtahy po montáži, přestavbě nebo prodloužení dráhy'],
    ukony: [
      { nazev: 'Revize po montáži', popis: 'Před uvedením do provozu na nové stavbě.' },
      { nazev: 'Kontrola', popis: 'Průběžná kontrola nejpozději po 3 měsících.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkoušky včetně zachycovačů, nejméně 1× ročně.' },
    ],
    lhuty: 'Revize po každé montáži. Kontrola nejpozději po 3 měsících a zkouška nejméně 1× ročně (NV č. 193/2022 Sb.), případně častěji podle výrobce.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN EN 12159', 'Dokumentace výrobce'],
    pripravit: ['Typ výtahu a foto výrobního štítku', 'Místo stavby a výšku zdvihu', 'Poslední revizní zprávu, pokud existuje'],
  },
  {
    slug: 'regalove-zakladace', fpos: '--fy:-5%;--fs:1.1', foto: 'revize-regalove-zakladace', kat: 'zdvihaci-zarizeni', ikona: 'zakladac', nazev: 'Regálové zakladače',
    kratce: 'Kontroly, revize a zkoušky zakladačů ve výškových skladech.',
    perex: 'Zakladač zrevidujeme v okně, kdy může stát, a sklad se zastaví na co nejkratší dobu. Mechanickou i elektrickou část uděláme najednou.',
    zarizeni: ['Zakladače se svisle pohyblivým stanovištěm obsluhy', 'Automatické zakladače ve výškových skladech'],
    ukony: [
      { nazev: 'Kontrola', popis: 'Nejpozději po 3 měsících.' },
      { nazev: 'Revize', popis: '1× ročně, mechanická i elektrická část.' },
      { nazev: 'Zkouška', popis: '1× za 2 roky, koncové vypínače, brzdy, nouzové zastavení.' },
    ],
    lhuty: 'Zakladače se svisle pohyblivým stanovištěm obsluhy jsou vyhrazená zdvihací zařízení I. třídy: kontrola nejpozději po 3 měsících, revize 1× ročně, zkouška 1× za 2 roky (NV č. 193/2022 Sb.).',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN EN 528'],
    pripravit: ['Typ a počet zakladačů', 'Provozní dokumentaci a poslední protokol', 'Okno, kdy může zakladač stát'],
  },
  {
    slug: 'jeraby', fpos: '--fx:5%', foto: 'revize-mostove-a-vezove-jeraby', kat: 'zdvihaci-zarizeni', ikona: 'jerab', nazev: 'Mostové, sloupové a věžové jeřáby',
    kratce: 'Revize a zkoušky jeřábů v halách, ve skladech a na stavbách.',
    perex: 'Mostové jeřáby v halách, sloupové jeřáby u linek i věžové jeřáby na stavbách. Domluvíme termín, aby výroba stála co nejkratší dobu.',
    zarizeni: ['Mostové a portálové jeřáby', 'Sloupové a konzolové jeřáby', 'Věžové jeřáby na stavbách'],
    ukony: [
      { nazev: 'Kontrola', popis: 'Průběžná kontrola podle provozní dokumentace.' },
      { nazev: 'Revize', popis: 'Ověření technického stavu, bezpečnostních prvků a dokumentace.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkouška podle NV č. 193/2022 Sb.' },
    ],
    lhuty: 'Lhůty podle NV č. 193/2022 Sb. a třídy zařízení, kratší může stanovit výrobce. Termín dalšího úkonu uvedeme v protokolu a pohlídáme.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN ISO 12480‑1', 'Dokumentace výrobce'],
    pripravit: ['Typ, nosnost a výrobní číslo jeřábu', 'Knihu jeřábu a poslední revizní zprávu', 'Okno, kdy může jeřáb stát'],
  },
  {
    slug: 'kladkostroje-a-zvedaky', fpos: '--fit:contain;--fx:-10%;--fy:8%', foto: 'revize-kladkostroje-a-zvedaky', kat: 'zdvihaci-zarizeni', ikona: 'jerab', nazev: 'Kladkostroje a zvedáky do 1 000 kg',
    kratce: 'Kladkostroje, zdvihadla, zdvihací stoly, rampy a dílenské zvedáky.',
    perex: 'Menší zdvihací zařízení reviduje málokdo rád, my ano. Projdeme celou dílnu nebo sklad najednou a všechno sepíšeme do jednoho protokolu.',
    zarizeni: ['Elektrické a ruční kladkostroje do 1 000 kg', 'Zdvihací stoly, nakládací a sklopné rampy', 'Dílenské automobilové zvedáky', 'Technologické manipulátory'],
    ukony: [
      { nazev: 'Revize', popis: 'Ověření technického stavu podle návodu výrobce a provozní dokumentace.' },
      { nazev: 'Kontrola', popis: 'Průběžná kontrola mezi revizemi.' },
    ],
    lhuty: 'Nevyhrazená zdvihací zařízení: lhůty určuje výrobce a místní provozní předpis, v praxi obvykle 1× ročně (NV č. 378/2001 Sb.).',
    predpisy: ['NV č. 378/2001 Sb.', 'ČSN ISO 12480‑1', 'Návod výrobce'],
    pripravit: ['Seznam zařízení a jejich nosnosti', 'Poslední revizní zprávy', 'Přístup do dílny nebo skladu'],
  },
  {
    slug: 'elektricke-instalace', fpos: '--fit:contain;--ox:100%;--fs:.9;--org:100% 0;--fy:8%', foto: 'revize-elektricke-instalace', kat: 'elektricka-zarizeni', ikona: 'elektro', nazev: 'Elektrické instalace',
    kratce: 'Výchozí a pravidelné revize instalací do 1 kV v provozovnách a skladech.',
    perex: 'Revize elektroinstalace v provozovně, skladu nebo dílně. Termín další revize najdete vždy ve zprávě a my vám ho pohlídáme.',
    zarizeni: ['Elektrické instalace do 1 kV AC / 1,5 kV DC', 'Rozvaděče a jištění', 'Instalace ve výrobě, skladech a kancelářích'],
    ukony: [
      { nazev: 'Výchozí revize', popis: 'Před uvedením nové nebo upravené instalace do provozu.' },
      { nazev: 'Pravidelná revize', popis: 'V lhůtách podle prostředí, zpravidla 1 až 5 let.' },
    ],
    lhuty: 'Lhůty závisí na prostředí a druhu objektu, zpravidla 1 až 5 let (ČSN 33 1500). Termín další revize je vždy v revizní zprávě.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 190/2022 Sb.', 'ČSN 33 1500', 'ČSN 33 2000‑6'],
    pripravit: ['Adresu a rozsah objektu', 'Poslední revizní zprávu', 'Projektovou dokumentaci, pokud je'],
  },
  {
    slug: 'hromosvody', fpos: '--fit:contain;--ox:100%;--fx:-10%', foto: 'revize-hromosvody', kat: 'elektricka-zarizeni', ikona: 'elektro', nazev: 'Hromosvody',
    kratce: 'Revize ochrany před bleskem na halách, skladech a provozovnách.',
    perex: 'Zkontrolujeme jímací soustavu, svody i uzemnění a změříme zemní odpor. Výsledek dostanete v přehledné revizní zprávě.',
    zarizeni: ['Hromosvody na halách a skladech', 'Hromosvody na administrativních budovách', 'Uzemnění a ekvipotenciální pospojení'],
    ukony: [
      { nazev: 'Výchozí revize', popis: 'Po instalaci nebo úpravě hromosvodu.' },
      { nazev: 'Pravidelná revize', popis: 'Vizuální kontrola a měření v lhůtách podle třídy ochrany.' },
    ],
    lhuty: 'Lhůty určuje třída ochrany před bleskem, zpravidla 2 až 4 roky (ČSN EN 62305‑3).',
    predpisy: ['NV č. 190/2022 Sb.', 'ČSN EN 62305‑3', 'ČSN 33 1500'],
    pripravit: ['Adresu a velikost objektu', 'Poslední revizní zprávu hromosvodu', 'Přístup na střechu'],
  },
  {
    slug: 'spotrebice-a-naradi', fpos: '--fit:contain;--ox:100%;--fx:-10%', foto: 'revize-spotrebice-a-naradi', kat: 'elektricka-zarizeni', ikona: 'elektro', nazev: 'Nářadí a spotřebiče',
    kratce: 'Revize firemního elektrického nářadí, prodlužovacích přívodů a spotřebičů na pracovištích.',
    perex: 'Nářadí z celé dílny nebo stavby zrevidujeme najednou, označíme štítkem a dostanete přehlednou evidenci.',
    zarizeni: ['Ruční elektrické nářadí', 'Prodlužovací a pohyblivé přívody', 'Spotřebiče v kancelářích a dílnách'],
    ukony: [
      { nazev: 'Revize', popis: 'Prohlídka, měření a zkouška funkce, označení štítkem.' },
      { nazev: 'Evidence', popis: 'Seznam nářadí s termíny dalších revizí.' },
    ],
    lhuty: 'Podle skupiny používání a třídy ochrany, od 3 měsíců (nářadí na stavbě) po 2 roky (ČSN 33 1600, ČSN 33 1610).',
    predpisy: ['ČSN 33 1600 ed. 2', 'ČSN 33 1610', 'NV č. 190/2022 Sb.'],
    pripravit: ['Přibližný počet kusů', 'Předchozí evidenci, pokud ji máte', 'Místo, kde bude nářadí připravené'],
  },
  {
    slug: 'elektro-stroju', foto: 'revize-elektro-stroju', kat: 'elektricka-zarizeni', ikona: 'elektro', nazev: 'Elektrická zařízení strojů',
    kratce: 'Elektrická výzbroj strojů, plošin, jeřábů a technologických linek.',
    perex: 'Elektro stroje zrevidujeme spolu se strojní částí, takže nemusíte shánět dva techniky a dostanete jeden termín.',
    zarizeni: ['Elektrická výzbroj zdvihacích zařízení a plošin', 'Obráběcí a výrobní stroje', 'Technologické linky'],
    ukony: [
      { nazev: 'Výchozí revize', popis: 'Před uvedením stroje do provozu.' },
      { nazev: 'Pravidelná revize', popis: 'V lhůtách podle výrobce a prostředí.' },
    ],
    lhuty: 'Lhůty určuje výrobce, prostředí a provozní dokumentace. Termín další revize uvedeme ve zprávě.',
    predpisy: ['ČSN EN 60204‑1', 'ČSN 33 1500', 'NV č. 190/2022 Sb.'],
    pripravit: ['Seznam strojů a typové štítky', 'Poslední revizní zprávy', 'Odstávku stroje na dobu měření'],
  },
  {
    slug: 'kontroly-vzv', foto: 'revize-kontroly-vzv', kat: 'kontroly', ikona: 'vzv' as Ikona, nazev: 'Kontroly vysokozdvižných vozíků',
    kratce: 'Pravidelné kontroly VZV podle návodu výrobce a ČSN 26 8805.',
    perex: 'Zkontrolujeme celou flotilu vozíků najednou, přímo u vás ve skladu, a každý vozík dostane záznam o kontrole.',
    zarizeni: ['Motorové a elektrické VZV', 'Nízkozdvižné a paletové vozíky', 'Retraky a vychystávací vozíky'],
    ukony: [],
    lhuty: 'Podle návodu výrobce, obvykle jednou ročně.',
    predpisy: ['NV č. 378/2001 Sb.', 'ČSN 26 8805', 'Návod výrobce'], pripravit: ['Seznam vozíků a výrobní čísla', 'Poslední záznamy o kontrole', 'Vozíky připravené na jednom místě'],
  },
  {
    slug: 'kontroly-regalu', foto: 'revize-kontroly-regalu', kat: 'kontroly', ikona: 'zakladac' as Ikona, nazev: 'Kontroly skladových regálů',
    kratce: 'Roční kontroly regálových systémů podle ČSN EN 15635.',
    perex: 'Projdeme regály, označíme poškození podle závažnosti a dostanete přehlednou zprávu s doporučením.',
    zarizeni: ['Paletové regály', 'Policové a konzolové regály', 'Mezipatra'],
    ukony: [],
    lhuty: 'Odborná kontrola nejméně jednou za 12 měsíců (ČSN EN 15635).',
    predpisy: ['ČSN EN 15635', 'NV č. 378/2001 Sb.'], pripravit: ['Výkres nebo plán skladu', 'Štítky nosnosti regálů', 'Přístup do uliček'],
  },
  {
    slug: 'kontroly-vazacich-prostredku', foto: 'revize-kontroly-vazacich-prostredku', kat: 'kontroly', ikona: 'jerab' as Ikona, nazev: 'Kontroly řetězů, lan a popruhů',
    kratce: 'Kontroly vázacích prostředků, evidence a vyřazování.',
    perex: 'Vázací prostředky zkontrolujeme, označíme a vedeme evidenci. Poškozené rovnou vyřadíme.',
    zarizeni: ['Řetězové a lanové vázací prostředky', 'Textilní popruhy a smyčky', 'Háky, třmeny a jiné příslušenství'],
    ukony: [],
    lhuty: 'Podle výrobce a místního provozního předpisu, obvykle jednou ročně.',
    predpisy: ['ČSN ISO 12480‑1', 'NV č. 378/2001 Sb.', 'Návod výrobce'], pripravit: ['Seznam vázacích prostředků', 'Dosavadní evidenci, pokud je', 'Prostředky připravené na jednom místě'],
  },
  {
    slug: 'provozni-dokumentace', foto: 'revize-provozni-dokumentace', kat: 'kontroly', ikona: 'file-text' as Ikona, nazev: 'Provozní dokumentace ke strojům',
    kratce: 'Místní provozní předpisy, deníky a knihy zdvihacích zařízení.',
    perex: 'Připravíme dokumentaci, kterou po vás chce inspekce: místní provozní bezpečnostní předpis, provozní deník i knihu zařízení.',
    zarizeni: ['Místní provozní bezpečnostní předpis', 'Provozní deník a kniha zdvihacího zařízení', 'Pokyny pro obsluhu'],
    ukony: [],
    lhuty: 'Aktualizace při změně zařízení nebo provozu.',
    predpisy: ['NV č. 193/2022 Sb.', 'NV č. 378/2001 Sb.'], pripravit: ['Seznam strojů', 'Návody výrobce', 'Stávající dokumentaci'],
  },
  {
    slug: 'hlidani-terminu', foto: 'revize-hlidani-terminu', kat: 'kontroly', ikona: 'bell-ring' as Ikona, nazev: 'Hlídání termínů',
    kratce: 'Pohlídáme termíny revizí, kontrol a školení za vás.',
    perex: 'Všechny lhůty máme v evidenci a před vypršením se ozveme sami. Žádné pokuty za prošlou revizi.',
    zarizeni: ['Revize a zkoušky zařízení', 'Kontroly mezi revizemi', 'Opakovací školení'],
    ukony: [],
    lhuty: 'Průběžně, celý rok.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'Zákoník práce č. 262/2006 Sb.'], pripravit: ['Seznam zařízení a lidí', 'Poslední protokoly a záznamy'],
  },
  {
    slug: 'pomoc-pred-kontrolou', foto: 'revize-pomoc-pred-kontrolou', kat: 'kontroly', ikona: 'shield-check' as Ikona, nazev: 'Pomoc před kontrolou z inspekce',
    kratce: 'Připravíme podklady před kontrolou inspektorátu práce nebo TIČR.',
    perex: 'Projdeme s vámi revize, školení a dokumentaci, aby kontrola proběhla v klidu.',
    zarizeni: ['Kontrola inspektorátu práce', 'Kontrola TIČR', 'Audit dokumentace'],
    ukony: [],
    lhuty: 'Podle potřeby, nejlépe s předstihem.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'Zákon č. 251/2005 Sb.'], pripravit: ['Termín kontroly, pokud ho znáte', 'Dosavadní dokumentaci'],
  },
];

export interface Osvedceni {
  slug: string; nazev: string; typ: string; cislo: string; vydal: string; vydano: string;
  platnost: string; stav: 'platne' | 'obnova' | 'trvale'; stranky: string[]; rozsahPozn?: string;
  rozsah: string[]; coZnamena: string; predpis: string; pdf: string; nahled: string; zeme: 'CZ' | 'SK' | 'EU';
}

export const osvedceni: Osvedceni[] = [
  {
    slug: 'revize-zdvihacich-zarizeni', nazev: 'Revize vyhrazených zdvihacích zařízení', typ: 'Osvědčení TIČR',
    cislo: '3820/7/22/R,Z-ZZ-b,c,d', vydal: 'Technická inspekce České republiky', vydano: '19. 1. 2022', platnost: 'obnoveno, nové osvědčení doplníme', stav: 'obnova',
    rozsahPozn: 'Rozsah je přepsaný přesně z osvědčení. Podle platného NV č. 193/2022 Sb. jsou vyhrazené pracovní plošiny s motorickým pohonem a výškou zdvihu nad 1,5 m a stavební výtahy pro přepravu osob a nákladu.',
    rozsah: ['Jeřáby nad 5 000 kg – nakládací jeřáby (b5)', 'Pohyblivé pracovní plošiny s výškou zdvihu nad 3 m na pohyblivém podvozku (c1)', 'Stavební výtahy s výškou zdvihu nad 3 m s dopravou osob (d)'],
    coZnamena: 'Státem ověřená odborná způsobilost k provádění revizí a revizních zkoušek vyhrazených zdvihacích zařízení. Bez tohoto osvědčení nesmí revizi pracovní plošiny, nakládacího jeřábu ani stavebního výtahu nikdo podepsat.',
    predpis: 'Zákon č. 250/2021 Sb., NV č. 193/2022 Sb.', pdf: '/pdf/osvedceni-zz.pdf', nahled: '/img/osvedceni/osvedceni-zz.webp', stranky: ['/img/osvedceni/osvedceni-zz-s1.webp', '/img/osvedceni/osvedceni-zz-s2.webp'], zeme: 'CZ',
  },
  {
    slug: 'revize-elektrickych-zarizeni', nazev: 'Revize vyhrazených elektrických zařízení', typ: 'Osvědčení TIČR',
    cislo: '13452/7/22/R-EZ-E2A', vydal: 'Technická inspekce České republiky', vydano: '18. 1. 2022', platnost: 'obnoveno, nové osvědčení doplníme', stav: 'obnova',
    rozsah: ['E2A: zařízení do 1 kV AC / 1,5 kV DC', 'Včetně ochrany před bleskem a statickou elektřinou (hromosvody)', 'V prostředí bez nebezpečí výbuchu'],
    coZnamena: 'Oprávnění podepisovat revizní zprávy elektrických zařízení. Díky tomu zrevidujeme zdvihací i elektrickou část stroje při jedné návštěvě.',
    predpis: 'Zákon č. 250/2021 Sb., NV č. 190/2022 Sb.', pdf: '/pdf/osvedceni-elektro.pdf', nahled: '/img/osvedceni/osvedceni-elektro.webp', stranky: ['/img/osvedceni/osvedceni-elektro-s1.webp', '/img/osvedceni/osvedceni-elektro-s2.webp'], zeme: 'CZ',
  },
  {
    slug: 'odborna-zpusobilost-elektrotechnika', nazev: 'Odborná způsobilost v elektrotechnice', typ: 'Osvědčení',
    cislo: '015/2022', vydal: 'Dopravní podnik Ostrava a.s., zkušební komise', vydano: '19. 1. 2022', platnost: 'bez omezení', stav: 'trvale',
    rozsah: ['Pracovník znalý s vyšší kvalifikací', 'Samostatná činnost, řízení činnosti i řízení provozu', 'Zařízení do 1000 V včetně hromosvodů v objektech třídy A'],
    coZnamena: 'Kvalifikace pro samostatnou práci na elektrických zařízeních a pro řízení práce ostatních elektrikářů.',
    predpis: 'Vydáno podle vyhl. č. 50/1978 Sb., dnes NV č. 194/2022 Sb.', pdf: '/pdf/osvedceni-elektro-50.pdf', nahled: '/img/osvedceni/osvedceni-elektro-50.webp', stranky: ['/img/osvedceni/osvedceni-elektro-50-s1.webp'], zeme: 'CZ',
  },
  {
    slug: 'revizny-technik-slovensko', nazev: 'Revízny technik zdvíhacích zariadení (SR)', typ: 'Osvedčenie TI SR',
    cislo: '085/2/2013-ZZ-A-Ab, Bd2, E4', vydal: 'Technická inšpekcia, a.s., Bratislava', vydano: '25. 2. 2013', platnost: 'aktualizační příprava 1× za 5 let (poslední 11. 2. 2022)', stav: 'platne',
    rozsah: ['Ab – pohyblivé pracovné plošiny', 'Bd2 – zdvíhacie plošiny', 'E4 – elektrické časti zdvíhacích zariadení'],
    coZnamena: 'Revize zdvihacích zařízení a plošin můžu provádět i na Slovensku. Když se stroj přesouvá mezi ČR a SR, vyřeším obě strany.',
    predpis: 'Zákon č. 124/2006 Z. z., vyhláška č. 508/2009 Z. z.', pdf: '/pdf/osvedcenie-sk.pdf', nahled: '/img/osvedceni/osvedcenie-sk.webp', stranky: ['/img/osvedceni/osvedcenie-sk-s1.webp', '/img/osvedceni/osvedcenie-sk-s2.webp'], zeme: 'SK',
  },
  {
    slug: 'skoleni-ridicu-referentu', nazev: 'Školení řidičů referentských vozidel', typ: 'Oprávnění',
    cislo: '—', vydal: 'Autoškola Club Česká republika s.r.o.', vydano: '30. 4. 2018', platnost: 'bez omezení', stav: 'trvale',
    rozsah: ['Pravidla provozu na pozemních komunikacích', 'Zásady bezpečné jízdy', 'Vliv motorových vozidel na životní prostředí', 'Jednání při dopravní nehodě'],
    coZnamena: 'Odborná příprava pro vedení školení řidičů, kteří řídí auto při plnění pracovních úkolů.',
    predpis: 'Zákoník práce č. 262/2006 Sb., § 103', pdf: '/pdf/skoleni-ridicu-referentu.pdf', nahled: '/img/osvedceni/skoleni-ridicu-referentu.webp', stranky: ['/img/osvedceni/skoleni-ridicu-referentu-s1.webp'], zeme: 'CZ',
  },
  {
    slug: 'odborna-zpusobilost-doprava', nazev: 'Odborná způsobilost v silniční nákladní dopravě', typ: 'Osvědčení EU',
    cislo: '028485', vydal: 'Krajský úřad Moravskoslezského kraje', vydano: '28. 1. 2022', platnost: 'bez omezení', stav: 'trvale',
    rozsah: ['Provozování silniční nákladní dopravy', 'Platné ve všech státech EU'],
    coZnamena: 'Znalost dopravních předpisů a povinností dopravce. Hodí se při školení řidičů i při revizích techniky na podvozcích nákladních aut.',
    predpis: 'Nařízení (ES) č. 1071/2009', pdf: '/pdf/odborna-zpusobilost-doprava.pdf', nahled: '/img/osvedceni/odborna-zpusobilost-doprava.webp', stranky: ['/img/osvedceni/odborna-zpusobilost-doprava-s1.webp'], zeme: 'EU',
  },
];

export const faq = [
  { q: 'Jak často se musí revidovat pracovní plošina nebo jeřáb?', a: 'Podle nařízení vlády č. 193/2022 Sb. se pracovní plošina kontroluje nejpozději po 3 měsících a zkouší jednou ročně. Nakládací jeřáb má revizi jednou ročně a zkoušku jednou za 2 roky. Výrobce může stanovit lhůty kratší. Přesný termín další revize vždy najdete v protokolu, a pokud chcete, pohlídáme ho za vás.' },
  { q: 'Přijedete k nám?', a: 'Ano. Revize i školení děláme přímo u vás: ve skladu, ve výrobě nebo na stavbě. Jezdíme po celé České republice a po Slovensku.' },
  { q: 'Kolik to stojí?', a: 'Cena záleží na počtu strojů nebo účastníků, místě a rozsahu. Pošlete poptávku a do druhého pracovního dne dostanete konkrétní nabídku. Fakturujeme vždy po provedení práce.' },
  { q: 'Jaký doklad po školení dostaneme?', a: 'Každý účastník dostane záznam o školení s ověřením znalostí, u obsluhy techniky podle typu školení i průkaz. Rozsah a druh dokladu vám potvrdíme předem.' },
  { q: 'Kdy dostanu revizní zprávu?', a: 'Protokol vytiskneme přímo na místě, takže zůstane u stroje. Elektronickou verzi pošleme e‑mailem.' },
  { q: 'Zrevidujete elektro i strojní část najednou?', a: 'Ano. Máme osvědčení na revize zdvihacích i elektrických zařízení, takže obojí uděláme při jedné návštěvě a s jedním protokolem.' },
  { q: 'Děláte revize i na Slovensku?', a: 'Ano, máme slovenské osvědčení revizního technika zdvihacích zařízení. U strojů, které se přesouvají mezi ČR a SR, předem upřesníme, jaký doklad je pro kterou zemi potřeba.' },
  { q: 'Bude možné školení absolvovat online?', a: 'Od ledna 2027 spouštíme e‑learning. Teorii BOZP, řidičů referentů, VZV a práce ve výškách zvládnou zaměstnanci z počítače nebo z mobilu. Praktická část obsluhy techniky dál probíhá u vás.' },
  { q: 'Můžete nám hlídat termíny?', a: 'Ano, termíny revizí a školení za vás pohlídáme. V poptávce zaškrtněte „Termíny revizí a školení za vás pohlídáme“ a případně napište, kdy vám končí platnost. Termín si zapíšeme a ozveme se vám dřív, než revize nebo školení vyprší.' },
];

export const legislativa = [
  { kod: 'Zákon č. 250/2021 Sb.', popis: 'Bezpečnost práce při provozu vyhrazených technických zařízení', skupina: 'Revize' },
  { kod: 'NV č. 193/2022 Sb.', popis: 'Vyhrazená zdvihací zařízení', skupina: 'Revize' },
  { kod: 'NV č. 190/2022 Sb.', popis: 'Vyhrazená elektrická zařízení', skupina: 'Revize' },
  { kod: 'NV č. 194/2022 Sb.', popis: 'Odborná způsobilost v elektrotechnice', skupina: 'Revize' },
  { kod: 'NV č. 378/2001 Sb.', popis: 'Bezpečný provoz strojů, nástrojů a nářadí', skupina: 'Revize' },
  { kod: 'ČSN ISO 9927‑1', popis: 'Jeřáby – prohlídky', skupina: 'Normy' },
  { kod: 'ČSN ISO 12480‑1', popis: 'Jeřáby – bezpečné používání', skupina: 'Normy' },
  { kod: 'ČSN ISO 4309', popis: 'Jeřáby – lana, péče, údržba a vyřazování', skupina: 'Normy' },
  { kod: 'ČSN 26 8805', popis: 'Provoz, údržba a kontroly manipulačních vozíků', skupina: 'Normy' },
  { kod: 'ČSN 33 1500', popis: 'Revize elektrických zařízení', skupina: 'Normy' },
  { kod: 'Zákon č. 262/2006 Sb.', popis: 'Zákoník práce, § 103 školení BOZP', skupina: 'Školení' },
  { kod: 'NV č. 362/2005 Sb.', popis: 'Práce ve výškách a nad volnou hloubkou', skupina: 'Školení' },
  { kod: 'Zákon č. 133/1985 Sb.', popis: 'Požární ochrana', skupina: 'Školení' },
  { kod: 'Vyhláška č. 246/2001 Sb.', popis: 'Požární prevence (novela č. 467/2025 Sb. od 1. 1. 2026)', skupina: 'Školení' },
  { kod: 'Zákon č. 124/2006 Z. z.', popis: 'SR: bezpečnost a ochrana zdraví při práci', skupina: 'Slovensko' },
  { kod: 'Vyhláška č. 508/2009 Z. z.', popis: 'SR: vyhrazená technická zařízení', skupina: 'Slovensko' },
];

export const fotky = [
  { src: 'galerie-11-plosina-fasada-den', alt: 'Kloubová plošina u fasády, technik v koši', w: 480, h: 320 },
  { src: 'galerie-02-kloubova-plosina-fasada', alt: 'Kloubová plošina u fasády', w: 480, h: 320 },
  { src: 'galerie-12-autojerab-stavba-den', alt: 'Autojeřáb zvedá ocelový nosník na stavbě', w: 480, h: 320 },
  { src: 'galerie-04-autojerab', alt: 'Autojeřáb s vysunutými podpěrami', w: 480, h: 320 },
  { src: 'galerie-14-vezovy-jerab-den', alt: 'Věžový jeřáb nad novostavbou', w: 480, h: 320 },
  { src: 'galerie-06-nakladaci-jerab-hydraulicka-ruka', alt: 'Nakládací jeřáb zvedá paletu', w: 480, h: 320 },
  { src: 'galerie-13-vzv-sklad-den', alt: 'Vysokozdvižný vozík ve skladu', w: 480, h: 320 },
  { src: 'galerie-08-vzv-regaly', alt: 'Vysokozdvižný vozík mezi regály', w: 480, h: 320 },
  { src: 'galerie-15-technik-revize-den', alt: 'Revizní technik kontroluje nakládací jeřáb', w: 480, h: 320 },
  { src: 'galerie-10-technik-kontrola', alt: 'Revizní technik při kontrole stroje', w: 480, h: 320 },
];

// Tým – role a fotky doplní Robert. Zatím siluety.
export interface Clen { jmeno: string; role: string; oblast: 'vedeni' | 'revize' | 'skoleni' | 'podpora'; popis: string; tel?: boolean; doplnit?: boolean; foto?: string }
export const tym: Clen[] = [
  { jmeno: 'Robert Kubíček', role: 'Jednatel, revizní technik a školitel', oblast: 'skoleni', popis: 'V oboru od roku 2008. Revize zdvihacích a elektrických zařízení, školení obsluhy techniky a BOZP.', tel: true, foto: 'robert-kubicek-docasne' },
  { jmeno: 'Martin', role: 'Revizní technik', oblast: 'revize', foto: 'martin-docasne', popis: 'Revize a zkoušky plošin, jeřábů a stavebních výtahů po celé ČR a SR.' },
  { jmeno: 'Kuba', role: 'Revizní technik', oblast: 'revize', foto: 'kuba-docasne', popis: 'Revize a zkoušky zdvihacích zařízení a elektro v terénu.' },
  { jmeno: 'Lenka', role: 'Účetní', oblast: 'podpora', foto: 'lenka-docasne', popis: 'Nabídky, faktury a termíny. Ozve se vám po odeslání poptávky.' },
];
export const clenPro = (oblast: Clen['oblast']) => tym.find((c) => c.oblast === oblast)!;
