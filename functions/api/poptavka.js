// Cloudflare Pages Function: příjem poptávky.
// Volitelné bindingy (nastavují se v Cloudflare dashboardu → Pages → Settings):
//   KV namespace  POPTAVKY        – ukládání poptávek (zobrazí se v /admin)
//   Secret        RESEND_API_KEY  – odeslání e‑mailu přes Resend (https://resend.com)
//   Variable      MAIL_TO         – adresa příjemce (výchozí info@skoleniarevize.cz)
//   Variable      MAIL_FROM       – odesílatel ověřený v Resendu (např. web@skoleniarevize.cz)
const POLE = ['typ', 'jmeno', 'firma', 'email', 'telefon', 'sluzba', 'pocet', 'misto', 'termin', 'doklady', 'fakturace', 'zprava', 'hlidat', 'zarizeni', 'provozovatel', 'najemce', 'vyrobni', 'evidencni', 'rok'];
const POVINNE = { skoleni: ['jmeno', 'firma', 'email', 'telefon', 'sluzba', 'pocet'], revize: ['jmeno', 'firma', 'email', 'telefon', 'sluzba', 'zarizeni', 'misto'] };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (body.web) return json({ ok: true }); // honeypot – tiše zahodit
  const typ = body.typ === 'revize' ? 'revize' : 'skoleni';
  const data = { typ };
  for (const k of POLE) if (body[k] != null && k !== 'typ') data[k] = String(body[k]).slice(0, 2000).trim();
  for (const k of POVINNE[typ]) if (!data[k]) return json({ ok: false, error: 'missing_' + k }, 422);
  if (!/^\S+@\S+\.\S+$/.test(data.email)) return json({ ok: false, error: 'bad_email' }, 422);

  const id = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomUUID().slice(0, 8);
  const zaznam = { id, prijato: new Date().toISOString(), ip_zeme: request.cf?.country || '', ...data };
  let ulozeno = false, odeslano = false;

  if (env.POPTAVKY) { await env.POPTAVKY.put('poptavka:' + id, JSON.stringify(zaznam)); ulozeno = true; }
  if (env.RESEND_API_KEY) {
    const rows = Object.entries(data).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6678">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('');
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.MAIL_FROM || 'web@skoleniarevize.cz', to: [env.MAIL_TO || 'info@skoleniarevize.cz'], reply_to: data.email,
        subject: `Nová poptávka ${typ === 'revize' ? 'revize' : 'školení'}: ${data.sluzba} – ${data.firma}`,
        html: `<h2>Nová poptávka z webu</h2><table>${rows}</table>`,
      }),
    });
    odeslano = res.ok;
  }
  if (!ulozeno && !odeslano) return json({ ok: false, error: 'backend_not_configured' }, 503);
  return json({ ok: true, id });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
