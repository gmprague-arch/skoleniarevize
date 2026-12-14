// Seznam poptávek pro administraci. Chráněno Cloudflare Access (přihlášení + 2FA).
// Bez nastaveného Access aplikace na /admin* a /api/admin* vrací 403.
export async function onRequestGet({ request, env }) {
  const user = request.headers.get('cf-access-authenticated-user-email');
  if (!user) return new Response('Přístup jen přes Cloudflare Access.', { status: 403 });
  if (!env.POPTAVKY) return Response.json({ user, items: [], note: 'KV POPTAVKY není připojené' });
  const list = await env.POPTAVKY.list({ prefix: 'poptavka:', limit: 500 });
  const items = (await Promise.all(list.keys.map((k) => env.POPTAVKY.get(k.name, 'json')))).filter(Boolean).sort((a, b) => b.prijato.localeCompare(a.prijato));
  return Response.json({ user, items }, { headers: { 'cache-control': 'no-store' } });
}
