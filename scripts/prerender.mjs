import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');
const ROOT_INDEX = path.resolve('index.html');
const SSR_ENTRY = pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href;
const DOMAIN = 'https://quanqiujichang.mom';
const LAST_MOD = '2026-12-18';

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildFileRuntimeScript(distBase, cssRelPath) {
  return `<script>
(function(){
  if(location.protocol!=='file:')return;
  var B=${JSON.stringify(distBase)};
  var cssHref=B+'/'+${JSON.stringify(cssRelPath)};
  if(!document.querySelector('link[data-gai-file-css]')){
    var l=document.createElement('link');
    l.rel='stylesheet';
    l.href=cssHref;
    l.setAttribute('data-gai-file-css','1');
    document.head.appendChild(l);
  }
  function fixUrl(u){
    if(!u||u.charAt(0)!=='/')return u;
    return B+u;
  }
  function showLocalPreviewBanner(){
    if(document.getElementById('gai-file-mode-banner'))return;
    var bar=document.createElement('div');
    bar.id='gai-file-mode-banner';
    bar.style.cssText='background:#0D3538;color:#EEF2F5;padding:9px 14px;font-size:12.5px;border-bottom:2px solid #D97724;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;position:relative;z-index:70;';
    bar.innerHTML='<span>提示：当前处于本地离线预览，品牌 302 直达通道需在 HTTP 服务下运行，请双击「启动本地预览.bat」后访问</span><a href="http://127.0.0.1:4173" style="color:#E2CEAA;font-weight:700;text-decoration:underline;">http://127.0.0.1:4173</a>';
    if(document.body)document.body.insertBefore(bar,document.body.firstChild);
  }
  function rewriteDom(){
    showLocalPreviewBanner();
    document.querySelectorAll('img[src^="/"]').forEach(function(el){
      el.setAttribute('src',fixUrl(el.getAttribute('src')));
    });
    document.querySelectorAll('link[href^="/"]').forEach(function(el){
      var h=el.getAttribute('href');
      if(h.indexOf('.css')===-1)el.setAttribute('href',fixUrl(h));
    });
    document.querySelectorAll('a[href^="/"]').forEach(function(a){
      var raw=a.getAttribute('href');
      if(raw.indexOf('/go/')===0){
        a.setAttribute('href','http://127.0.0.1:4173'+raw);
        return;
      }
      var parts=raw.split('#');
      var p=parts[0].replace(/\\/+$/,'');
      var hash=parts[1]?'#'+parts[1]:'';
      var target=(p===''||p==='/')?(B+'/index.html'):(B+p+'/index.html');
      a.setAttribute('href',target+hash);
    });
  }
  function bindInteractive(){
    var sidebar=document.querySelector('.gai-sidebar');
    var backdrop=document.querySelector('.gai-drawer-backdrop');
    var menuBtn=document.querySelector('.gai-menu-trigger');
    var closeBtn=document.querySelector('.gai-sidebar-close');
    function setDrawer(open){
      if(sidebar)sidebar.classList.toggle('is-open',open);
      if(backdrop)backdrop.classList.toggle('is-open',open);
    }
    if(menuBtn)menuBtn.addEventListener('click',function(){setDrawer(true);});
    if(closeBtn)closeBtn.addEventListener('click',function(){setDrawer(false);});
    if(backdrop)backdrop.addEventListener('click',function(){setDrawer(false);});
    document.querySelectorAll('.gai-nav-group-btn').forEach(function(btn){
      btn.addEventListener('click',function(){
        var ul=btn.parentElement&&btn.parentElement.querySelector('.gai-nav-list');
        var exp=btn.getAttribute('aria-expanded')==='true';
        btn.setAttribute('aria-expanded',exp?'false':'true');
        if(ul)ul.style.display=exp?'none':'';
      });
    });
    document.querySelectorAll('button[aria-label^="复制优惠码"]').forEach(function(btn){
      btn.addEventListener('click',function(){
        var code=(btn.getAttribute('aria-label')||'').replace('复制优惠码 ','').trim();
        if(!code)return;
        if(navigator.clipboard&&navigator.clipboard.writeText){
          navigator.clipboard.writeText(code).catch(function(){});
        }
        btn.textContent='已复制';
        setTimeout(function(){btn.textContent='复制优惠码';},1800);
      });
    });
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){rewriteDom();bindInteractive();});
  }else{
    rewriteDom();bindInteractive();
  }
})();
</script>`;
}

function buildRootInteractiveScript() {
  return `<script>
(function(){
  if(location.protocol==='file:'){
    if(!document.getElementById('gai-file-mode-banner')){
      var bar=document.createElement('div');
      bar.id='gai-file-mode-banner';
      bar.style.cssText='background:#0D3538;color:#EEF2F5;padding:9px 14px;font-size:12.5px;border-bottom:2px solid #D97724;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;position:relative;z-index:70;';
      bar.innerHTML='<span>提示：当前处于本地离线预览，品牌 302 直达通道需在 HTTP 服务下运行，请双击「启动本地预览.bat」后访问</span><a href="http://127.0.0.1:4173" style="color:#E2CEAA;font-weight:700;text-decoration:underline;">http://127.0.0.1:4173</a>';
      if(document.body)document.body.insertBefore(bar,document.body.firstChild);
    }
    document.querySelectorAll('a').forEach(function(a){
      var raw=a.getAttribute('href');
      if(raw&&raw.indexOf('/go/')===0){
        a.setAttribute('href','http://127.0.0.1:4173'+raw);
      }
    });
  }
  var sidebar=document.querySelector('.gai-sidebar');
  var backdrop=document.querySelector('.gai-drawer-backdrop');
  var menuBtn=document.querySelector('.gai-menu-trigger');
  var closeBtn=document.querySelector('.gai-sidebar-close');
  function setDrawer(open){
    if(sidebar)sidebar.classList.toggle('is-open',open);
    if(backdrop)backdrop.classList.toggle('is-open',open);
  }
  if(menuBtn)menuBtn.addEventListener('click',function(){setDrawer(true);});
  if(closeBtn)closeBtn.addEventListener('click',function(){setDrawer(false);});
  if(backdrop)backdrop.addEventListener('click',function(){setDrawer(false);});
  document.querySelectorAll('.gai-nav-group-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var ul=btn.parentElement&&btn.parentElement.querySelector('.gai-nav-list');
      var exp=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',exp?'false':'true');
      if(ul)ul.style.display=exp?'none':'';
    });
  });
  document.querySelectorAll('button[aria-label^="复制优惠码"]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var code=(btn.getAttribute('aria-label')||'').replace('复制优惠码 ','').trim();
      if(!code)return;
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(code).catch(function(){});
      }
      btn.textContent='已复制';
      setTimeout(function(){btn.textContent='复制优惠码';},1800);
    });
  });
})();
</script>`;
}

async function run() {
  const site = JSON.parse(fs.readFileSync(path.resolve('src/data/site.json'), 'utf-8'));
  const templatePath = path.join(DIST_DIR, 'template.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const assetsDir = path.join(DIST_DIR, 'assets');
  const cssFile = fs.readdirSync(assetsDir).find((f) => f.endsWith('.css'));
  if (!cssFile) {
    throw new Error('Built CSS file not found in dist/assets');
  }
  const cssRelPath = `assets/${cssFile}`;
  const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf-8');

  const { render, getAllStaticRoutes } = await import(SSR_ENTRY);
  const routes = getAllStaticRoutes();
  const rssItems = [];
  let homeHtmlRendered = '';

  for (const routePath of routes) {
    const { html, meta } = render(routePath);
    const canonical = `${DOMAIN}${routePath === '/' ? '/' : routePath}`;
    const safeTitle = escapeAttr(meta.title);
    const safeDesc = escapeAttr(meta.description);

    const jsonLdBlocks = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '全球机场研究所 · GLOBAL AIRPORT INSTITUTE',
        url: DOMAIN,
        logo: `${DOMAIN}/assets/logo-mark.svg`,
        email: site.contactEmail
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: (meta.breadcrumb || [{ name: '研究所首页', url: '/' }]).map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${DOMAIN}${b.url}`
        }))
      }
    ];

    if (meta.type === 'article') {
      jsonLdBlocks.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.title,
        description: meta.description,
        inLanguage: 'zh-CN',
        image: `${DOMAIN}/images/brand-key-visual.svg`,
        datePublished: meta.publishedAt || LAST_MOD,
        dateModified: LAST_MOD,
        mainEntityOfPage: canonical,
        author: { '@type': 'Organization', name: '全球机场研究所' },
        publisher: {
          '@type': 'Organization',
          name: '全球机场研究所 · GLOBAL AIRPORT INSTITUTE',
          logo: {
            '@type': 'ImageObject',
            url: `${DOMAIN}/assets/logo-mark.svg`
          }
        }
      });

      rssItems.push({
        title: meta.title,
        link: canonical,
        description: meta.description,
        pubDate: new Date(`${meta.publishedAt || LAST_MOD}T08:00:00Z`).toUTCString()
      });
    } else {
      jsonLdBlocks.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: meta.title,
        description: meta.description,
        url: canonical
      });
    }

    if (meta.faqs && meta.faqs.length > 0) {
      jsonLdBlocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: meta.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    const googleVerifyToken =
      process.env.GOOGLE_SITE_VERIFICATION || site.searchVerification?.googleSiteVerification || '';
    const bingVerifyToken =
      process.env.BING_SITE_VERIFICATION || site.searchVerification?.bingSiteVerification || '';

    const headList = [
      `<link rel="canonical" href="${canonical}" />`,
      `<meta name="robots" content="index, follow" />`,
      `<meta property="og:type" content="${meta.type === 'article' ? 'article' : 'website'}" />`,
      `<meta property="og:locale" content="zh_CN" />`,
      `<meta property="og:site_name" content="全球机场研究所 · GLOBAL AIRPORT INSTITUTE" />`,
      `<meta property="og:title" content="${safeTitle}" />`,
      `<meta property="og:description" content="${safeDesc}" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:image" content="${DOMAIN}/images/brand-key-visual.svg" />`,
      `<meta property="og:image:alt" content="${safeTitle}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${safeTitle}" />`,
      `<meta name="twitter:description" content="${safeDesc}" />`
    ];

    if (googleVerifyToken) {
      headList.push(
        `<meta name="google-site-verification" content="${escapeAttr(googleVerifyToken)}" />`
      );
    }
    if (bingVerifyToken) {
      headList.push(
        `<meta name="msvalidate.01" content="${escapeAttr(bingVerifyToken)}" />`
      );
    }

    for (const block of jsonLdBlocks) {
      headList.push(`<script type="application/ld+json">${JSON.stringify(block)}</script>`);
    }

    const baseHtml = template
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace('<!--app-head-->', headList.join('\n    '))
      .replace('<!--app-html-->', html);

    if (routePath === '/') {
      const distHome = baseHtml.replace('</body>', `${buildFileRuntimeScript('.', cssRelPath)}\n</body>`);
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), distHome, 'utf-8');
      homeHtmlRendered = baseHtml;
    } else {
      const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
      const segments = cleanRoute.split('/').length;

      // 1) dist/<route>/index.html
      const dirBase = Array(segments).fill('..').join('/');
      const targetDir = path.join(DIST_DIR, cleanRoute);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(
        path.join(targetDir, 'index.html'),
        baseHtml.replace('</body>', `${buildFileRuntimeScript(dirBase, cssRelPath)}\n</body>`),
        'utf-8'
      );

      // 2) dist/<route>.html (clean URL static lookup)
      const fileBase = segments <= 1 ? '.' : Array(segments - 1).fill('..').join('/');
      fs.writeFileSync(
        path.join(DIST_DIR, `${cleanRoute}.html`),
        baseHtml.replace('</body>', `${buildFileRuntimeScript(fileBase, cssRelPath)}\n</body>`),
        'utf-8'
      );
    }
  }

  // Remove temporary dist/template.html so only clean index.html remains
  fs.unlinkSync(templatePath);

  // Generate standalone offline-ready root index.html (fixing direct file:// opening)
  let rootStandalone = homeHtmlRendered
    .replace(/<script\s+type="module"[^>]*><\/script>\s*/gi, '')
    .replace(/<link\s+rel="modulepreload"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="stylesheet"[^>]*href="\/assets\/[^"]+"[^>]*>\s*/gi, '')
    .replace('</head>', `  <style>\n${cssContent}\n  </style>\n  </head>`)
    .replace(/(href|src)="\/(assets|images|favicon)\/([^"]+)"/g, '$1="./dist/$2/$3"')
    .replace(/href="\/(rss\.xml)"/g, 'href="./dist/$1"')
    .replace(/href="(\/[^"#?]*)(#[^"]*)?"/g, (full, p, hash = '') => {
      if (p.startsWith('/go/')) return full;
      const clean = p.replace(/\/+$/, '');
      if (!clean || clean === '/') return `href="./index.html${hash}"`;
      return `href="./dist${clean}/index.html${hash}"`;
    })
    .replace('</body>', `${buildRootInteractiveScript()}\n</body>`);

  fs.writeFileSync(ROOT_INDEX, rootStandalone, 'utf-8');

  // Generate sitemap.xml in both public/ and dist/
  const urlEntries = routes
    .map((routePath) => {
      const loc = `${DOMAIN}${routePath === '/' ? '/' : routePath}`;
      const priority =
        routePath === '/'
          ? '1.0'
          : routePath.startsWith('/services/') ||
              routePath.startsWith('/research/') ||
              routePath.startsWith('/articles/') ||
              routePath.startsWith('/tools/ai/') ||
              routePath.startsWith('/tools/network/')
            ? '0.8'
            : '0.7';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate RSS 2.0 feed in both public/ and dist/
  const rssEntries = rssItems
    .slice(0, 50)
    .map(
      (item) => `  <item>\n    <title>${escapeXml(item.title)}</title>\n    <link>${escapeXml(item.link)}</link>\n    <guid>${escapeXml(item.link)}</guid>\n    <pubDate>${item.pubDate}</pubDate>\n    <description>${escapeXml(item.description)}</description>\n  </item>`
    )
    .join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n  <title>全球机场研究所 · GLOBAL AIRPORT INSTITUTE</title>\n  <link>${DOMAIN}/</link>\n  <atom:link href="${DOMAIN}/rss.xml" rel="self" type="application/rss+xml" />\n  <description>${escapeXml(site.description)}</description>\n  <language>zh-CN</language>\n  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${rssEntries}\n</channel>\n</rss>\n`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'rss.xml'), rssXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf-8');

  // Generate BingSiteAuth.xml & optional Google HTML verification file
  const activeBingToken =
    process.env.BING_SITE_VERIFICATION || site.searchVerification?.bingSiteVerification || '';
  if (activeBingToken) {
    const bingXml = `<?xml version="1.0"?>\n<users>\n\t<user>${escapeXml(activeBingToken)}</user>\n</users>\n`;
    fs.writeFileSync(path.join(PUBLIC_DIR, 'BingSiteAuth.xml'), bingXml, 'utf-8');
    fs.writeFileSync(path.join(DIST_DIR, 'BingSiteAuth.xml'), bingXml, 'utf-8');
  } else if (fs.existsSync(path.join(PUBLIC_DIR, 'BingSiteAuth.xml'))) {
    fs.copyFileSync(path.join(PUBLIC_DIR, 'BingSiteAuth.xml'), path.join(DIST_DIR, 'BingSiteAuth.xml'));
  }

  const googleHtmlFile =
    process.env.GOOGLE_HTML_VERIFICATION_FILE || site.searchVerification?.googleHtmlVerificationFile || '';
  if (googleHtmlFile && /^google[a-zA-Z0-9_-]+\.html$/.test(googleHtmlFile)) {
    const content = `google-site-verification: ${googleHtmlFile}\n`;
    fs.writeFileSync(path.join(DIST_DIR, googleHtmlFile), content, 'utf-8');
  }

  // Generate clean static 404.html for hosting platforms
  const notFoundHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>404 页面未找到 - 全球机场研究所</title>
    <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
    <link rel="stylesheet" href="/${cssRelPath}" />
  </head>
  <body style="background:#EEF2F5;color:#14171A;font-family:system-ui,-apple-system,sans-serif;padding:48px 16px;">
    <main style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #d5dfe6;border-top:4px solid #0D3538;border-radius:8px;padding:28px;">
      <div style="font-size:12px;font-family:monospace;color:#D97724;margin-bottom:8px;">HTTP 404 · GLOBAL AIRPORT INSTITUTE</div>
      <h1 style="margin:0 0 12px;font-size:24px;color:#0D3538;">未找到您访问的档案页面</h1>
      <p style="margin:0 0 20px;line-height:1.6;color:#3d4b56;">该 URL 可能已迁移或输入有误。您可以返回研究所首页查看 20 项核心研究问题与 23 家建档品牌资料。</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="/" style="padding:9px 16px;background:#0D3538;color:#fff;text-decoration:none;border-radius:4px;font-weight:600;">返回研究所首页</a>
        <a href="/#core-research-questions" style="padding:9px 16px;border:1px solid #c8ae7d;color:#0D3538;text-decoration:none;border-radius:4px;font-weight:600;">查看 20 个核心研究问题</a>
      </div>
    </main>
  </body>
</html>
`;
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  console.log(`Prerendered ${routes.length} routes, rebuilt standalone root index.html, sitemap.xml, and rss.xml.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
