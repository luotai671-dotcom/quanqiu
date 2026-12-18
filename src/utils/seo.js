import site from '../data/site.json';

export function buildCanonicalUrl(routePath = '/') {
  const clean = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  return `${site.domain}${clean}`;
}

export function formatPageTitle(pageTitle) {
  if (!pageTitle) {
    return `${site.brandName} · ${site.englishName}｜机场服务档案与线路技术研究`;
  }
  if (pageTitle.includes(site.brandName)) {
    return pageTitle;
  }
  return `${pageTitle} - ${site.brandName}`;
}

export function escapeHtmlAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
