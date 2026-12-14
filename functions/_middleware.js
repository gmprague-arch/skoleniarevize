// Přesměrování starých WordPress adres (?page_id=…) na nový web.
const MAPA = { '5': '/', '7': '/revize', '10': '/skoleni/bozp', '12': '/osvedceni', '49': '/kontakt', '51': '/', '53': '/' };
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const pid = url.searchParams.get('page_id');
  if (url.pathname === '/' && pid && MAPA[pid]) return Response.redirect(url.origin + MAPA[pid], 301);
  return next();
}
