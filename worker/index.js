import affRedirects from '../server/aff-redirects.json';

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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/go' || url.pathname === '/go/' || url.pathname.startsWith('/go/')) {
      const slug = url.pathname
        .replace(/^\/go\/?/i, '')
        .replace(/\/+$/g, '')
        .trim()
        .toLowerCase();

      const entry = slug ? affRedirects[slug] : null;
      if (entry && entry.targetUrl) {
        return buildRedirectResponse(entry.targetUrl);
      }
      return buildRedirectResponse('/brands');
    }

    if (env && env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  }
};
