import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');

const FORBIDDEN_RANKING_TERMS = [
  '固定第1名',
  '固定第2名',
  '固定第7名',
  '固定席位',
  '第3—6名固定池',
  '年度主推席位',
  '永久主推'
];

const FORBIDDEN_FABRICATED_METRICS = [
  '¥29.6/月',
  '78.3%',
  '34.8%',
  '38ms–56ms',
  '连续 30 日采样均值'
];

const REQUIRED_SERVICE_FIELDS = [
  'id',
  'name',
  'displayRank',
  'officialUrl',
  'couponCode',
  'startingPrice',
  'billingUnit',
  'routeType',
  'protocol',
  'featured',
  'description',
  'verificationStatus',
  'detailPath'
];

const REQUIRED_FOOTER_ITEMS = [
  '全球机场研究所',
  'GLOBAL AIRPORT INSTITUTE',
  'https://quanqiujichang.mom',
  '研究与机场档案',
  '研究所介绍',
  '机场品牌档案',
  '机场推荐与评测',
  '机场价格观察',
  '线路技术研究',
  '最新文章',
  '技术与知识库',
  'IEPL与IPLC技术',
  'VLESS与Reality',
  'DNS与网络诊断',
  '网络测速工具',
  'AI工具研究',
  '全平台客户端教程',
  '规范与服务',
  '评测标准',
  '商业合作声明',
  '隐私政策',
  '免责声明',
  '联系方式'
];

const REQUIRED_TECH_SLUGS = [
  'tech-iepl-working-principle',
  'tech-iplc-architecture-analysis',
  'tech-iepl-vs-iplc-differences',
  'tech-vless-protocol-explained',
  'tech-reality-protocol-mechanism',
  'tech-vless-reality-compatibility',
  'tech-trojan-vs-vless-comparison',
  'tech-mihomo-kernel-architecture',
  'tech-clash-meta-client-config',
  'tech-sing-box-tutorial',
  'tech-xray-core-routing-rules',
  'tech-dns-resolution-principles',
  'tech-dns-pollution-troubleshooting',
  'tech-ipv6-connection-issues',
  'tech-tun-mode-configuration',
  'tech-network-latency-analysis',
  'tech-packet-loss-troubleshooting',
  'tech-dedicated-line-vs-relay',
  'guide-windows-network-setup',
  'guide-macos-network-setup',
  'guide-linux-network-setup',
  'guide-ios-client-setup',
  'guide-android-client-setup',
  'guide-ipados-client-setup',
  'guide-windows-tun-dns-troubleshooting',
  'guide-macos-permissions-troubleshooting',
  'guide-linux-routing-dns-troubleshooting',
  'guide-ios-rules-troubleshooting',
  'guide-android-tun-background-guide',
  'guide-ipados-split-rules-faq'
];

const REQUIRED_AI_SLUGS = [
  'chatgpt',
  'openai-api',
  'claude',
  'gemini',
  'google-ai-studio',
  'cursor',
  'github-copilot',
  'perplexity',
  'midjourney',
  'runway',
  'elevenlabs',
  'ai-coding-tools',
  'ai-writing-tools',
  'ai-image-tools',
  'ai-video-tools',
  'ai-automation-tools'
];

const REQUIRED_NETWORK_TOOL_SLUGS = [
  'ipinfo',
  'scamalytics',
  'bgp-he-net',
  'ping0',
  'browserleaks',
  'dnsleaktest',
  'ipv6-test',
  'speedtest-ookla',
  'cloudflare-speed-test',
  'nexttrace',
  'ping-pe',
  'mihomo-docs',
  'sing-box-docs',
  'meta-rules-dat'
];

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.length === 0 || exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const nav = JSON.parse(fs.readFileSync(path.resolve('src/data/navigation.json'), 'utf-8'));
const services = JSON.parse(fs.readFileSync(path.resolve('src/data/services.json'), 'utf-8'));
const baseArticles = JSON.parse(fs.readFileSync(path.resolve('src/data/articles.json'), 'utf-8'));
const researchQuestions = JSON.parse(fs.readFileSync(path.resolve('src/data/research-questions.json'), 'utf-8'));
const commercialArticles = JSON.parse(fs.readFileSync(path.resolve('src/data/articles-commercial.json'), 'utf-8'));
const techArticles = JSON.parse(fs.readFileSync(path.resolve('src/data/articles-tech.json'), 'utf-8'));
const guideArticles = JSON.parse(fs.readFileSync(path.resolve('src/data/articles-guides.json'), 'utf-8'));
const aiToolGuides = JSON.parse(fs.readFileSync(path.resolve('src/data/ai-tools-articles.json'), 'utf-8'));
const networkToolGuides = JSON.parse(fs.readFileSync(path.resolve('src/data/network-tools-articles.json'), 'utf-8'));
const affMap = JSON.parse(fs.readFileSync(path.resolve('server/aff-redirects.json'), 'utf-8'));
const vercelConfig = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf-8'));
const netlifyConfig = fs.readFileSync(path.resolve('netlify.toml'), 'utf-8');

const research20Articles = baseArticles.filter((a) => Boolean(a.questionCode));
const regularBaseArticles = baseArticles.filter((a) => !a.questionCode);
const regularArticles = [...commercialArticles, ...techArticles, ...guideArticles, ...regularBaseArticles];
const allArticles = [...research20Articles, ...regularArticles];
const navPaths = nav.groups.flatMap((g) => g.items.map((i) => i.path));
const expectedRoutes = [
  ...navPaths,
  ...services.map((s) => `/services/${s.id}/`),
  ...regularArticles.map((a) => `/articles/${a.slug}`),
  ...research20Articles.map((a) => `/research/${a.slug}`),
  ...aiToolGuides.map((t) => `/tools/ai/${t.slug}`),
  ...networkToolGuides.map((t) => `/tools/network/${t.slug}`)
];

const validInternalTargets = new Set([
  ...expectedRoutes.map((r) => (r === '/' ? '/' : r.replace(/\/+$/, ''))),
  ...services.map((s) => `/go/${s.id}`),
  '/rss.xml',
  '/robots.txt'
]);

const errors = [];
const seenTitles = new Map();
const seenDescriptions = new Map();

// 1. Services & Brand Planned Topics
if (services.length !== 23) errors.push(`Expected 23 services, found ${services.length}`);
const seenRanks = new Set();
for (const svc of services) {
  for (const f of REQUIRED_SERVICE_FIELDS) {
    if (svc[f] === undefined || svc[f] === null || svc[f] === '') {
      errors.push(`Service ${svc.id} missing required field ${f}`);
    }
  }
  if (!Array.isArray(svc.plannedTopics) || svc.plannedTopics.length < 5) {
    errors.push(`Service ${svc.id} must have >= 5 plannedTopics`);
  }
  if (svc.officialUrl !== `/go/${svc.id}`) errors.push(`Service ${svc.id} invalid officialUrl`);
  if (svc.detailPath !== `/services/${svc.id}/`) errors.push(`Service ${svc.id} invalid detailPath`);
  seenRanks.add(svc.displayRank);

  const affEntry = affMap[svc.id];
  if (!affEntry || !affEntry.targetUrl.includes(affEntry.inviteCode)) {
    errors.push(`Missing/invalid aff-redirects entry for ${svc.id}`);
  } else {
    const vRedir = (vercelConfig.redirects || []).find((r) => r.source === `/go/${svc.id}`);
    if (!vRedir || vRedir.destination !== affEntry.targetUrl) {
      errors.push(`vercel.json mismatch for /go/${svc.id}`);
    }
    if (!netlifyConfig.includes(`to = "${affEntry.targetUrl}"`)) {
      errors.push(`netlify.toml mismatch for /go/${svc.id}`);
    }
  }
}

// 2. Commercial Articles (8 total, 1500-2000 chars, >=3 FAQs, >=200 FAQ answer chars, no duplicate paragraphs)
if (commercialArticles.length !== 8) {
  errors.push(`Expected 8 commercial articles, found ${commercialArticles.length}`);
}
const seenCommercialParas = new Set();
for (const art of commercialArticles) {
  const body = [
    art.directAnswer,
    ...(art.background || []),
    ...(art.analysis || []),
    ...(art.useCases || []),
    ...(art.pros || []),
    ...(art.cons || []),
    ...(art.cautions || []),
    art.conclusion,
    ...(art.steps ? art.steps.map((s) => s.step + s.detail) : []),
    ...(art.comparisonTable ? [art.comparisonTable.headers.join(''), ...art.comparisonTable.rows.flat()] : [])
  ].join('');
  if (body.length < 1500) {
    errors.push(`Commercial article ${art.slug} body too short: ${body.length} chars (<1500)`);
  }
  if (!art.faqs || art.faqs.length < 3) {
    errors.push(`Commercial article ${art.slug} has < 3 FAQs`);
  } else {
    const faqChars = art.faqs.reduce((acc, f) => acc + f.a.length, 0);
    if (faqChars < 200) {
      errors.push(`Commercial article ${art.slug} FAQ answers too short: ${faqChars} (<200)`);
    }
  }
  for (const para of [...(art.background || []), ...(art.analysis || [])]) {
    if (seenCommercialParas.has(para)) {
      errors.push(`Duplicate paragraph across commercial articles in ${art.slug}`);
    }
    seenCommercialParas.add(para);
  }
}

// 3. Tech Library (30), AI Guides (16) & 20 Core Research Questions (Q-01..Q-20)
const articleSlugSet = new Set(allArticles.map((a) => a.slug));
for (const slug of REQUIRED_TECH_SLUGS) {
  if (!articleSlugSet.has(slug)) errors.push(`Missing required tech/OS article slug: ${slug}`);
}
const aiSlugSet = new Set(aiToolGuides.map((t) => t.slug));
for (const slug of REQUIRED_AI_SLUGS) {
  if (!aiSlugSet.has(slug)) errors.push(`Missing required AI tool guide slug: ${slug}`);
}
const networkSlugSet = new Set(networkToolGuides.map((t) => t.slug));
for (const slug of REQUIRED_NETWORK_TOOL_SLUGS) {
  if (!networkSlugSet.has(slug)) errors.push(`Missing required network tool guide slug: ${slug}`);
}

const networkHubHtml = fs.existsSync(path.join(DIST_DIR, 'tools', 'network-utilities', 'index.html'))
  ? fs.readFileSync(path.join(DIST_DIR, 'tools', 'network-utilities', 'index.html'), 'utf-8')
  : '';
if (networkHubHtml) {
  for (const nt of networkToolGuides) {
    if (!networkHubHtml.includes(`href="/tools/network/${nt.slug}"`)) {
      errors.push(`Network tools hub missing tutorial link /tools/network/${nt.slug}`);
    }
    if (!networkHubHtml.includes(`href="${nt.officialUrl}"`)) {
      errors.push(`Network tools hub missing official link ${nt.officialUrl} for ${nt.slug}`);
    }
  }
  for (const dirTitle of [
    '第一类：IP归属与纯净度分析',
    '第二类：DNS、WebRTC与IPv6泄漏检测',
    '第三类：延迟、路由与网络速度分析',
    '第四类：网络故障诊断与连接排查',
    '第五类：代理环境与客户端网络检测'
  ]) {
    if (!networkHubHtml.includes(dirTitle)) {
      errors.push(`Network tools hub missing 5-category directory "${dirTitle}"`);
    }
  }
  for (const hubLabel of ['分类技术介绍', '典型使用场景说明', '分类工具功能对比', '相关教程入口', '常见问题入口']) {
    const matches = networkHubHtml.match(new RegExp(hubLabel, 'g')) || [];
    if (matches.length !== 4) {
      errors.push(`Network tools hub expected 4 "${hubLabel}" sections, found ${matches.length}`);
    }
  }
}

if (researchQuestions.length !== 20) {
  errors.push(`Expected 20 core research questions, found ${researchQuestions.length}`);
}
const researchByCode = new Map(research20Articles.map((a) => [a.questionCode, a]));
const distHomeHtml = fs.existsSync(path.join(DIST_DIR, 'index.html'))
  ? fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8')
  : '';
const rootHomeHtmlCheck = fs.existsSync(path.resolve('index.html'))
  ? fs.readFileSync(path.resolve('index.html'), 'utf-8')
  : '';
const publicSitemapXml = fs.existsSync(path.join(PUBLIC_DIR, 'sitemap.xml'))
  ? fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf-8')
  : '';
const distSitemapXml = fs.existsSync(path.join(DIST_DIR, 'sitemap.xml'))
  ? fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8')
  : '';

const seenResearchParas = new Set();
for (const q of researchQuestions) {
  const art = researchByCode.get(q.code);
  if (!art) {
    errors.push(`Missing matching article in articles.json for ${q.code}`);
  } else {
    if (art.slug !== q.slug || art.url !== q.url) {
      errors.push(`Research question ${q.code} slug/url mismatch with articles.json`);
    }
    if (!art.seoTitle || !art.metaDescription || !art.canonical || !art.summary || !art.directAnswer || !art.conclusion) {
      errors.push(`Research article ${q.code} missing required 11-section metadata/intro/conclusion field`);
    }
    const bodyText = [
      art.directAnswer || '',
      ...(art.background || []),
      ...(art.mechanism || []),
      ...(art.scenarios || []),
      ...(art.analysisComparison || []),
      ...(art.actionableGuide || []),
      ...(art.commonMistakes || []),
      ...(art.risksAndCautions || []),
      art.shandianshuContext || '',
      art.conclusion || '',
      ...(art.comparisonTable ? [art.comparisonTable.headers.join(''), ...art.comparisonTable.rows.flat()] : [])
    ].join('');
    if (bodyText.length < 1800) {
      errors.push(`Research article ${q.code} body too short: ${bodyText.length} (<1800)`);
    }
    if (!art.faqs || art.faqs.length < 3 || art.faqs.length > 5) {
      errors.push(`Research article ${q.code} must have 3-5 independent FAQs`);
    } else {
      const faqAnsLen = art.faqs.reduce((acc, f) => acc + f.a.length, 0);
      if (faqAnsLen < 250) {
        errors.push(`Research article ${q.code} FAQ answers too short: ${faqAnsLen} (<250)`);
      }
    }
    for (const para of [...(art.background || []), ...(art.mechanism || []), ...(art.scenarios || []), ...(art.analysisComparison || [])]) {
      if (seenResearchParas.has(para)) {
        errors.push(`Duplicate paragraph across 20 research articles in ${q.code}`);
      }
      seenResearchParas.add(para);
    }
    const rHtmlPath = path.join(DIST_DIR, 'research', art.slug, 'index.html');
    if (fs.existsSync(rHtmlPath)) {
      const rHtml = fs.readFileSync(rHtmlPath, 'utf-8');
      if (!rHtml.includes('href="/go/shandianshu"') || !rHtml.includes('官方购买')) {
        errors.push(`Research article ${q.code} HTML missing /go/shandianshu 官方购买 link`);
      }
      for (const seoToken of [
        'property="og:title"',
        'property="og:description"',
        'property="og:type" content="article"',
        'property="og:url"',
        'property="og:image"',
        '"@type":"Article"',
        '"@type":"BreadcrumbList"',
        '"@type":"FAQPage"',
        '<h1',
        '<h2',
        '<h3'
      ]) {
        if (!rHtml.includes(seoToken)) {
          errors.push(`Research article ${q.code} HTML missing required SEO/Schema/Heading token: ${seoToken}`);
        }
      }
    }
    if (!distHomeHtml.includes(art.title) || !distHomeHtml.includes(art.summary)) {
      errors.push(`Homepage dist/index.html missing article title or summary for ${q.code}`);
    }
    const sitemapLoc = `<loc>https://quanqiujichang.mom${art.url}</loc>`;
    if (!publicSitemapXml.includes(sitemapLoc) || !distSitemapXml.includes(sitemapLoc)) {
      errors.push(`Sitemap missing ${q.code} URL: ${sitemapLoc}`);
    }
  }
  if (!distHomeHtml.includes(`href="${q.url}"`)) {
    errors.push(`Homepage dist/index.html missing link to ${q.code}: ${q.url}`);
  }
  if (!rootHomeHtmlCheck.includes(`./dist${q.url}/index.html`)) {
    errors.push(`Root index.html missing offline link to ${q.code}`);
  }
}

// 4. Audit all 134 rendered HTML files (SEO, JSON-LD, Footer, Images, Internal Links)
for (const route of expectedRoutes) {
  const cleanRoute = route.replace(/^\/+|\/+$/g, '');
  const filePath =
    route === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, cleanRoute, 'index.html');

  if (!fs.existsSync(filePath)) {
    errors.push(`Missing prerendered HTML for route: ${route}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf-8');
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) errors.push(`Empty <title> on ${route}`);
  else if (seenTitles.has(title)) errors.push(`Duplicate <title> "${title}" on ${route} and ${seenTitles.get(title)}`);
  else seenTitles.set(title, route);

  const descMatch = html.match(/<meta\s+name="description"\s+content="(.*?)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) errors.push(`Missing meta description on ${route}`);
  else if (seenDescriptions.has(desc)) errors.push(`Duplicate meta description on ${route} and ${seenDescriptions.get(desc)}`);
  else seenDescriptions.set(desc, route);

  if (!/<link\s+rel="canonical"\s+href="https:\/\/quanqiujichang\.mom/i.test(html)) {
    errors.push(`Missing canonical link on ${route}`);
  }
  if (/noindex/i.test(html)) errors.push(`Unexpected noindex found on public page ${route}`);
  if (!/<h1[\s>]/i.test(html)) errors.push(`Missing <h1> on ${route}`);
  if (!html.includes('"@type":"Organization"') || !html.includes('"@type":"BreadcrumbList"')) {
    errors.push(`Missing Organization or BreadcrumbList JSON-LD on ${route}`);
  }
  if (stripTags(html).length < 400) errors.push(`Insufficient text on ${route}`);
  if (/href=["'][^"']*sitemap\.xml["']/i.test(html)) {
    errors.push(`Foreground UI link to sitemap.xml detected on ${route}`);
  }

  // Check img alt attributes
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgs) {
    if (!/\balt=["'][^"']+["']/i.test(img)) {
      errors.push(`Image missing non-empty alt attribute on ${route}: ${img}`);
    }
  }

  // Check internal links (ignore #hash fragments)
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    const normalized = href === '/' ? '/' : href.replace(/\/+$/, '');
    const isAsset =
      normalized.startsWith('/assets/') ||
      normalized.startsWith('/images/') ||
      normalized.startsWith('/favicon/');
    if (!isAsset && !validInternalTargets.has(normalized)) {
      errors.push(`Broken internal link "${href}" found on ${route}`);
    }
  }

  // Check same-page #anchor links point to existing id="..." elements
  const pageIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const samePageHashes = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const hash of samePageHashes) {
    if (!pageIds.has(hash)) {
      errors.push(`Broken same-page #${hash} anchor found on ${route}`);
    }
  }

  if (route === '/') {
    for (const label of REQUIRED_FOOTER_ITEMS) {
      if (!html.includes(label)) {
        errors.push(`Footer missing required label "${label}"`);
      }
    }
  }
}

// 5. Verify root index.html (standalone offline file:// entry)
const rootIndexPath = path.resolve('index.html');
if (!fs.existsSync(rootIndexPath)) {
  errors.push('Missing root index.html');
} else {
  const rootHtml = fs.readFileSync(rootIndexPath, 'utf-8');
  if (!/<h1[\s>]/i.test(rootHtml)) errors.push('Root index.html missing rendered <h1>');
  if (!/<style>[\s\S]*\.gai-shell[\s\S]*<\/style>/i.test(rootHtml)) {
    errors.push('Root index.html missing inlined CSS for file:// rendering');
  }
  if (/<script[^>]+src=["']\/src\/entry-client\.jsx["']/i.test(rootHtml)) {
    errors.push('Root index.html must not contain uncompiled /src/entry-client.jsx script');
  }
  if (stripTags(rootHtml).length < 400) errors.push('Root index.html content too short');
  if (/href=["'][^"']*sitemap\.xml["']/i.test(rootHtml)) {
    errors.push('Root index.html contains foreground UI link to sitemap.xml');
  }
  const rootRefs = [...rootHtml.matchAll(/(?:href|src)="(\.\/dist\/[^"#?]+)(?:[?#][^"]*)?"/gi)].map((m) => m[1]);
  if (rootRefs.length === 0) errors.push('Root index.html missing ./dist/ references');
  for (const ref of rootRefs) {
    if (!fs.existsSync(path.resolve(ref))) {
      errors.push(`Root index.html points to missing local file: ${ref}`);
    }
  }
}

// 6. AFF Isolation, No-Interception & Rule 4 Check across src/, public/, dist/, root index.html
const affTokensToBlock = [];
for (const entry of Object.values(affMap)) {
  affTokensToBlock.push(entry.targetUrl, new URL(entry.targetUrl).hostname, entry.inviteCode);
}
const allScanFiles = [
  rootIndexPath,
  ...walkFiles(path.resolve('src'), ['.js', '.jsx', '.json', '.css']),
  ...walkFiles(PUBLIC_DIR, []),
  ...walkFiles(DIST_DIR, ['.html', '.js', '.css', '.json', '.xml'])
];

const INTERCEPTION_PATTERNS = [
  /\balert\s*\(/,
  /\bconfirm\s*\(/,
  /window\.confirm\s*\(/,
  /a\[href[*^]=\s*["']\/go\/["']\]/
];

for (const file of allScanFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  for (const token of affTokensToBlock) {
    if (content.includes(token)) {
      errors.push(`AFF leakage detected ("${token}") in ${file}`);
    }
  }
  for (const term of FORBIDDEN_RANKING_TERMS) {
    if (content.includes(term)) {
      errors.push(`Forbidden fixed-ranking term "${term}" found in ${file}`);
    }
  }
  for (const metric of FORBIDDEN_FABRICATED_METRICS) {
    if (content.includes(metric)) {
      errors.push(`Forbidden unverified metric "${metric}" found in ${file}`);
    }
  }
  if (/file:\/\/\/[A-Za-z]:\//i.test(content)) {
    errors.push(`Forbidden local drive file:/// URL found in ${file}`);
  }
  if (!file.endsWith('.json') && !file.endsWith('.css') && !file.endsWith('.xml')) {
    for (const pat of INTERCEPTION_PATTERNS) {
      if (pat.test(content)) {
        errors.push(`Forbidden redirect interception pattern (${pat}) found in ${file}`);
      }
    }
  }
}

// Verify all 23 brand detail pages contain clean direct <a href="/go/<id>" links without onclick
for (const svc of services) {
  const detailHtml = fs.readFileSync(path.join(DIST_DIR, 'services', svc.id, 'index.html'), 'utf-8');
  const buyAnchorRegex = new RegExp(`<a[^>]+href=["']/go/${svc.id}["'][^>]*>`, 'i');
  const match = detailHtml.match(buyAnchorRegex);
  if (!match) {
    errors.push(`Brand detail page /services/${svc.id}/ missing direct <a href="/go/${svc.id}"> button`);
  } else if (/\bonclick=/i.test(match[0])) {
    errors.push(`Brand detail page /services/${svc.id}/ buy button has inline onclick handler`);
  }
}

// 7. Verify zero static HTML 302 simulation & verify server/edge redirect headers
if (fs.existsSync(path.join(PUBLIC_DIR, 'go')) || fs.existsSync(path.join(DIST_DIR, 'go'))) {
  errors.push('Static HTML /go/ folder must NOT exist (302 redirects must run server-side)');
}
for (const htmlFile of [rootIndexPath, ...walkFiles(DIST_DIR, ['.html'])]) {
  const htmlContent = fs.readFileSync(htmlFile, 'utf-8');
  if (/http-equiv=["']?refresh["']?/i.test(htmlContent)) {
    errors.push(`Meta refresh simulation found in ${htmlFile}`);
  }
}
for (const serverFile of [
  path.resolve('api/go/[id].js'),
  path.resolve('functions/go/[id].js'),
  path.resolve('worker/index.js'),
  path.resolve('vite.config.js'),
  path.resolve('vercel.json'),
  path.resolve('netlify.toml')
]) {
  const srcText = fs.readFileSync(serverFile, 'utf-8');
  for (const requiredToken of ['no-store', 'no-referrer', 'X-Robots-Tag', '302']) {
    if (!srcText.includes(requiredToken)) {
      errors.push(`Redirect target ${serverFile} missing required setting/header: ${requiredToken}`);
    }
  }
}

const wranglerJsoncPath = path.resolve('wrangler.jsonc');
if (!fs.existsSync(wranglerJsoncPath)) {
  errors.push('Missing wrangler.jsonc for Cloudflare Workers deployment');
} else {
  const wCfg = JSON.parse(fs.readFileSync(wranglerJsoncPath, 'utf-8'));
  if (wCfg.main !== 'worker/index.js' || wCfg.assets?.directory !== './dist') {
    errors.push('wrangler.jsonc must declare main: "worker/index.js" and assets.directory: "./dist"');
  }
  if (!Array.isArray(wCfg.assets?.run_worker_first) || !wCfg.assets.run_worker_first.includes('/go/*')) {
    errors.push('wrangler.jsonc must configure assets.run_worker_first including "/go/*"');
  }
}

if (vercelConfig.outputDirectory !== 'dist' || !vercelConfig.buildCommand) {
  errors.push('vercel.json must explicitly set buildCommand and outputDirectory: "dist"');
}
if (vercelConfig.trailingSlash === false) {
  errors.push('vercel.json trailingSlash must not be false (conflicts with /services/<id>/ canonicals)');
}
const hasVercelGoRewrite = (vercelConfig.rewrites || []).some(
  (r) => r.source === '/go/:id*' && r.destination === '/api/go/:id*'
);
if (!hasVercelGoRewrite) {
  errors.push('vercel.json missing /go/:id* -> /api/go/:id* fallback rewrite');
}
if (!netlifyConfig.includes('publish = "dist"') || !netlifyConfig.includes('to = "/404.html"')) {
  errors.push('netlify.toml must declare publish = "dist" and /404.html 404 rule');
}

// 8. Verify sitemaps, RSS, robots.txt, and no public/_redirects
if (fs.existsSync(path.join(PUBLIC_DIR, '_redirects')) || fs.existsSync(path.join(DIST_DIR, '_redirects'))) {
  errors.push('public/_redirects or dist/_redirects must NOT exist');
}
for (const f of [
  path.join(PUBLIC_DIR, 'sitemap.xml'),
  path.join(DIST_DIR, 'sitemap.xml'),
  path.join(PUBLIC_DIR, 'rss.xml'),
  path.join(DIST_DIR, 'rss.xml'),
  path.join(PUBLIC_DIR, 'robots.txt'),
  path.join(DIST_DIR, 'robots.txt'),
  path.join(PUBLIC_DIR, 'BingSiteAuth.xml'),
  path.join(DIST_DIR, 'BingSiteAuth.xml'),
  path.join(DIST_DIR, '404.html')
]) {
  if (!fs.existsSync(f) || fs.statSync(f).size === 0) errors.push(`Missing or empty file: ${f}`);
}

const robotsTxt = fs.existsSync(path.join(PUBLIC_DIR, 'robots.txt'))
  ? fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf-8')
  : '';
for (const token of ['Allow: /', 'Disallow: /go/', 'Sitemap: https://quanqiujichang.mom/sitemap.xml']) {
  if (!robotsTxt.includes(token)) {
    errors.push(`public/robots.txt missing directive: ${token}`);
  }
}
if (/Disallow:\s*\/research/i.test(robotsTxt)) {
  errors.push('public/robots.txt must NOT disallow /research/');
}

// 9. Content Quality Hard Gates (86 articles >= 1500 chars, >=3 sections, >=3 FAQs >= 200 chars, 0 duplicate sentences; 17 topics & 23 brands)
const topicsList = JSON.parse(fs.readFileSync(path.resolve('src/data/topics.json'), 'utf-8')).topics;
const guidePlatforms = JSON.parse(fs.readFileSync(path.resolve('src/data/guides.json'), 'utf-8')).platforms;
const docsMap = JSON.parse(fs.readFileSync(path.resolve('src/data/docs.json'), 'utf-8'));

function extractArticleBodyChars(art) {
  return [
    art.directAnswer || '',
    ...(art.background || []),
    ...(art.mechanism || []),
    ...(art.scenarios || []),
    ...(art.analysisComparison || []),
    ...(art.analysis || []),
    ...(art.resultInterpretation || []),
    ...(art.targetUsers || []),
    ...(art.actionableGuide || []),
    ...(art.commonMistakes || []),
    ...(art.risksAndCautions || []),
    ...(art.useCases || []),
    ...(art.pros || []),
    ...(art.cons || []),
    ...(art.cautions || []),
    art.section1?.summary || '',
    art.section1?.dataProvided || '',
    art.section1?.cannotDetect || '',
    ...(art.glossary ? art.glossary.map((g) => (g.term || '') + (g.definition || '')) : []),
    ...(art.section2?.steps ? art.section2.steps.map((s) => (s.step || '') + (s.detail || '')) : []),
    art.section2?.sampleInterpretation || '',
    art.section2?.normalCriteria || '',
    ...(art.section2?.comparisonTable
      ? [art.section2.comparisonTable.headers.join(''), ...art.section2.comparisonTable.rows.flat()]
      : []),
    art.section3?.anomalyTroubleshooting || '',
    art.section3?.deviceDifferences || '',
    art.section3?.applicationCase || '',
    art.shandianshuContext || '',
    art.conclusion || '',
    ...(art.steps ? art.steps.map((s) => (s.step || '') + (s.detail || '')) : []),
    ...(art.comparisonTable ? [art.comparisonTable.headers.join(''), ...art.comparisonTable.rows.flat()] : [])
  ].join('').length;
}

const allMonographs = [...allArticles, ...aiToolGuides, ...networkToolGuides];
const seenGlobalSentences = new Map();
for (const art of allMonographs) {
  const id = art.questionCode || art.slug;
  const bodyChars = extractArticleBodyChars(art);
  if (bodyChars < 1500) {
    errors.push(`Article "${id}" body under 1500 chars: ${bodyChars}`);
  }
  const faqList = art.faqs || [];
  if (faqList.length < 3 || faqList.length > 5) {
    errors.push(`Article "${id}" must have 3-5 FAQs (found ${faqList.length})`);
  } else {
    const faqChars = faqList.reduce((acc, f) => acc + (f.a || '').length, 0);
    if (faqChars < 200) {
      errors.push(`Article "${id}" FAQ answers under 200 chars: ${faqChars}`);
    }
  }
  const sectionCount = art.questionCode
    ? 9
    : art.section1 && art.section2 && art.section3
      ? 3
      : [
          Boolean(art.directAnswer),
          Boolean(art.background?.length),
          Boolean(art.analysis?.length || art.resultInterpretation?.length),
          Boolean(art.comparisonTable || art.steps),
          Boolean(art.pros?.length || art.cons?.length || art.useCases?.length || art.targetUsers?.length),
          Boolean(art.conclusion)
        ].filter(Boolean).length;
  if (sectionCount < 3) {
    errors.push(`Article "${id}" has fewer than 3 content sections (${sectionCount})`);
  }
  const fullTextForDup = [
    art.directAnswer || '',
    ...(art.background || []),
    ...(art.mechanism || []),
    ...(art.scenarios || []),
    ...(art.analysisComparison || []),
    ...(art.analysis || []),
    ...(art.resultInterpretation || []),
    ...(art.targetUsers || []),
    ...(art.actionableGuide || []),
    art.section1?.summary || '',
    art.section1?.dataProvided || '',
    art.section1?.cannotDetect || '',
    ...(art.glossary ? art.glossary.map((g) => g.definition || '') : []),
    ...(art.section2?.steps ? art.section2.steps.map((s) => s.detail || '') : []),
    art.section2?.sampleInterpretation || '',
    art.section2?.normalCriteria || '',
    art.section3?.anomalyTroubleshooting || '',
    art.section3?.deviceDifferences || '',
    art.section3?.applicationCase || '',
    art.conclusion || '',
    ...faqList.map((f) => f.a || '')
  ].join('。');
  for (const sent of fullTextForDup.split(/[。！？；]/).map((s) => s.trim()).filter((s) => s.length >= 18)) {
    const prev = seenGlobalSentences.get(sent);
    if (prev && prev !== id) {
      errors.push(`Duplicate sentence across articles "${prev}" and "${id}": "${sent.slice(0, 40)}..."`);
    } else {
      seenGlobalSentences.set(sent, id);
    }
  }
}

// 9b. Phase-2 Hard Gates for 14 Network Tool Guides
const seenNetKeywords = new Set();
for (const nt of networkToolGuides) {
  if (!nt.section1 || !nt.section2 || !nt.section3) {
    errors.push(`Network tool "${nt.slug}" missing 3-section structure`);
    continue;
  }
  if (!Array.isArray(nt.glossary) || nt.glossary.length < 3) {
    errors.push(`Network tool "${nt.slug}" missing >=3 glossary entries`);
  }
  if (!nt.primaryKeyword || !Array.isArray(nt.secondaryKeywords) || nt.secondaryKeywords.length < 3) {
    errors.push(`Network tool "${nt.slug}" missing primary/secondary keywords`);
  } else {
    const sig = [nt.primaryKeyword, ...nt.secondaryKeywords].sort().join('|');
    if (seenNetKeywords.has(sig)) errors.push(`Duplicate keyword combo for network tool "${nt.slug}"`);
    seenNetKeywords.add(sig);
  }
  const pureBody = [
    nt.directAnswer || '',
    nt.section1.summary || '',
    nt.section1.dataProvided || '',
    nt.section1.cannotDetect || '',
    ...(nt.glossary || []).map((g) => (g.term || '') + (g.definition || '')),
    ...(nt.section2.steps || []).map((s) => (s.step || '') + (s.detail || '')),
    nt.section2.sampleInterpretation || '',
    nt.section2.normalCriteria || '',
    ...(nt.section2.comparisonTable ? [nt.section2.comparisonTable.headers.join(''), ...nt.section2.comparisonTable.rows.flat()] : []),
    nt.section3.anomalyTroubleshooting || '',
    nt.section3.deviceDifferences || '',
    nt.section3.applicationCase || ''
  ].join('');
  const cjkLen = (pureBody.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g) || []).length;
  if (cjkLen < 1500 || cjkLen > 2000) {
    errors.push(`Network tool "${nt.slug}" pure Chinese body chars=${cjkLen} outside 1500-2000 target`);
  }
  const ntHtmlPath = path.join(DIST_DIR, 'tools', 'network', nt.slug, 'index.html');
  if (fs.existsSync(ntHtmlPath)) {
    const ntHtml = fs.readFileSync(ntHtmlPath, 'utf-8');
    for (const token of [
      '第一小节：工具原理与核心技术',
      '第二小节：实际操作与结果分析',
      '第三小节：常见问题与实际应用',
      '本文目录导航',
      '关联工具',
      '相关技术教程',
      `href="/tools/network-utilities#${nt.categoryId}"`,
      `href="${nt.officialUrl}"`,
      '"@type":"Article"',
      '"@type":"BreadcrumbList"',
      '"@type":"FAQPage"'
    ]) {
      if (!ntHtml.includes(token)) {
        errors.push(`Network tool "${nt.slug}" rendered HTML missing "${token}"`);
      }
    }
    const routesStr = (nt.relatedRoutes || []).join(' ');
    const hasDnsOrRoute = routesStr.includes('dns') || routesStr.includes('latency');
    const hasIeplOrIplc = routesStr.includes('iepl') || routesStr.includes('iplc');
    const hasVlessOrReality = routesStr.includes('vless') || routesStr.includes('reality');
    if (!hasDnsOrRoute || !hasIeplOrIplc || !hasVlessOrReality) {
      errors.push(`Network tool "${nt.slug}" missing required DNS/IEPL/VLESS cross-links`);
    }
    const hasGoSds = ntHtml.includes('href="/go/shandianshu"');
    if (nt.showAirportRecommendation && !hasGoSds) {
      errors.push(`Airport-relevant tool "${nt.slug}" missing /go/shandianshu`);
    }
    if (!nt.showAirportRecommendation && hasGoSds) {
      errors.push(`Pure-tech tool "${nt.slug}" should NOT inject /go/shandianshu`);
    }
  }
}

for (const topic of topicsList) {
  if (!topic.sections || topic.sections.length < 3) {
    errors.push(`Topic ${topic.path} has fewer than 3 sections`);
  }
  if (!topic.faqs || topic.faqs.length < 3) {
    errors.push(`Topic ${topic.path} missing >=3 FAQs`);
  } else {
    const faqChars = topic.faqs.reduce((acc, f) => acc + (f.a || '').length, 0);
    if (faqChars < 200) errors.push(`Topic ${topic.path} FAQ answers under 200 chars (${faqChars})`);
  }
}

for (const plat of guidePlatforms) {
  if (!plat.faq || plat.faq.length < 3) {
    errors.push(`Platform hub /guides/${plat.slug} missing >=3 FAQs`);
  } else {
    const faqChars = plat.faq.reduce((acc, f) => acc + (f.a || '').length, 0);
    if (faqChars < 200) errors.push(`Platform hub /guides/${plat.slug} FAQ answers under 200 chars (${faqChars})`);
  }
}

for (const svc of services) {
  if (!svc.faqs || svc.faqs.length < 3) {
    errors.push(`Service ${svc.id} missing >=3 FAQs`);
  } else {
    const faqChars = svc.faqs.reduce((acc, f) => acc + (f.a || '').length, 0);
    if (faqChars < 200) errors.push(`Service ${svc.id} FAQ answers under 200 chars (${faqChars})`);
  }
}

for (const [docKey, docObj] of Object.entries(docsMap)) {
  const docText = [
    docObj.description || '',
    docObj.lead || '',
    ...(docObj.sections || []).map((s) => (s.heading || '') + (s.paragraphs || []).join('')),
    ...(docObj.qaList || []).map((q) => (q.q || '') + (q.a || '')),
    ...(docObj.tags || []).map((t) => (t.term || '') + (t.category || ''))
  ].join('').length;
  if (docText < 850) {
    errors.push(`Doc page ${docKey} too thin (${docText} chars)`);
  }
}

if (errors.length > 0) {
  console.error('Verification FAILED with errors:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log(
  `Verification PASSED: ${expectedRoutes.length} routes (${navPaths.length} nav + ${services.length} /services/<id>/ + ${allArticles.length} articles + ${aiToolGuides.length} AI guides + ${networkToolGuides.length} network tool guides), 0 broken internal links, 0 AFF leaks, RSS & Sitemap verified, Rule 3 & 4 compliant.`
);
