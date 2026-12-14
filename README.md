# skoleniarevize.cz – nový web (testovací náhled)
## ⚠️ TESTOVACÍ VERZE – před ostrým spuštěním odstranit zákaz indexace

Web je teď zveřejněný jen jako test a vyhledávače ho nesmí indexovat. Před spuštěním na ostré doméně je nutné:

1. Smazat řádek `<meta name="robots" content="noindex, nofollow" />` v `src/layouts/Base.astro`.
2. V `public/robots.txt` nahradit `Disallow: /` za `Allow: /` (a přidat odkaz na sitemap).
3. V `public/_headers` (Cloudflare) odstranit hlavičku `X-Robots-Tag: noindex`.

## GitHub Pages (testovací náhled)

Repozitář `gmprague-arch/skoleniarevize` → adresa `https://gmprague-arch.github.io/skoleniarevize/`.
Po každém nahrání do větve `main` se web sám sestaví (`.github/workflows/pages.yml`):
`npm run build` → `scripts/github-pages.py` (relativní cesty, aby web fungoval v podsložce) → nasazení.
Jednorázově je potřeba v repozitáři zapnout **Settings → Pages → Source: GitHub Actions**.
Na GitHub Pages neběží funkce v `functions/`, takže formulář poptávky použije zálohu (předvyplněný e‑mail).


Astro 7, statický web + Cloudflare Pages Functions pro poptávky. Bez cookies, noindex.

## Nasazení na Cloudflare Pages

### A) Nejrychleji (jen statický náhled, formuláře spadnou do zálohy přes e‑mail)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets**.
2. Název projektu např. `skoleniarevize-test`, nahrát **obsah** složky `dist` (rozbalený `skoleniarevize-dist.zip`).
3. Hotovo – adresa `https://skoleniarevize-test.pages.dev`.

### B) Plná verze včetně příjmu poptávek (doporučeno)
```bash
npm install
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name skoleniarevize-test
```
(Wrangler při deployi z kořene projektu přibalí i složku `functions/`.)

Pak v Pages → Settings:
- **KV namespace binding** `POPTAVKY` → poptávky se ukládají a jsou vidět na `/admin`.
- **Secret** `RESEND_API_KEY` (+ proměnné `MAIL_FROM`, `MAIL_TO`) → poptávky chodí e‑mailem na info@skoleniarevize.cz.
- **Zero Trust → Access → Application** na cesty `/admin*` a `/api/admin*`, povolit jen Mirkův e‑mail, zapnout 2FA. Bez Access vrací administrace 403.
- **Web Analytics** → zapnout pro projekt (bez cookies), případně vložit token do `src/layouts/Base.astro`.

## Kde se mění obsah
Vše je v `src/data/site.ts` (školení, revize, osvědčení, FAQ, legislativa, města, čísla).
Struktura odpovídá budoucím kolekcím CMS – po založení GitHub repozitáře lze napojit git‑based CMS (Keystatic / Sveltia) s přihlášením přes GitHub a 2FA.

## K potvrzení před ostrým spuštěním
- Počítadla (25 000+ revizí, 1 500+ proškolených, 20+ let) jsou ilustrativní.
- Sliby „nabídka do 2 pracovních dnů“ a „protokol vytištěn na místě“ – potvrdit s Robertem.
- Osvědčení TIČR ZZ a Elektro platí do 19. / 18. 1. 2027 – vyměnit za obnovená.
- Odebrat `noindex` (Base.astro, public/_headers, public/robots.txt).
