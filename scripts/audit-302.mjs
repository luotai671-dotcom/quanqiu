import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const PORT = 4174;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.length === 0 || exts.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

async function waitForServer(url, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {
      // Wait for server bind
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function run() {
  const services = JSON.parse(fs.readFileSync(path.resolve('src/data/services.json'), 'utf-8'));
  const affMap = JSON.parse(fs.readFileSync(path.resolve('server/aff-redirects.json'), 'utf-8'));
  const vercelCfg = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf-8'));
  const netlifyCfg = fs.readFileSync(path.resolve('netlify.toml'), 'utf-8');
  const apiHandler = fs.readFileSync(path.resolve('api/go/[id].js'), 'utf-8');
  const edgeHandler = fs.readFileSync(path.resolve('functions/go/[id].js'), 'utf-8');

  const proc = spawn(
    'node',
    ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
    { stdio: 'ignore' }
  );

  const results = [];
  const record = (num, title, ok, detail) => {
    results.push({ num, title, ok, detail });
    console.log(`[${ok ? 'PASS' : 'FAIL'}] #${num} ${title} -> ${detail}`);
  };

  try {
    await waitForServer(`${BASE_URL}/`);

    // Fetch hub pages
    const [homeRes, brandsRes, rankingsRes, priceRes] = await Promise.all([
      fetch(`${BASE_URL}/`),
      fetch(`${BASE_URL}/brands`),
      fetch(`${BASE_URL}/topics/rankings`),
      fetch(`${BASE_URL}/price-watch`)
    ]);
    const [homeHtml, brandsHtml, rankingsHtml, priceHtml] = await Promise.all([
      homeRes.text(),
      brandsRes.text(),
      rankingsRes.text(),
      priceRes.text()
    ]);

    // Fetch all 23 detail pages and 23 /go/<id> 302 responses
    const detailChecks = {};
    const goChecks = {};
    for (const s of services) {
      const dRes = await fetch(`${BASE_URL}${s.detailPath}`);
      const dHtml = await dRes.text();
      detailChecks[s.id] = { status: dRes.status, html: dHtml };

      const gRes = await fetch(`${BASE_URL}${s.officialUrl}`, { redirect: 'manual' });
      goChecks[s.id] = {
        status: gRes.status,
        location: gRes.headers.get('location') || '',
        cc: gRes.headers.get('cache-control') || '',
        rp: gRes.headers.get('referrer-policy') || '',
        xrt: gRes.headers.get('x-robots-tag') || ''
      };
    }

    // 1. 闪电鼠 direct buy button & 302
    const sds = services.find((s) => s.id === 'shandianshu');
    const sdsBtnOk =
      homeHtml.includes('href="/go/shandianshu"') &&
      brandsHtml.includes('href="/go/shandianshu"') &&
      rankingsHtml.includes('href="/go/shandianshu"') &&
      detailChecks.shandianshu.html.includes('href="/go/shandianshu"');
    const sdsGoOk =
      goChecks.shandianshu.status === 302 &&
      goChecks.shandianshu.location === affMap.shandianshu.targetUrl;
    record(1, '点击闪电鼠购买按钮是否直接跳转', Boolean(sds && sdsBtnOk && sdsGoOk), `${goChecks.shandianshu.status} -> ${goChecks.shandianshu.location}`);

    // 2. 其他 22 家品牌购买按钮 & 302
    const others = services.filter((s) => s.id !== 'shandianshu');
    const otherOkList = others.filter((s) => {
      const btnPresent =
        brandsHtml.includes(`href="/go/${s.id}"`) &&
        rankingsHtml.includes(`href="/go/${s.id}"`) &&
        priceHtml.includes(`href="/go/${s.id}"`) &&
        detailChecks[s.id].html.includes(`href="/go/${s.id}"`);
      const goOk = goChecks[s.id].status === 302 && goChecks[s.id].location === affMap[s.id].targetUrl;
      return btnPresent && goOk;
    });
    record(2, '点击其他22家品牌购买按钮是否直接跳转', otherOkList.length === 22, `${otherOkList.length}/22 品牌直连 /go/<id> 且 302 精确匹配`);

    // 3 & 4. 浏览器确认提示 & alert/confirm 检查
    const scanFiles = [
      path.resolve('index.html'),
      ...walkFiles(path.resolve('src'), ['.js', '.jsx', '.json']),
      ...walkFiles(DIST_DIR, ['.html', '.js'])
    ];
    const promptHits = [];
    const alertConfirmHits = [];
    for (const f of scanFiles) {
      const c = fs.readFileSync(f, 'utf-8');
      if (!f.endsWith('.json')) {
        if (/window\.confirm\s*\(|确认跳转|是否前往/.test(c)) promptHits.push(f);
        if (/\balert\s*\(|\bconfirm\s*\(/.test(c)) alertConfirmHits.push(f);
      }
    }
    record(3, '是否出现浏览器确认提示', promptHits.length === 0, promptHits.length === 0 ? '0 处确认弹窗提示' : promptHits.join(', '));
    record(4, '是否出现alert或confirm', alertConfirmHits.length === 0, alertConfirmHits.length === 0 ? '0 处 alert/confirm 调用' : alertConfirmHits.join(', '));

    // 5. 是否出现中间跳转页面
    const hasStaticGoDir = fs.existsSync(path.join(DIST_DIR, 'go')) || fs.existsSync(path.join(PUBLIC_DIR, 'go'));
    const refreshHits = [path.resolve('index.html'), ...walkFiles(DIST_DIR, ['.html'])].filter((f) =>
      /http-equiv=["']?refresh["']?/i.test(fs.readFileSync(f, 'utf-8'))
    );
    record(5, '是否出现中间跳转页面', !hasStaticGoDir && refreshHits.length === 0, '无静态 /go/ 中间页与 meta refresh');

    // 6. 本地预览 HTTP 服务是否正常
    const all200 =
      homeRes.status === 200 &&
      brandsRes.status === 200 &&
      rankingsRes.status === 200 &&
      priceRes.status === 200 &&
      services.every((s) => detailChecks[s.id].status === 200);
    record(6, '本地预览HTTP服务是否正常', all200, `首页/栏目页 + ${services.length}/23 详情页 HTTP 200`);

    // 7. 正式部署 HTTP 302 配置是否完整
    const prodOk =
      services.every((s) => {
        const vr = (vercelCfg.redirects || []).find((r) => r.source === `/go/${s.id}`);
        return (
          vr &&
          vr.statusCode === 302 &&
          vr.destination === affMap[s.id].targetUrl &&
          netlifyCfg.includes(`from = "/go/${s.id}"`) &&
          netlifyCfg.includes(`to = "${affMap[s.id].targetUrl}"`)
        );
      }) &&
      apiHandler.includes('statusCode = 302') &&
      edgeHandler.includes('status: 302') &&
      vercelCfg.headers?.some((h) => h.source === '/go/:id') &&
      netlifyCfg.includes('Referrer-Policy = "no-referrer"');
    record(7, '正式部署HTTP 302是否正常', prodOk, 'Vercel / Netlify / Cloudflare Pages / API 规则 23/23 对齐');

    // 8. 邀请码是否完整保留
    const inviteOk = services.every((s) => {
      const code = affMap[s.id].inviteCode;
      return goChecks[s.id].location.includes(`code=${code}`) && goChecks[s.id].location === affMap[s.id].targetUrl;
    });
    record(8, '邀请码是否完整保留', inviteOk, '23/23 Location 响应头完整保留原始 ?code= 参数');

    // 9. 是否存在 AFF 原始链接泄露
    const affTokens = Object.values(affMap).flatMap((e) => [e.targetUrl, new URL(e.targetUrl).hostname, e.inviteCode]);
    const publicFiles = [
      path.resolve('index.html'),
      ...walkFiles(path.resolve('src'), ['.js', '.jsx', '.json', '.css']),
      ...walkFiles(PUBLIC_DIR, []),
      ...walkFiles(DIST_DIR, ['.html', '.js', '.css', '.json', '.xml'])
    ];
    const leakHits = [];
    for (const f of publicFiles) {
      const c = fs.readFileSync(f, 'utf-8');
      for (const tok of affTokens) {
        if (c.includes(tok)) leakHits.push(`${f}:${tok}`);
      }
    }
    record(9, '是否存在AFF原始链接泄露', leakHits.length === 0, leakHits.length === 0 ? 'src/public/dist/index.html 0 泄露' : leakHits[0]);

    // 10. 是否存在 404 或错误跳转
    const fallbackRes = await fetch(`${BASE_URL}/go/__nonexistent__`, { redirect: 'manual' });
    const no404 =
      services.every((s) => goChecks[s.id].status === 302 && detailChecks[s.id].status === 200) &&
      fallbackRes.status === 302 &&
      fallbackRes.headers.get('location') === '/brands';
    record(10, '是否存在404或错误跳转', no404, `23/23 正常 302，未知 /go/* 安全回退 ${fallbackRes.status} -> /brands`);

    // 11. 手机端和桌面端是否都能正常使用
    const layoutCss = fs.readFileSync(path.resolve('src/styles/layout.css'), 'utf-8');
    const componentsCss = fs.readFileSync(path.resolve('src/styles/components.css'), 'utf-8');
    const responsiveOk =
      layoutCss.includes('@media (max-width: 1279px)') &&
      layoutCss.includes('@media (max-width: 767px)') &&
      layoutCss.includes('.gai-mobile-bar') &&
      componentsCss.includes('.gai-btn') &&
      homeHtml.includes('name="viewport"') &&
      services.every((s) => detailChecks[s.id].html.includes(`href="${s.officialUrl}"`));
    record(11, '手机端和桌面端是否都能正常使用', responsiveOk, '桌面三栏/平板双栏/手机抽屉样式及全端按钮直链就绪');

    // 12. 是否存在重复跳转或循环跳转
    const noLoopOk = services.every((s) => {
      const loc = goChecks[s.id].location;
      return (
        loc.startsWith('https://') &&
        !loc.includes('quanqiujichang.mom') &&
        !loc.includes('127.0.0.1') &&
        !loc.includes('localhost') &&
        !loc.includes('/go/')
      );
    });
    record(12, '是否存在重复跳转或循环跳转', noLoopOk, '23/23 单跳直达外部官网 https:// 目标，无循环跳转');
  } finally {
    proc.kill();
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n302 AUDIT SUMMARY: ${results.length - failed.length}/${results.length} PASSED`);
  if (failed.length > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
