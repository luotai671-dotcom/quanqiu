# Google Search Console & Bing Webmaster Tools 验证配置与 20 篇研究文章长期维护指南

本项目已完成全站静态 HTML 预渲染（SSG），具备完整的 SEO 元信息、`Organization` / `Article` / `BreadcrumbList` / `FAQPage` 结构化数据、`sitemap.xml`、`rss.xml`、`robots.txt` 与站长验证自动化接口。

## 一、站长验证预留字段（`src/data/site.json`）

```json
"searchVerification": {
  "googleSiteVerification": "",
  "googleHtmlVerificationFile": "",
  "bingSiteVerification": "",
  "bingIndexNowKey": ""
}
```

亦可通过环境变量 `GOOGLE_SITE_VERIFICATION`、`GOOGLE_HTML_VERIFICATION_FILE`、`BING_SITE_VERIFICATION` 在构建期（`npm run build`）动态注入。

## 二、Google Search Console 验证与抓取配置

1. 登录 Google Search Console，选择「网址前缀」添加 `https://quanqiujichang.mom`。
2. 支持两种验证方式：
   - **HTML Meta 标记**：运行 `npm run setup:webmaster -- --google-meta <您的验证令牌>`，随后运行 `npm run build`，`scripts/prerender.mjs` 会自动在全站 `<head>` 中注入 `<meta name="google-site-verification" content="..." />`。
   - **HTML 验证文件**：运行 `npm run setup:webmaster -- --google-html google<您的文件ID>.html`，随后运行 `npm run build`，自动输出 `dist/google<您的文件ID>.html`。
3. 验证通过后，在 Sitemaps 面板提交：`https://quanqiujichang.mom/sitemap.xml`。
4. 通过 `npm run audit:seo` 可本地验证全部 20 篇核心研究文章返回 `HTTP 200`、无 `noindex`、Canonical 与 Open Graph 唯一完整。

## 三、Bing Webmaster Tools 验证与抓取配置

1. 登录 Bing Webmaster Tools 添加站点 `https://quanqiujichang.mom`。
2. 支持 Meta Tag 与 XML 文件双重验证：
   - 运行 `npm run setup:webmaster -- --bing-meta <您的Bing验证令牌>`，自动同步更新 `src/data/site.json` 与 `public/BingSiteAuth.xml`（构建后输出 `dist/BingSiteAuth.xml` 并在全站注入 `<meta name="msvalidate.01" content="..." />`）。
   - 如使用 IndexNow 推送：`npm run setup:webmaster -- --indexnow <您的IndexNow密钥>` 会自动生成 `public/<key>.txt`。
3. 提交站点地图 `https://quanqiujichang.mom/sitemap.xml` 与 RSS 订阅 `https://quanqiujichang.mom/rss.xml`。

## 四、20 篇核心研究文章长期维护与去重规则

新增或修订文章前必须先核对 `src/data/research-questions.json` 与 `src/data/articles.json` 中既有的 `Q-01` 至 `Q-20` 20 篇文章：
1. **避免同质化**：若新选题与既有 `Q-01`..`Q-20` 搜索意图重合，优先原地更新对应既有文章正文、对比表与 FAQ，而非新建重复页争抢排名。
2. **区分搜索意图**：若确实需要扩展独立文章，必须在标题、研究角度、场景案例与 FAQ 上建立明确差异化。
3. **自动校验保障**：每次构建后运行 `npm run verify && npm run audit:seo`，确认无重复 `<title>`、无重复 `Meta Description`、无跨篇重复段落、且全部 URL 可直接访问。
