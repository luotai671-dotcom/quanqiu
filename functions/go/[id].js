import affRedirects from '../../server/aff-redirects.json';

function buildRedirectResponse(targetLocation) {
  return new Response(null, {
    status: 302,
    headers: {
      Location: targetLocation,
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      Pragma: 'no-cache',
      Expires: '0',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow'
    }
  });
}

export async function onRequest(context) {
  const id = String(context.params?.id || '').trim().toLowerCase();
  const entry = affRedirects[id];

  if (!entry || !entry.targetUrl) {
    return buildRedirectResponse('/brands');
  }

  return buildRedirectResponse(entry.targetUrl);
}
