import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const affRedirects = require('../../server/aff-redirects.json');

function applyRedirectHeaders(res, targetLocation) {
  res.statusCode = 302;
  res.setHeader('Location', targetLocation);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end();
}

export default function handler(req, res) {
  const rawId = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
  const id = String(rawId || '').replace(/^\/+|\/+$/g, '').trim().toLowerCase();
  const entry = affRedirects[id];

  if (!entry || !entry.targetUrl) {
    applyRedirectHeaders(res, '/brands');
    return;
  }

  applyRedirectHeaders(res, entry.targetUrl);
}
