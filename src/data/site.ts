// Veškerý obsah webu na jednom místě. Struktura odpovídá budoucím kolekcím v CMS.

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

// Ilustrativní čísla – před ostrým spuštěním potvrdí Robert Kubíček.
export const cisla = [
  { hodnota: 25000, plus: true, popis: 'provedených revizí' },
  { hodnota: 1500, plus: true, popis: 'proškolených pracovníků' },
  { hodnota: 20, plus: true, popis: 'let praxe v oboru' },
  { hodnota: 2, plus: false, popis: 'země – Česko i Slovensko' },
];

export const mestaCZ = ['Praha', 'Brno', 'Ostrava', 'Plzeň', 'Olomouc', 'Pardubice', 'Hradec Králové', 'Liberec', 'Ústí nad Labem', 'Karlovy Vary', 'České Budějovice', 'Jihlava', 'Zlín', 'Opava', 'Frýdek‑Místek', 'Havířov', 'Karviná', 'Most', 'Teplice', 'Děčín'];
export const mestaSK = ['Bratislava', 'Trenčín', 'Nitra', 'Žilina', 'Trnava', 'Banská Bystrica', 'Martin', 'Prešov', 'Košice'];

export type Ikona = 'vzv' | 'plosina' | 'vysky' | 'jerab' | 'bozp' | 'pozar' | 'auto' | 'vytah' | 'zakladac' | 'elektro';

export interface Skoleni {
  slug: string; ikona: Ikona; nazev: string; kratce: string; perex: string;
  proKoho: string[]; obsah: string[]; prubeh: string[];
  forma: string; doklad: string; periodicita: string; predpisy: string[]; online: boolean;
}

export const skoleni: Skoleni[] = [
  {
    slug: 'obsluha-vzv', ikona: 'vzv', nazev: 'Obsluha vysokozdvižných vozíků (VZV)',
    kratce: 'Vstupní i opakovací školení řidičů VZV s praktickým zácvikem a ověřením znalostí.',
    perex: 'Připravím obsluhu motorových i elektrických vysokozdvižných vozíků přímo na technice, se kterou ve vašem skladu nebo výrobě skutečně jezdí.',
    proKoho: ['Noví řidiči VZV před prvním nasazením (vstupní školení)', 'Stávající obsluha v pravidelných intervalech (opakovací školení)', 'Sklady, výroba, logistická centra a stavby'],
    obsah: ['Konstrukce a stabilita vozíku, diagram nosnosti', 'Kontrola vozíku před směnou a postup při závadě', 'Bezpečná manipulace s břemenem, jízda ve skladu a mezi lidmi', 'Doplňování paliva a nabíjení trakčních baterií', 'Povinnosti a odpovědnost obsluhy'],
    prubeh: ['Teorie v učebně nebo v zasedačce u vás', 'Praktický zácvik na vašich vozících', 'Test a praktická zkouška jízdy', 'Zápis a doklad o školení pro každého účastníka'],
    forma: 'Prezenčně u vás, teorie od 2027 i online', doklad: 'Záznam o školení a ověření znalostí, průkaz obsluhy',
    periodicita: 'Periodicitu určuje zaměstnavatel; v praxi se postupuje podle zásad ČSN 26 8805, obvykle 1× za 1–2 roky.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103', 'NV č. 378/2001 Sb.', 'ČSN 26 8805'], online: true,
  },
  {
    slug: 'obsluha-pracovnich-plosin', ikona: 'plosina', nazev: 'Obsluha pracovních plošin',
    kratce: 'Praktické zaškolení obsluhy nůžkových, kloubových a teleskopických plošin.',
    perex: 'Plošiny reviduji každý den, takže vím, kde obsluha nejčastěji chybuje. Na školení se naučí plošinu zkontrolovat, bezpečně ustavit a v krizi i nouzově spustit.',
    proKoho: ['Nová obsluha pojízdných zdvihacích pracovních plošin', 'Stávající obsluha na opakovacím školení', 'Stavebnictví, údržba, energetika, půjčovny techniky'],
    obsah: ['Typy plošin a jejich omezení (vítr, svah, únosnost podloží)', 'Kontrola před zahájením práce, deník zdvihacího zařízení', 'Ustavení stroje, podpěry, stabilita', 'Ovládání z koše i ze země, nouzové spuštění', 'Osobní zajištění proti pádu v koši'],
    prubeh: ['Krátká teorie a ukázka na konkrétním stroji', 'Praktická obsluha pod dohledem', 'Ověření znalostí a dovedností', 'Doklad o zaškolení pro daný typ plošiny'],
    forma: 'Prezenčně na vašem stroji', doklad: 'Záznam o zaškolení obsluhy pro konkrétní typ plošiny',
    periodicita: 'Opakovací školení stanoví zaměstnavatel podle návodu výrobce a rizik práce, obvykle 1× za 1–2 roky.',
    predpisy: ['NV č. 378/2001 Sb.', 'NV č. 193/2022 Sb. (pracovní plošiny s výškou zdvihu nad 1,5 m)', 'Návod výrobce plošiny'], online: false,
  },
  {
    slug: 'prace-ve-vyskach', ikona: 'vysky', nazev: 'Práce ve výškách',
    kratce: 'Bezpečná práce ve výškách a nad volnou hloubkou, kotvení a osobní zajištění.',
    perex: 'Pro všechny, kdo pracují na střechách, lešeních, konstrukcích nebo z plošin. Školení stavím na rizicích vašeho konkrétního pracoviště.',
    proKoho: ['Montéři, údržbáři, pokrývači, stavebníci', 'Obsluha plošin a lešení', 'Vedoucí pracovníci, kteří práci ve výšce organizují'],
    obsah: ['Kdy jde o práci ve výšce (od 1,5 m) a nad volnou hloubkou', 'Kolektivní a osobní zajištění proti pádu', 'Kotvicí body, kontrola a evidence OOPP', 'Postup po zachycení pádu a záchrana', 'Rizika konkrétního pracoviště'],
    prubeh: ['Teorie s praktickými ukázkami výstroje', 'Nácvik nasazení a kontroly postroje', 'Ověření znalostí testem', 'Záznam o školení do vaší dokumentace'],
    forma: 'Prezenčně, teorie od 2027 i online', doklad: 'Záznam o školení s ověřením znalostí',
    periodicita: 'Periodicitu určuje zaměstnavatel podle rizik; doporučuji 1× ročně.',
    predpisy: ['NV č. 362/2005 Sb.', 'Zákoník práce č. 262/2006 Sb., § 103'], online: true,
  },
  {
    slug: 'jerabnici-a-vazaci', ikona: 'jerab', nazev: 'Jeřábníci a vazači břemen',
    kratce: 'Teorie i praxe podle typu jeřábu, vázacích prostředků a vašeho pracoviště.',
    perex: 'Školím nové i stávající jeřábníky a vazače. Praxi děláme na jeřábu a s vázacími prostředky, které u vás opravdu používáte.',
    proKoho: ['Noví jeřábníci a vazači břemen', 'Stávající obsluha na opakovacím školení', 'Výroba, sklady a stavby s jeřáby a kladkostroji'],
    obsah: ['Obsluha konkrétního typu jeřábu a kontrola před prací', 'Volba, kontrola a vyřazování vázacích prostředků', 'Bezpečné vázání, zvedání a přemisťování břemen', 'Dorozumívací znamení jeřábník – vazač', 'Pohyb osob v okolí břemene'],
    prubeh: ['Teorie s ukázkami vázacích prostředků', 'Praktický nácvik na vašem pracovišti', 'Ověření znalostí a dovedností', 'Doklad o školení podle rozsahu'],
    forma: 'Prezenčně u vás', doklad: 'Záznam o školení a ověření znalostí',
    periodicita: 'Pravidelně podle NV č. 193/2022 Sb., provozní dokumentace a místních předpisů; lhůtu vám nastavím a pohlídám.',
    predpisy: ['NV č. 193/2022 Sb.', 'ČSN ISO 12480‑1', 'NV č. 378/2001 Sb.'], online: false,
  },
  {
    slug: 'bozp', ikona: 'bozp', nazev: 'Školení BOZP',
    kratce: 'Vstupní a periodické školení bezpečnosti práce na míru vašim pozicím.',
    perex: 'Žádné uspávání předpisy. Školení BOZP přizpůsobím pracovním pozicím a rizikům vašeho provozu, od kanceláře po výrobu a sklad.',
    proKoho: ['Noví zaměstnanci při nástupu', 'Stávající zaměstnanci v pravidelných intervalech', 'Vedoucí pracovníci'],
    obsah: ['Povinnosti zaměstnavatele a zaměstnanců', 'Rizika pracovních pozic a jejich prevence', 'Osobní ochranné pracovní prostředky', 'Pracovní úrazy, první pomoc a evidence', 'Manipulace s břemeny, skladování, nebezpečné látky'],
    prubeh: ['Výklad u vás ve firmě, po skupinách nebo všichni najednou', 'Test znalostí', 'Záznamy a osnovy pro kontrolu inspekce práce', 'Nastavení lhůt dalších školení'],
    forma: 'Prezenčně, od 2027 i online', doklad: 'Záznam o školení, prezenční listina, osnova',
    periodicita: 'Zákoník práce lhůtu nestanoví, určuje ji zaměstnavatel podle rizik; obvykle 1× za 1–2 roky.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103 odst. 2', 'Zákon č. 309/2006 Sb.'], online: true,
  },
  {
    slug: 'pozarni-ochrana', ikona: 'pozar', nazev: 'Školení požární ochrany (PO)',
    kratce: 'Školení zaměstnanců i vedoucích, hasicí přístroje, evakuace.',
    perex: 'Spojím ho se školením BOZP, takže zaměstnance nemusíte posílat dvakrát. Naučí se, jak požáru předejít a co dělat, když vznikne.',
    proKoho: ['Všichni zaměstnanci', 'Vedoucí zaměstnanci', 'Firmy, které chtějí BOZP a PO vyřešit najednou'],
    obsah: ['Základní předpisy a kategorie činností', 'Třídy požáru, hasicí prostředky a jejich použití', 'Postup při vzniku požáru, ohlášení, evakuace', 'Povinnosti statutárních orgánů a zaměstnanců', 'Bezpečnostní značení'],
    prubeh: ['Výklad s ukázkou hasicích přístrojů', 'Test znalostí', 'Záznam o školení'],
    forma: 'Prezenčně, od 2027 i online', doklad: 'Záznam o školení o požární ochraně',
    periodicita: 'Zaměstnanci nejméně 1× za 2 roky, vedoucí zaměstnanci 1× za 3 roky (§ 23 vyhlášky č. 246/2001 Sb.).',
    predpisy: ['Zákon č. 133/1985 Sb. o požární ochraně', 'Vyhláška č. 246/2001 Sb. ve znění vyhl. č. 467/2025 Sb.'], online: true,
  },
  {
    slug: 'ridici-referenti', ikona: 'auto', nazev: 'Řidiči referentských vozidel',
    kratce: 'Pro zaměstnance, kteří řídí služební nebo vlastní auto při práci.',
    perex: 'Školení pro všechny, kdo za volantem plní pracovní úkoly. Povinnost vyplývá ze zákoníku práce a pojišťovny se na ni při nehodě ptají.',
    proKoho: ['Zaměstnanci se služebními vozidly', 'Zaměstnanci, kteří na pracovní cesty jezdí vlastním autem', 'Firmy s vozovým parkem'],
    obsah: ['Pravidla provozu a novinky v legislativě', 'Zásady bezpečné a defenzivní jízdy', 'Povinnosti řidiče a zaměstnavatele', 'Postup při dopravní nehodě a pojistné události'],
    prubeh: ['Výklad pro celou skupinu řidičů najednou', 'Test znalostí', 'Záznam o školení'],
    forma: 'Prezenčně, od 2027 i online', doklad: 'Záznam o školení s ověřením znalostí',
    periodicita: 'Lhůtu určuje zaměstnavatel ve vnitřním předpisu, obvykle 1× ročně.',
    predpisy: ['Zákoník práce č. 262/2006 Sb., § 103', 'Zákon č. 361/2000 Sb. o silničním provozu'], online: true,
  },
];

export interface Revize {
  slug: string; ikona: Ikona; nazev: string; kratce: string; perex: string;
  zarizeni: string[]; ukony: { nazev: string; popis: string }[];
  lhuty: string; predpisy: string[]; pripravit: string[];
}

export const revize: Revize[] = [
  {
    slug: 'zdvihaci-zarizeni-a-plosiny', ikona: 'plosina', nazev: 'Zdvihací zařízení a pracovní plošiny',
    kratce: 'Revize a zkoušky pracovních plošin, nakládacích jeřábů, kladkostrojů a zvedáků.',
    perex: 'Zreviduji zdvihací i elektrickou část stroje při jedné návštěvě. Protokol dostanete hned na místě, stroj může pokračovat v práci.',
    zarizeni: ['Pracovní plošiny s výškou zdvihu nad 1,5 m (nůžkové, kloubové, teleskopické, na podvozku auta)', 'Nakládací jeřáby (hydraulické ruky)', 'Kladkostroje a zdvihadla do 1 000 kg', 'Zdvihací stoly, nakládací a sklopné rampy', 'Dílenské automobilové zvedáky', 'Technologické manipulátory'],
    ukony: [
      { nazev: 'Revize', popis: 'Ověření technického stavu a bezpečnosti zařízení včetně dokumentace, pravidelně i po opravě nebo přemístění.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkoušky podle NV č. 193/2022 Sb. a návodu výrobce.' },
      { nazev: 'Kontrola', popis: 'Průběžná kontrola mezi revizemi, nejpozději po 3 měsících.' },
    ],
    lhuty: 'Pracovní plošiny: kontrola nejpozději po 3 měsících, zkouška 1× ročně. Nakládací jeřáby: revize 1× ročně, zkouška 1× za 2 roky (u jeřábů starších 14 let zkouška každý rok). Kratší lhůty může stanovit výrobce. Termín dalšího úkonu uvedu v protokolu.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb. (vyhrazená zdvihací zařízení)', 'NV č. 378/2001 Sb. (nevyhrazená zdvihací zařízení)', 'ČSN ISO 9927‑1, ČSN ISO 12480‑1, ČSN ISO 4309'],
    pripravit: ['Typ a výrobní číslo stroje (foto štítku)', 'Poslední revizní zprávu a deník zdvihacího zařízení', 'Přístup ke stroji a obsluhu na místě'],
  },
  {
    slug: 'stavebni-vytahy', ikona: 'vytah', nazev: 'Stavební výtahy',
    kratce: 'Revize a zkoušky stavebních výtahů pro přepravu osob a nákladu.',
    perex: 'Stavební výtah musí mít platnou revizi dřív, než na něj nastoupí první člověk. Přijedu na stavbu a domluvíme se podle postupu výstavby.',
    zarizeni: ['Stavební výtahy pro přepravu osob a nákladu', 'Výtahy po montáži, přestavbě nebo prodloužení dráhy'],
    ukony: [
      { nazev: 'Revize po montáži', popis: 'Před uvedením do provozu na nové stavbě.' },
      { nazev: 'Pravidelná revize', popis: 'V průběhu provozu podle předpisů a dokumentace výrobce.' },
      { nazev: 'Zkouška', popis: 'Funkční a zatěžovací zkoušky včetně zachycovačů, nejméně 1× ročně.' },
    ],
    lhuty: 'Revize po každé montáži. Kontrola nejpozději po 3 měsících a zkouška nejméně 1× ročně (NV č. 193/2022 Sb.), případně častěji podle výrobce. Lhůty vám pohlídám.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'Dokumentace výrobce'],
    pripravit: ['Typ výtahu a foto výrobního štítku', 'Místo stavby a výšku zdvihu', 'Poslední revizní zprávu, pokud existuje'],
  },
  {
    slug: 'regalove-zakladace', ikona: 'zakladac', nazev: 'Regálové zakladače',
    kratce: 'Revize a kontroly zakladačů ve výškových a automatizovaných skladech.',
    perex: 'Podle provedení zakladače a jeho dokumentace upřesním, jaký úkon je potřeba, a domluvíme termín tak, aby sklad stál co nejkratší dobu.',
    zarizeni: ['Ručně ovládané regálové zakladače', 'Automatické zakladače ve výškových skladech', 'Zakladače s kabinou pro obsluhu'],
    ukony: [
      { nazev: 'Kontrola a revize', popis: 'Mechanická i elektrická část, pojezdy, zdvih, bezpečnostní prvky.' },
      { nazev: 'Zkouška', popis: 'Koncové vypínače, brzdy, nouzové zastavení, nejméně 1× za 2 roky.' },
    ],
    lhuty: 'Zakladače se svisle pohyblivým stanovištěm obsluhy jsou vyhrazená zařízení I. třídy: kontrola nejpozději po 3 měsících, revize 1× ročně, zkouška 1× za 2 roky (NV č. 193/2022 Sb.).',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 193/2022 Sb.', 'ČSN EN 528', 'Dokumentace výrobce'],
    pripravit: ['Typ a počet zakladačů', 'Provozní dokumentaci a poslední protokol', 'Okno, kdy může zakladač stát'],
  },
  {
    slug: 'elektricka-zarizeni', ikona: 'elektro', nazev: 'Elektrická zařízení',
    kratce: 'Revize elektrických částí strojů, instalací do 1 kV a hromosvodů.',
    perex: 'Elektrickou část zdvihacího zařízení zreviduji spolu se strojní, takže nemusíte shánět dva techniky.',
    zarizeni: ['Elektrická výzbroj zdvihacích zařízení a plošin', 'Elektrická zařízení strojů', 'Elektrické instalace do 1 kV AC / 1,5 kV DC', 'Hromosvody (ochrana před bleskem)'],
    ukony: [
      { nazev: 'Výchozí revize', popis: 'Před uvedením nového zařízení do provozu.' },
      { nazev: 'Pravidelná revize', popis: 'V lhůtách podle prostředí a druhu zařízení.' },
    ],
    lhuty: 'Lhůty závisí na prostředí a druhu zařízení, zpravidla 1 až 5 let. Termín další revize je vždy v revizní zprávě.',
    predpisy: ['Zákon č. 250/2021 Sb.', 'NV č. 190/2022 Sb.', 'NV č. 194/2022 Sb.', 'ČSN 33 1500, ČSN 33 2000‑6'],
    pripravit: ['Seznam zařízení a místo', 'Poslední revizní zprávy', 'Projektovou dokumentaci, pokud je'],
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
    cislo: '3820/7/22/R,Z-ZZ-b,c,d', vydal: 'Technická inspekce České republiky', vydano: '19. 1. 2022', platnost: '19. 1. 2027', stav: 'obnova',
    rozsahPozn: 'Rozsah je přepsaný přesně z osvědčení. Podle platného NV č. 193/2022 Sb. jsou vyhrazené pracovní plošiny s motorickým pohonem a výškou zdvihu nad 1,5 m a stavební výtahy pro přepravu osob a nákladu.',
    rozsah: ['Jeřáby nad 5 000 kg – nakládací jeřáby (b5)', 'Pohyblivé pracovní plošiny s výškou zdvihu nad 3 m na pohyblivém podvozku (c1)', 'Stavební výtahy s výškou zdvihu nad 3 m s dopravou osob (d)'],
    coZnamena: 'Státem ověřená odborná způsobilost k provádění revizí a revizních zkoušek vyhrazených zdvihacích zařízení. Bez tohoto osvědčení nesmí revizi pracovní plošiny, nakládacího jeřábu ani stavebního výtahu nikdo podepsat.',
    predpis: 'Zákon č. 250/2021 Sb., NV č. 193/2022 Sb.', pdf: '/pdf/osvedceni-zz.pdf', nahled: '/img/osvedceni/osvedceni-zz.webp', stranky: ['/img/osvedceni/osvedceni-zz-s1.webp', '/img/osvedceni/osvedceni-zz-s2.webp'], zeme: 'CZ',
  },
  {
    slug: 'revize-elektrickych-zarizeni', nazev: 'Revize vyhrazených elektrických zařízení', typ: 'Osvědčení TIČR',
    cislo: '13452/7/22/R-EZ-E2A', vydal: 'Technická inspekce České republiky', vydano: '18. 1. 2022', platnost: '18. 1. 2027', stav: 'obnova',
    rozsah: ['E2A: zařízení do 1 kV AC / 1,5 kV DC', 'Včetně ochrany před bleskem a statickou elektřinou (hromosvody)', 'V prostředí bez nebezpečí výbuchu'],
    coZnamena: 'Oprávnění podepisovat revizní zprávy elektrických zařízení. Díky tomu zreviduji zdvihací i elektrickou část stroje při jedné návštěvě.',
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
  { q: 'Jak často se musí revidovat pracovní plošina nebo jeřáb?', a: 'Podle nařízení vlády č. 193/2022 Sb. se pracovní plošina kontroluje nejpozději po 3 měsících a zkouší jednou ročně. Nakládací jeřáb má revizi jednou ročně a zkoušku jednou za 2 roky. Výrobce může stanovit lhůty kratší. Přesný termín další revize vždy najdete v protokolu, a pokud chcete, pohlídám ho za vás.' },
  { q: 'Přijedete k nám?', a: 'Ano. Revize i školení dělám přímo u vás: ve skladu, ve výrobě nebo na stavbě. Jezdím po celé České republice a po Slovensku.' },
  { q: 'Kolik to stojí?', a: 'Cena záleží na počtu strojů nebo účastníků, místě a rozsahu. Pošlete poptávku a do druhého pracovního dne dostanete konkrétní nabídku. Fakturuji vždy po provedení práce.' },
  { q: 'Jaký doklad po školení dostaneme?', a: 'Každý účastník dostane záznam o školení s ověřením znalostí, u obsluhy techniky podle typu školení i průkaz. Rozsah a druh dokladu vám potvrdím předem.' },
  { q: 'Kdy dostanu revizní zprávu?', a: 'Protokol vytisknu přímo na místě, takže zůstane u stroje. Elektronickou verzi pošlu e‑mailem.' },
  { q: 'Zreviduje elektro i strojní část najednou?', a: 'Ano. Mám osvědčení na revize zdvihacích i elektrických zařízení, takže obojí udělám při jedné návštěvě a s jedním protokolem.' },
  { q: 'Děláte revize i na Slovensku?', a: 'Ano, mám slovenské osvědčení revizního technika zdvihacích zařízení. U strojů, které se přesouvají mezi ČR a SR, předem upřesním, jaký doklad je pro kterou zemi potřeba.' },
  { q: 'Bude možné školení absolvovat online?', a: 'Od ledna 2027 spouštím e‑learning. Teorii BOZP, PO, řidičů referentů a VZV zvládnou zaměstnanci z počítače nebo z mobilu. Praktická část obsluhy techniky dál probíhá u vás.' },
  { q: 'Můžete nám hlídat termíny?', a: 'Ano. Při poptávce zaškrtněte „Pohlídat termín“ a před vypršením revize nebo školení se vám ozvu sám.' },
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
  { src: 'img_2305', alt: 'Kloubová pracovní plošina před revizí', w: 565, h: 753 },
  { src: '20130606_103443', alt: 'Revizní technik na výškové konstrukci', w: 960, h: 540 },
  { src: 'img_2352', alt: 'Závěsná plošina u komína elektrárny', w: 565, h: 753 },
  { src: 'img_2303', alt: 'Kloubové plošiny proti obloze', w: 753, h: 565 },
  { src: 'img_2328', alt: 'Závěsné lávky na střeše elektrárny', w: 753, h: 565 },
  { src: 'img_2338', alt: 'Chladicí věže elektrárny z pracovní lávky', w: 753, h: 565 },
  { src: '20130925_131605', alt: 'Fasádní plošina při práci', w: 960, h: 540 },
  { src: 'img_2291', alt: 'Stavební výtah v betonové šachtě', w: 513, h: 705 },
];
