import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const CWD = process.cwd();
const DOMAIN = 'https://quanqiujichang.mom';
const PORT = 4175;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const articles = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/articles.json'), 'utf-8'));
const research20 = articles.filter((a) => Boolean(a.questionCode));

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Vite preview server failed to respond within timeout');
}

const server = spawn(
  process.execPath,
  [path.join(CWD, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: CWD, stdio: ['ignore', 'pipe', 'pipe'] }
);

let serverStderr = '';
server.stderr.on('data', (d) => {
  serverStderr += d.toString();
});

const checks = [];
function recordCheck(index, name, passed, detail) {
  checks.push({ index, name, passed, detail });
}

try {
  await waitForServer(`${BASE_URL}/`);

  const homeRes = await fetch(`${BASE_URL}/`, { redirect: 'manual' });
  const homeHtml = await homeRes.text();
  const articlesIndexRes = await fetch(`${BASE_URL}/articles`, { redirect: 'manual' });
  const articlesIndexHtml = await articlesIndexRes.text();
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`, { redirect: 'manual' });
  const sitemapXml = await sitemapRes.text();
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`, { redirect: 'manual' });
  const robotsTxt = await robotsRes.text();
  const bingAuthRes = await fetch(`${BASE_URL}/BingSiteAuth.xml`, { redirect: 'manual' });
  const notFoundTemplateRes = await fetch(`${BASE_URL}/404.html`, { redirect: 'manual' });
  const goRes = await fetch(`${BASE_URL}/go/shandianshu`, { redirect: 'manual' });

  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();

  const statusFailures = [];
  const noindexFailures = [];
  const canonicalFailures = [];
  const sitemapMissing = [];
  const discoverabilityFailures = [];
  const readableFailures = [];
  const schemaAndDupFailures = [];
  const redirectFailures = [];

  if (homeRes.status !== 200) statusFailures.push(`/ -> HTTP ${homeRes.status}`);
  if (/noindex/i.test(homeHtml)) noindexFailures.push('/');
  if (homeRes.headers.get('location')) redirectFailures.push(`/ unexpected Location: ${homeRes.headers.get('location')}`);

  for (const a of research20) {
    const urlPath = a.url || `/research/${a.slug}`;
    const res = await fetch(`${BASE_URL}${urlPath}`, { redirect: 'manual' });
    const html = await res.text();

    // 1 & 9: HTTP 200 & non-404
    if (res.status !== 200) statusFailures.push(`${a.questionCode} (${urlPath}) -> HTTP ${res.status}`);

    // 10: No unexpected redirect
    if (res.headers.get('location')) {
      redirectFailures.push(`${a.questionCode} (${urlPath}) redirected -> ${res.headers.get('location')}`);
    }

    // 2: No erroneous noindex on article
    if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
      noindexFailures.push(a.questionCode);
    }

    // 3: Canonical matches exact production URL
    const expectedCanon = `${DOMAIN}${urlPath}`;
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
    const actualCanon = canonMatch ? canonMatch[1].trim() : '';
    if (actualCanon !== expectedCanon) {
      canonicalFailures.push(`${a.questionCode}: got "${actualCanon}", expected "${expectedCanon}"`);
    }

    // 4: Included in Sitemap
    if (!sitemapXml.includes(`<loc>${expectedCanon}</loc>`)) {
      sitemapMissing.push(a.questionCode);
    }

    // 6: Internal link discoverability (from Home & /articles, and outbound links inside article)
    if (!homeHtml.includes(`href="${urlPath}"`) || !homeHtml.includes(a.title) || !homeHtml.includes(a.summary)) {
      discoverabilityFailures.push(`${a.questionCode} missing card/title/summary/link on /`);
    }
    if (!articlesIndexHtml.includes(`href="${urlPath}"`)) {
      discoverabilityFailures.push(`${a.questionCode} missing link on /articles`);
    }
    if (!html.includes('href="/brands"') && !html.includes('href="/research/')) {
      discoverabilityFailures.push(`${a.questionCode} missing outbound internal links`);
    }

    // 7: Readable static text >= 1800 chars
    const plainText = stripTags(html);
    if (plainText.length < 1800) {
      readableFailures.push(`${a.questionCode} plain text length ${plainText.length} < 1800`);
    }

    // 8: Unique title/meta/canonical + Article/BreadcrumbList/FAQPage + OG + H1/H2/H3 + img alt
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
    const desc = descMatch ? descMatch[1].trim() : '';

    if (!title || titles.has(title)) schemaAndDupFailures.push(`${a.questionCode} missing or duplicate <title>`);
    else titles.add(title);

    if (!desc || descriptions.has(desc)) schemaAndDupFailures.push(`${a.questionCode} missing or duplicate meta description`);
    else descriptions.add(desc);

    if (!actualCanon || canonicals.has(actualCanon)) schemaAndDupFailures.push(`${a.questionCode} missing or duplicate canonical`);
    else canonicals.add(actualCanon);

    for (const token of [
      'property="og:type" content="article"',
      'property="og:title"',
      'property="og:description"',
      'property="og:url"',
      'property="og:image"',
      '"@type":"Article"',
      '"@type":"BreadcrumbList"',
      '"@type":"FAQPage"',
      '<h1',
      '<h2',
      '<h3'
    ]) {
      if (!html.includes(token)) {
        schemaAndDupFailures.push(`${a.questionCode} missing ${token}`);
      }
    }

    const imgs = html.match(/<img\b[^>]*>/gi) || [];
    if (imgs.length === 0 || imgs.some((img) => !/\balt=["'][^"']+["']/i.test(img))) {
      schemaAndDupFailures.push(`${a.questionCode} missing image or non-empty alt`);
    }
  }

  recordCheck(
    1,
    '首页与20篇研究文章全部返回 HTTP 200',
    research20.length === 20 && statusFailures.length === 0,
    statusFailures.length === 0 ? `21/21 页面均返回 HTTP 200` : statusFailures.join('; ')
  );

  const goNoIndex = /noindex/i.test(goRes.headers.get('x-robots-tag') || '');
  recordCheck(
    2,
    '公开文章零错误 noindex（/go/ 路由正确隔离）',
    noindexFailures.length === 0 && goNoIndex,
    noindexFailures.length === 0 && goNoIndex
      ? '首页与20篇文章均为 index, follow；/go/shandianshu 含 X-Robots-Tag: noindex, nofollow'
      : `noindexFailures=${noindexFailures.join(',')}, goNoIndex=${goNoIndex}`
  );

  recordCheck(
    3,
    'Canonical 精确指向对应规范 URL',
    canonicalFailures.length === 0,
    canonicalFailures.length === 0 ? '20/20 Canonical URL 精确匹配' : canonicalFailures.join('; ')
  );

  recordCheck(
    4,
    'Sitemap.xml 完整收录20篇研究文章',
    sitemapRes.status === 200 && sitemapMissing.length === 0,
    sitemapMissing.length === 0 ? `sitemap.xml HTTP ${sitemapRes.status}，20/20 <loc> 已收录` : sitemapMissing.join('; ')
  );

  const robotsOk =
    robotsRes.status === 200 &&
    robotsTxt.includes('Allow: /') &&
    robotsTxt.includes('Disallow: /go/') &&
    robotsTxt.includes(`Sitemap: ${DOMAIN}/sitemap.xml`) &&
    !/Disallow:\s*\/research/i.test(robotsTxt);
  recordCheck(
    5,
    'robots.txt 未屏蔽文章且正确声明 Sitemap',
    robotsOk,
    robotsOk ? `robots.txt HTTP ${robotsRes.status}，允许 /research/，仅屏蔽 /go/` : `robots.txt 检查失败`
  );

  recordCheck(
    6,
    '通过首页「20个核心研究问题」与全站内链可发现',
    discoverabilityFailures.length === 0,
    discoverabilityFailures.length === 0
      ? '首页 20 张卡片均含标题+摘要+直达链接，/articles 索引及站内延伸链接完整'
      : discoverabilityFailures.join('; ')
  );

  recordCheck(
    7,
    '预渲染静态 HTML 正文完整可读（不依赖客户端 JS）',
    readableFailures.length === 0,
    readableFailures.length === 0 ? '20/20 静态页面纯文本正文均达到独立长文可读标准' : readableFailures.join('; ')
  );

  recordCheck(
    8,
    '零重复 Title/Description/Canonical 及完整 Schema/OG/H1-H3/Alt',
    schemaAndDupFailures.length === 0,
    schemaAndDupFailures.length === 0
      ? '20/20 唯一 Title/Meta/Canonical、Article/BreadcrumbList/FAQPage、Open Graph、H1–H3 与图解 Alt 全部通过'
      : schemaAndDupFailures.join('; ')
  );

  const auxOk = bingAuthRes.status === 200 && notFoundTemplateRes.status === 200;
  recordCheck(
    9,
    '零 404 且站长验证/404模板文件可访问',
    statusFailures.length === 0 && auxOk,
    `20 篇文章零 404；BingSiteAuth.xml HTTP ${bingAuthRes.status}；404.html HTTP ${notFoundTemplateRes.status}`
  );

  const redirectOk = redirectFailures.length === 0 && goRes.status === 302;
  recordCheck(
    10,
    '文章零错误重定向且 /go/ 保持 302 直达',
    redirectOk,
    redirectOk ? `20 篇文章无多余重定向；/go/shandianshu 返回 HTTP 302 -> ${goRes.headers.get('location')}` : redirectFailures.join('; ')
  );

  console.log('\n=== Google & Bing 10项抓取与首页20篇展示实测报告 ===');
  let passedCount = 0;
  for (const c of checks) {
    if (c.passed) passedCount++;
    console.log(`[${c.passed ? 'PASS' : 'FAIL'}] #${c.index} ${c.name} — ${c.detail}`);
  }
  console.log(`SEO_AUDIT_SUMMARY: ${passedCount}/${checks.length} PASSED`);
  if (passedCount !== checks.length) {
    process.exitCode = 1;
  }
} catch (err) {
  console.error('SEO Audit Error:', err.message, serverStderr);
  process.exitCode = 1;
} finally {
  server.kill();
}
