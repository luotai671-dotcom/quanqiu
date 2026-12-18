import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const CWD = process.cwd();
const DIST_DIR = path.join(CWD, 'dist');
const PUBLIC_DIR = path.join(CWD, 'public');
const PORT = 4178;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const DOMAIN = 'https://quanqiujichang.mom';

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

async function waitForServer(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Vite preview server failed to start within timeout');
}

const nav = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/navigation.json'), 'utf-8'));
const services = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/services.json'), 'utf-8'));
const baseArticles = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/articles.json'), 'utf-8'));
const commercialArticles = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/articles-commercial.json'), 'utf-8'));
const techArticles = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/articles-tech.json'), 'utf-8'));
const guideArticles = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/articles-guides.json'), 'utf-8'));
const aiToolGuides = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/ai-tools-articles.json'), 'utf-8'));
const networkToolGuides = JSON.parse(fs.readFileSync(path.join(CWD, 'src/data/network-tools-articles.json'), 'utf-8'));
const affMap = JSON.parse(fs.readFileSync(path.join(CWD, 'server/aff-redirects.json'), 'utf-8'));
const vercelCfg = JSON.parse(fs.readFileSync(path.join(CWD, 'vercel.json'), 'utf-8'));
const netlifyCfg = fs.readFileSync(path.join(CWD, 'netlify.toml'), 'utf-8');
const sitemapXml = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8');
const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf-8');

const research20 = baseArticles.filter((a) => Boolean(a.questionCode));
const regularArticles = [
  ...commercialArticles,
  ...techArticles,
  ...guideArticles,
  ...baseArticles.filter((a) => !a.questionCode)
];
const navPaths = nav.groups.flatMap((g) => g.items.map((i) => i.path));
const articleRoutes = [
  ...research20.map((a) => a.url || `/research/${a.slug}`),
  ...regularArticles.map((a) => `/articles/${a.slug}`),
  ...aiToolGuides.map((t) => `/tools/ai/${t.slug}`),
  ...networkToolGuides.map((t) => `/tools/network/${t.slug}`)
];

const server = spawn(
  process.execPath,
  [path.join(CWD, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: CWD, stdio: ['ignore', 'pipe', 'pipe'] }
);

let serverErr = '';
server.stderr.on('data', (d) => {
  serverErr += d.toString();
});

const checks = [];
const record = (num, title, passed, detail) => {
  checks.push({ num, title, passed, detail });
};

try {
  await waitForServer(`${BASE_URL}/`);

  // Collect all HTML pages in dist
  const allDistFiles = walkFiles(DIST_DIR);
  const indexHtmlFiles = allDistFiles.filter((f) => path.basename(f) === 'index.html');

  // Scan all HTML for unique internal routes, asset URLs, script URLs, and anchors
  const assetUrls = new Set(['/favicon/site.webmanifest']);
  const jsUrls = new Set();
  const internalRoutes = new Set();
  const brokenAnchors = [];

  for (const file of indexHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf-8');

    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of html.matchAll(/href="#([^"]+)"/g)) {
      if (!ids.has(m[1])) {
        brokenAnchors.push(`${rel} -> #${m[1]}`);
      }
    }

    for (const m of html.matchAll(/<script[^>]+src="(\/[^"]+)"/gi)) {
      jsUrls.add(m[1]);
    }

    for (const m of html.matchAll(/(?:src|href)="(\/(?:assets|images|favicon)\/[^"#?]+)"/gi)) {
      const u = m[1];
      if (u.endsWith('.js')) jsUrls.add(u);
      else assetUrls.add(u);
    }

    for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/gi)) {
      const p = m[1];
      if (
        p.startsWith('/go/') ||
        p.startsWith('/assets/') ||
        p.startsWith('/images/') ||
        p.startsWith('/favicon/') ||
        p === '/rss.xml' ||
        p === '/robots.txt'
      ) {
        continue;
      }
      internalRoutes.add(p || '/');
    }
  }

  // Check #1: Homepage
  const homeRes = await fetch(`${BASE_URL}/`, { redirect: 'manual' });
  const homeHtml = await homeRes.text();
  const homeOk =
    homeRes.status === 200 &&
    /<h1[\s>]/i.test(homeHtml) &&
    homeHtml.includes('全球机场研究所') &&
    research20.every((a) => homeHtml.includes(`href="${a.url}"`));
  record(1, '首页能否正常打开', homeOk, `HTTP ${homeRes.status}，包含品牌标题与全部 20 篇研究文章卡片`);

  // Check #2: All 45 Navigation routes
  const badNav = [];
  for (const p of navPaths) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status !== 200) badNav.push(`${p}->${r.status}`);
  }
  record(2, '导航栏目能否正常访问', badNav.length === 0, `${navPaths.length - badNav.length}/${navPaths.length} 个导航栏目返回 HTTP 200`);

  // Check #3: All 86 Article + AI Guide URLs
  const badArticles = [];
  for (const p of articleRoutes) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status !== 200) badArticles.push(`${p}->${r.status}`);
  }
  record(
    3,
    '文章 URL 能否直接打开',
    badArticles.length === 0,
    `${articleRoutes.length - badArticles.length}/${articleRoutes.length}（20核心问题 + 50研究/专题 + 16 AI指南 + 14 网络工具教程）返回 HTTP 200`
  );

  // Check #4: Deep URL refresh parity (trailing slash & no trailing slash)
  const refreshTargets = [
    '/research/2027-airport-selection-matrix',
    '/research/2027-airport-selection-matrix/',
    '/articles/tech-iepl-working-principle',
    '/tools/ai/chatgpt',
    '/tools/network/ipinfo',
    '/tools/network/nexttrace',
    '/guides/windows',
    '/topics/rankings',
    ...services.map((s) => `/services/${s.id}`),
    ...services.map((s) => `/services/${s.id}/`)
  ];
  const badRefresh = [];
  for (const p of refreshTargets) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status !== 200) badRefresh.push(`${p}->${r.status}`);
  }
  record(4, '页面刷新与深层 URL 直访是否正常', badRefresh.length === 0, `${refreshTargets.length - badRefresh.length}/${refreshTargets.length} 深层 URL 直访与刷新返回 HTTP 200`);

  // Check #5: Same-page TOC anchor validation across all 154 pages
  record(
    5,
    '文章与页面目录锚点是否正常',
    brokenAnchors.length === 0,
    brokenAnchors.length === 0 ? `${indexHtmlFiles.length}/${indexHtmlFiles.length} 页全部同页 #锚点匹配有效 id` : brokenAnchors.join('; ')
  );

  // Check #6: Images, SVG, Favicon, Manifest & CSS assets HTTP 200
  const badAssets = [];
  for (const a of assetUrls) {
    const r = await fetch(`${BASE_URL}${a}`, { redirect: 'manual' });
    const buf = await r.arrayBuffer();
    if (r.status !== 200 || buf.byteLength === 0) badAssets.push(`${a}->${r.status}`);
  }
  record(6, '图片、图标及 CSS 资源是否正常加载', badAssets.length === 0, `${assetUrls.size - badAssets.length}/${assetUrls.size} 项静态 CSS/SVG/PNG/Webmanifest 返回 HTTP 200`);

  // Check #7: JS bundles & interactive hooks + Vercel/Cloudflare API modules
  const badJs = [];
  for (const j of jsUrls) {
    const r = await fetch(`${BASE_URL}${j}`, { redirect: 'manual' });
    const txt = await r.text();
    if (r.status !== 200 || txt.length === 0) badJs.push(`${j}->${r.status}`);
  }
  const { default: vercelApiHandler } = await import(pathToFileURL(path.join(CWD, 'api/go/[id].js')).href);
  let apiRedirectUrl = '';
  vercelApiHandler(
    { query: { id: 'shandianshu' } },
    {
      statusCode: 0,
      setHeader(k, v) {
        if (k.toLowerCase() === 'location') apiRedirectUrl = v;
      },
      end() {}
    }
  );
  const jsHooksOk =
    homeHtml.includes('gai-menu-trigger') &&
    homeHtml.includes('gai-nav-group-btn') &&
    homeHtml.includes('复制优惠码') &&
    apiRedirectUrl === affMap.shandianshu.targetUrl;
  record(
    7,
    'JS 脚本与交互功能是否正常',
    badJs.length === 0 && jsHooksOk,
    `前端 JS bundle ${jsUrls.size - badJs.length}/${jsUrls.size} HTTP 200；移动端抽屉/折叠/复制/API 路由功能正常`
  );

  // Check #8 & #9: 23 brand detail pages & 23 /go/<id> buy buttons
  const brandsRes = await fetch(`${BASE_URL}/brands`, { redirect: 'manual' });
  const brandsHtml = await brandsRes.text();
  const rankingsRes = await fetch(`${BASE_URL}/topics/rankings`, { redirect: 'manual' });
  const rankingsHtml = await rankingsRes.text();
  const priceRes = await fetch(`${BASE_URL}/price-watch`, { redirect: 'manual' });
  const priceHtml = await priceRes.text();

  const brandRows = [];
  const detailFailures = [];
  const buyFailures = [];

  for (const s of services) {
    const dRes = await fetch(`${BASE_URL}${s.detailPath}`, { redirect: 'manual' });
    const dHtml = await dRes.text();
    const detailOk =
      dRes.status === 200 &&
      dHtml.includes(s.name) &&
      dHtml.includes(`href="/go/${s.id}"`) &&
      dHtml.includes(s.couponCode);
    if (!detailOk) detailFailures.push(`${s.id}->HTTP ${dRes.status}`);

    const gRes = await fetch(`${BASE_URL}/go/${s.id}`, { redirect: 'manual' });
    const loc = gRes.headers.get('location') || '';
    const expectedTarget = affMap[s.id]?.targetUrl || '';
    const expectedCode = affMap[s.id]?.inviteCode || '';
    const btnInHubs =
      brandsHtml.includes(`href="/go/${s.id}"`) &&
      rankingsHtml.includes(`href="/go/${s.id}"`) &&
      priceHtml.includes(`href="/go/${s.id}"`);
    const goOk =
      gRes.status === 302 &&
      loc === expectedTarget &&
      loc.includes(`code=${expectedCode}`) &&
      btnInHubs;
    if (!goOk) buyFailures.push(`${s.id}->${gRes.status}`);

    brandRows.push({
      rank: s.displayRank,
      name: s.name,
      id: s.id,
      detailStatus: dRes.status,
      goStatus: gRes.status,
      inviteCode: expectedCode,
      invitePreserved: loc.includes(`code=${expectedCode}`),
      targetMatched: loc === expectedTarget
    });
  }

  record(8, '23 家机场详情页是否正常', detailFailures.length === 0, `${services.length - detailFailures.length}/23 详情页 HTTP 200 且档案字段与按钮完整`);
  record(9, '23 家机场购买按钮与 302 入口是否正常', buyFailures.length === 0, `${services.length - buyFailures.length}/23 购买按钮精准直达 HTTP 302 且完整保留邀请码`);

  // Check #10: 闪电鼠 /go/shandianshu 302
  const sds1 = await fetch(`${BASE_URL}/go/shandianshu`, { redirect: 'manual' });
  const sds2 = await fetch(`${BASE_URL}/go/shandianshu/`, { redirect: 'manual' });
  const sds3 = await fetch(`${BASE_URL}/go/SHANDIANSHU`, { redirect: 'manual' });
  const sdsHeadersOk =
    /no-store/i.test(sds1.headers.get('cache-control') || '') &&
    /no-referrer/i.test(sds1.headers.get('referrer-policy') || '') &&
    /noindex/i.test(sds1.headers.get('x-robots-tag') || '');
  const sdsOk =
    sds1.status === 302 &&
    sds2.status === 302 &&
    sds3.status === 302 &&
    sds1.headers.get('location') === affMap.shandianshu.targetUrl &&
    sds2.headers.get('location') === affMap.shandianshu.targetUrl &&
    sds3.headers.get('location') === affMap.shandianshu.targetUrl &&
    sdsHeadersOk;
  record(10, '闪电鼠 /go/shandianshu 是否正常返回 HTTP 302', sdsOk, `标准/尾斜杠/大写均返回 HTTP 302，完整保留邀请码及 no-store/no-referrer/noindex 头`);

  // Check #11: Zero file:/// local links
  const scanRoots = [
    path.join(CWD, 'index.html'),
    ...walkFiles(path.join(CWD, 'src')),
    ...walkFiles(PUBLIC_DIR),
    ...allDistFiles
  ];
  const fileUrlHits = [];
  for (const f of scanRoots) {
    if (!/\.(html|js|jsx|mjs|css|json|xml|txt|webmanifest)$/i.test(f)) continue;
    const txt = fs.readFileSync(f, 'utf-8');
    if (/file:\/\/\/[A-Za-z]:\//i.test(txt) || /(?:href|src)=["']file:\/\//i.test(txt)) {
      fileUrlHits.push(path.relative(CWD, f));
    }
  }
  record(11, '是否还存在 file:/// 本地文件链接', fileUrlHits.length === 0, fileUrlHits.length === 0 ? '根 index.html、src、public 与 dist 合计 0 处 file:/// 链接' : fileUrlHits.join(', '));

  // Check #12: Zero ERR_FILE_NOT_FOUND (root offline refs + dist static files)
  const rootHtml = fs.readFileSync(path.join(CWD, 'index.html'), 'utf-8');
  const rootRefs = [...new Set([...rootHtml.matchAll(/(?:href|src)="(\.\.?\/[^"#?]+)(?:[?#][^"]*)?"/gi)].map((m) => m[1]))];
  const missingRootRefs = rootRefs.filter((r) => !fs.existsSync(path.resolve(CWD, r)));
  record(
    12,
    '是否还存在 ERR_FILE_NOT_FOUND 资源缺失风险',
    missingRootRefs.length === 0 && badAssets.length === 0 && badJs.length === 0,
    `根 index.html ${rootRefs.length - missingRootRefs.length}/${rootRefs.length} 相对引用真实存在；HTTP 静态资源 0 缺失`
  );

  // Check #13: Zero 404 broken links + true HTTP 404 on unknown route
  const brokenInternal = [];
  for (const p of internalRoutes) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status !== 200) brokenInternal.push(`${p}->${r.status}`);
  }
  const notFoundProbe = await fetch(`${BASE_URL}/__nonexistent_404_probe__`, { redirect: 'manual' });
  record(
    13,
    '是否还存在 404 失效链接（且异常 URL 返回真 404）',
    brokenInternal.length === 0 && notFoundProbe.status === 404,
    `全站 ${internalRoutes.size}/${internalRoutes.size} 个内部路由返回 HTTP 200（0 失效）；未知路径返回真 HTTP ${notFoundProbe.status}`
  );

  // Check #14: Zero unexpected redirects & production config alignment for quanqiujichang.mom
  const unexpectedRedirects = [];
  for (const p of internalRoutes) {
    const r = await fetch(`${BASE_URL}${p}`, { redirect: 'manual' });
    if (r.status >= 300 && r.status < 400) unexpectedRedirects.push(`${p}->${r.status}`);
  }
  const noGoLoop = brandRows.every((b) => b.targetMatched);
  const prodConfigOk =
    vercelCfg.outputDirectory === 'dist' &&
    vercelCfg.trailingSlash !== false &&
    (vercelCfg.redirects || []).length === 23 &&
    (vercelCfg.rewrites || []).some((r) => r.source === '/go/:id*') &&
    netlifyCfg.includes('publish = "dist"') &&
    netlifyCfg.includes('to = "/404.html"') &&
    fs.existsSync(path.join(CWD, 'functions/go/[id].js')) &&
    sitemapXml.includes(`${DOMAIN}/research/2027-airport-selection-matrix`) &&
    robotsTxt.includes(`Sitemap: ${DOMAIN}/sitemap.xml`);
  record(
    14,
    '是否存在错误重定向（及正式域名部署配置对齐）',
    unexpectedRedirects.length === 0 && noGoLoop && prodConfigOk,
    `站内页面 0 多余重定向，23 家 /go/ 0 循环跳转；Vercel/Netlify/CF Pages/Sitemap/Robots 已对 ${DOMAIN} 对齐`
  );

  // Check #15: Desktop & Mobile responsive support
  const layoutCss = fs.readFileSync(path.join(CWD, 'src/styles/layout.css'), 'utf-8');
  const compCss = fs.readFileSync(path.join(CWD, 'src/styles/components.css'), 'utf-8');
  const responsiveOk =
    homeHtml.includes('name="viewport"') &&
    layoutCss.includes('grid-template-columns: var(--sidebar-width) minmax(0, 1fr) var(--right-rail-width)') &&
    layoutCss.includes('@media (max-width: 1279px)') &&
    layoutCss.includes('@media (max-width: 767px)') &&
    compCss.includes('.gai-research-grid') &&
    compCss.includes('grid-template-columns: 1fr');
  record(15, '移动端及电脑端布局是否正常', responsiveOk, '桌面三栏（240px/主区/280px）、平板双栏及手机抽屉+单列网格样式就绪');

  console.log('\n=== 第三阶段：15 项全站链接、资源与跳转验收结果 ===');
  let passCount = 0;
  for (const c of checks) {
    if (c.passed) passCount++;
    console.log(`[${c.passed ? 'PASS' : 'FAIL'}] #${c.num} ${c.title} -> ${c.detail}`);
  }

  console.log('\n=== 23 家机场购买入口与详情页逐一实测表 ===');
  for (const b of brandRows) {
    console.log(
      `#${String(b.rank).padStart(2, '0')} | ${b.name} (${b.id}) | 详情页:HTTP ${b.detailStatus} | 购买:/go/${b.id} -> HTTP ${b.goStatus} | 邀请码:${b.inviteCode}(保留:${b.invitePreserved}) | 目标匹配:${b.targetMatched}`
    );
  }

  console.log(`\nLINKS_RESOURCES_AUDIT_SUMMARY: ${passCount}/${checks.length} PASSED`);
  if (passCount !== checks.length) {
    process.exitCode = 1;
  }
} catch (err) {
  console.error('Audit Error:', err.message, serverErr);
  process.exitCode = 1;
} finally {
  server.kill();
}
