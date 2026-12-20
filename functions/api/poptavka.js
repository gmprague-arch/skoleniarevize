// Cloudflare Pages Function: příjem poptávky (jen na ostré doméně; na testovacím webu jde poptávka přes Web3Forms).
// Volitelné bindingy (nastavují se v Cloudflare dashboardu → Pages → Settings):
//   KV namespace  POPTAVKY        – ukládání poptávek (zobrazí se v /admin)
//   Secret        RESEND_API_KEY  – odeslání e‑mailu přes Resend (https://resend.com)
//   Variable      MAIL_TO         – příjemci, víc adres oddělte čárkou (např. info@skoleniarevize.cz,mirek@…); výchozí info@skoleniarevize.cz
//   Variable      MAIL_BCC        – skrytá kopie (Robert ji nevidí), víc adres oddělte čárkou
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
    const from = env.MAIL_FROM || 'Web skoleniarevize.cz <web@skoleniarevize.cz>';
    const rows = Object.entries(data).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6678;vertical-align:top">${esc(NAZVY[k] || k)}</td><td style="padding:4px 0;white-space:pre-line"><b>${esc(v)}</b></td></tr>`).join('');
    const kdo = data.firma || data.jmeno || data.email || data.telefon;
    const komu = (env.MAIL_TO || 'info@skoleniarevize.cz').split(',').map((a) => a.trim()).filter(Boolean);
    const subject = `🚨 ALARM – ${poradit ? 'PORADIT' : 'NOVÁ POPTÁVKA'}: volejte ${data.telefon || data.email} – ${kdo}`;
    const bcc = (env.MAIL_BCC || '').split(',').map((a) => a.trim()).filter(Boolean);
    const res = await send(env.RESEND_API_KEY, { from, to: komu, bcc: bcc.length ? bcc : undefined, reply_to: data.email || undefined, subject, html: alarm(data, rows, poradit) });
    odeslano = res.ok;

    // Kopie zákazníkovi: jen když zadal e‑mail (s jen telefonem se nic neposílá)
    if (odeslano && data.email && env.KOPIE_ZAKAZNIKOVI !== 'ne') {
      const dny = parseInt(env.NABIDKA_DNY || '2', 10) || 2;
      const lhuta = `Ozveme se do ${dny} ${dny === 1 ? 'pracovního dne' : 'pracovních dnů'}.`;
      const hlid = data.hlidat ? '<p>Termíny revizí a školení za vás pohlídáme. Ozveme se vám dřív, než platnost skončí.</p>' : '';
      await send(env.RESEND_API_KEY, {
        from, to: [data.email], reply_to: komu[0],
        subject: 'Děkujeme za poptávku – Školení a revize',
        html: `<p>Dobrý den${data.jmeno ? ', ' + esc(data.jmeno) : ''},</p><p>děkujeme za vaši poptávku. <b>${esc(lhuta)}</b></p>${hlid}<p>Pro kontrolu posíláme kopii toho, co jste nám poslali:</p><table>${rows}</table><p>Spěcháte? Volejte +420 602 713 877.</p><p>S pozdravem<br>REVIZE KUBÍČEK s.r.o.</p>`,
      }).catch(() => {});
    }
  }
  if (!ulozeno && !odeslano) return json({ ok: false, error: 'backend_not_configured' }, 503);
  return json({ ok: true, id });
}

// E‑mail pro Roberta: červený pruh „alarm“, velká tlačítka Zavolat a Odpovědět, pod tím všechny údaje.
function alarm(d, rows, poradit) {
  const tel = (d.telefon || '').replace(/[^\d+]/g, '');
  const btn = (href, text, bg) => `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:14px 22px;border-radius:999px;background:${bg};color:#fff;font:700 17px Arial,sans-serif;text-decoration:none">${text}</a>`;
  return `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;color:#0a1120">
  <div style="background:#d61f1f;color:#fff;padding:18px 22px;border-radius:14px 14px 0 0;font:800 22px Arial,sans-serif">🚨 ${poradit ? 'Zákazník chce poradit' : 'Nová poptávka'}<div style="font:600 14px Arial,sans-serif;opacity:.9;margin-top:4px">z webu skoleniarevize.cz</div></div>
  <div style="border:2px solid #d61f1f;border-top:0;border-radius:0 0 14px 14px;padding:20px 22px">
    <p style="margin:0 0 6px;font-size:16px"><b>Ozvěte se zákazníkovi co nejdřív.</b></p>
    <p style="margin:0 0 16px;font-size:20px"><b>${esc(d.firma || d.jmeno || '')}</b>${d.jmeno && d.firma ? ' · ' + esc(d.jmeno) : ''}</p>
    ${tel ? btn('tel:' + tel, '📞 Zavolat ' + esc(d.telefon), '#d61f1f') : ''}${d.email ? btn('mailto:' + encodeURIComponent(d.email) + '?subject=' + encodeURIComponent('Vaše poptávka – Školení a revize'), '✉️ Odpovědět e‑mailem', '#1f6fd6') : ''}
    <table style="margin-top:14px;font-size:15px">${rows}</table>
  </div>
  <p style="margin:12px 0 0;text-align:center;font-size:13px;color:#5b6678">Odesláno z formuláře na webu <a href="https://www.skoleniarevize.cz" style="color:#1f6fd6">skoleniarevize.cz</a> · Školení a revize, REVIZE KUBÍČEK s.r.o.</p></div>`;
}

function send(key, msg) {
  return fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(msg) });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
