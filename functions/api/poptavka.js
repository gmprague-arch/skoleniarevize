// Cloudflare Pages Function: příjem poptávky (jen na ostré doméně; na testovacím webu jde poptávka přes Web3Forms).
// Volitelné bindingy (nastavují se v Cloudflare dashboardu → Pages → Settings):
//   KV namespace  POPTAVKY        – ukládání poptávek (zobrazí se v /admin)
//   Secret        RESEND_API_KEY  – odeslání e‑mailu přes Resend (https://resend.com)
//   Variable      MAIL_TO         – adresa příjemce (výchozí info@skoleniarevize.cz)
//   Variable      MAIL_FROM       – odesílatel ověřený v Resendu (např. web@skoleniarevize.cz)
//   Variable      NABIDKA_DNY     – za kolik pracovních dnů se ozveme (věta v kopii zákazníkovi, výchozí 2)
//   Variable      KOPIE_ZAKAZNIKOVI – "ne" vypne kopii poptávky zákazníkovi (jinak se posílá, pokud zadal e‑mail)
const POLE = ['typ', 'volba', 'jmeno', 'firma', 'ico', 'email', 'telefon', 'sluzba', 'pocet', 'polozky', 'jine', 'popis', 'misto', 'termin', 'doklady', 'fakturace', 'zprava', 'hlidat', 'konec_platnosti', 'zarizeni', 'provozovatel', 'najemce', 'vyrobni', 'evidencni', 'rok'];
const POVINNE = ['jmeno', 'firma', 'email', 'telefon'];
const NAZVY = { typ: 'Typ', volba: 'Volba', jmeno: 'Kontaktní osoba', firma: 'Firma', ico: 'IČO', email: 'E‑mail', telefon: 'Telefon', sluzba: 'Služby', pocet: 'Počet celkem', polozky: 'Položky', jine: 'Jiné', popis: 'S čím poradit', misto: 'Místo', termin: 'Preferovaný termín', fakturace: 'Fakturační adresa', zprava: 'Poznámka', hlidat: 'Hlídat termíny', konec_platnosti: 'Konec platnosti', zarizeni: 'Zařízení / popis' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EMAIL = /^\S+@\S+\.\S+$/;

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (body.web) return json({ ok: true }); // honeypot – tiše zahodit
  const poradit = body.volba === 'poradit' || body.typ === 'poradit';
  const data = {};
  for (const k of POLE) if (body[k] != null && String(body[k]).trim() !== '') data[k] = String(body[k]).slice(0, 2000).trim();
  data.typ = poradit ? 'poradit' : ['revize', 'skoleni', 'kombinace'].includes(data.typ) ? data.typ : 'kombinace';

  if (poradit) {
    // „Nevím, poraďte mi“: stačí e‑mail nebo telefon, ostatní nepovinné
    const telOk = (data.telefon || '').replace(/\D/g, '').length >= 9;
    if (data.email && !EMAIL.test(data.email)) return json({ ok: false, error: 'bad_email' }, 422);
    if (!data.email && !telOk) return json({ ok: false, error: 'missing_kontakt' }, 422);
  } else {
    for (const k of POVINNE) if (!data[k]) return json({ ok: false, error: 'missing_' + k }, 422);
    if (!EMAIL.test(data.email)) return json({ ok: false, error: 'bad_email' }, 422);
    if (!data.sluzba && !data.zarizeni && !data.jine) return json({ ok: false, error: 'missing_polozky' }, 422);
  }

  const id = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomUUID().slice(0, 8);
  const zaznam = { id, prijato: new Date().toISOString(), ip_zeme: request.cf?.country || '', ...data };
  let ulozeno = false, odeslano = false;

  if (env.POPTAVKY) { await env.POPTAVKY.put('poptavka:' + id, JSON.stringify(zaznam)); ulozeno = true; }
  if (env.RESEND_API_KEY) {
    const from = env.MAIL_FROM || 'web@skoleniarevize.cz';
    const rows = Object.entries(data).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6678;vertical-align:top">${esc(NAZVY[k] || k)}</td><td style="padding:4px 0;white-space:pre-line"><b>${esc(v)}</b></td></tr>`).join('');
    const kdo = data.firma || data.jmeno || data.email || data.telefon;
    const subject = poradit ? `Nová poptávka „Poraďte mi“: ${kdo}` : `Nová poptávka: ${data.sluzba || 'bez položek'} – ${kdo}`;
    const res = await send(env.RESEND_API_KEY, { from, to: [env.MAIL_TO || 'info@skoleniarevize.cz'], reply_to: data.email || undefined, subject, html: `<h2>Nová poptávka z webu</h2><table>${rows}</table>` });
    odeslano = res.ok;

    // Kopie zákazníkovi: jen když zadal e‑mail (s jen telefonem se nic neposílá)
    if (odeslano && data.email && env.KOPIE_ZAKAZNIKOVI !== 'ne') {
      const dny = parseInt(env.NABIDKA_DNY || '2', 10) || 2;
      const lhuta = `Ozveme se do ${dny} ${dny === 1 ? 'pracovního dne' : 'pracovních dnů'}.`;
      const hlid = data.hlidat ? '<p>Termíny revizí a školení za vás pohlídáme. Ozveme se vám dřív, než platnost skončí.</p>' : '';
      await send(env.RESEND_API_KEY, {
        from, to: [data.email], reply_to: env.MAIL_TO || 'info@skoleniarevize.cz',
        subject: 'Děkujeme za poptávku – Školení a revize',
        html: `<p>Dobrý den${data.jmeno ? ', ' + esc(data.jmeno) : ''},</p><p>děkujeme za vaši poptávku. <b>${esc(lhuta)}</b></p>${hlid}<p>Pro kontrolu posíláme kopii toho, co jste nám poslali:</p><table>${rows}</table><p>Spěcháte? Volejte +420 602 713 877.</p><p>S pozdravem<br>REVIZE KUBÍČEK s.r.o.</p>`,
      }).catch(() => {});
    }
  }
  if (!ulozeno && !odeslano) return json({ ok: false, error: 'backend_not_configured' }, 503);
  return json({ ok: true, id });
}

function send(key, msg) {
  return fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(msg) });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
