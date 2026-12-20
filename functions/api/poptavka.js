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
    const rows = Object.entries(data).map(([k, v]) => `<tr><td width="170" style="padding:8px 14px 8px 0;border-bottom:1px solid #e3e8ef;color:#5b6678;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:14px">${esc(NAZVY[k] || k)}</td><td style="padding:8px 0;border-bottom:1px solid #e3e8ef;white-space:pre-line;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0a1120">${esc(v)}</td></tr>`).join('');
    const kdo = data.firma || data.jmeno || data.email || data.telefon;
    const komu = (env.MAIL_TO || 'info@skoleniarevize.cz').split(',').map((a) => a.trim()).filter(Boolean);
    const subject = `🚨 ${poradit ? 'Žádost o radu' : 'Poptávka'}: ${kdo}${data.sluzba ? ' – ' + data.sluzba : ''}`;
    const bcc = (env.MAIL_BCC || '').split(',').map((a) => a.trim()).filter(Boolean);
    const jmenoOd = (data.jmeno || data.firma || 'Zákazník').replace(/[<>"@,;]/g, '').slice(0, 60);
    const adresaOd = (from.match(/<([^>]+)>/) || [, from])[1];
    const res = await send(env.RESEND_API_KEY, { from: `${jmenoOd} (skoleniarevize.cz) <${adresaOd}>`, to: komu, bcc: bcc.length ? bcc : undefined, reply_to: data.email || undefined, subject, html: alarm(data, rows, poradit) });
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

// E‑mail pro Roberta: klidný bílý vzhled, tenká modrá linka, nenápadný odkaz Zavolat, pod tím přehled poptávky.
// Robert odpovídá tlačítkem Odpovědět v Gmailu (reply_to = zákazník), poptávka tak zůstane v historii.
// Pozor na Gmail: zahodí celý style, když v něm je zkratka `font:`. Proto jen tabulky, bgcolor a rozepsané vlastnosti.
function alarm(d, rows, poradit) {
  const tel = (d.telefon || '').replace(/[^\d+]/g, '');
  const F = 'font-family:Arial,Helvetica,sans-serif;';
  const kdo = esc(d.firma || d.jmeno || d.email || d.telefon || '');
  const kontakt = [tel ? `Zavolat: <a href="tel:${tel}" style="color:#1b84e0;text-decoration:none;font-weight:bold">${esc(d.telefon)}</a>` : '', d.email ? `E‑mail: <a href="mailto:${esc(d.email)}" style="color:#1b84e0;text-decoration:none">${esc(d.email)}</a>` : ''].filter(Boolean).join('&nbsp;&nbsp;·&nbsp;&nbsp;');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;margin:0 auto"><tr><td bgcolor="#ffffff" style="background-color:#ffffff;border-top:3px solid #1b84e0;padding:22px 4px 8px;${F}color:#0a1120">
    <div style="${F}font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#1b84e0;font-weight:bold">${poradit ? 'Žádost o radu' : 'Poptávka'} z webu skoleniarevize.cz</div>
    <div style="${F}font-size:21px;font-weight:bold;color:#0a1120;margin-top:6px">${kdo}${d.jmeno && d.firma ? '<span style="font-weight:normal;color:#5b6678"> · ' + esc(d.jmeno) + '</span>' : ''}</div>
    <div style="${F}font-size:15px;color:#0a1120;margin-top:8px">${kontakt}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;border-top:1px solid #e3e8ef;${F}font-size:15px;color:#0a1120">${rows}</table>
    <p style="margin:18px 0 0;${F}font-size:13px;color:#5b6678">Na poptávku odpovíte tlačítkem Odpovědět, e‑mail půjde přímo zákazníkovi.</p>
  </td></tr></table>`;
}

function send(key, msg) {
  return fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(msg) });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
