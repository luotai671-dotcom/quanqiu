# 博客永久规范五：无感服务端 HTTP 302 直达跳转与 12 项验收标准

每次新建博客、更新博客、修改页脚、修改 Logo、修改品牌详情页或购买按钮时，必须执行 `npm run verify` 与 `npm run audit:302` 完成以下 12 项跳转验收。

## 一、核心技术准则

1. 全部品牌站内购买入口统一采用真实服务端或 Edge Function HTTP 302 跳转（`/go/<id>`）。
2. 用户点击「官方购买」「查看套餐」「访问品牌官网」后直接返回 302 响应，严禁出现 `alert()`、`confirm()`、`window.confirm()`、自定义跳转确认弹窗、JS 跳转中间页或 `<meta http-equiv="refresh">` 静态模拟。
3. 原始 AFF 目标地址、域名与邀请码参数仅允许存放在服务端配置（如 `server/aff-redirects.json`、部署平台边缘重定向配置、服务端函数），严禁泄露至 `src/`、`public/`、`dist/`、RSS 或 Sitemap。
4. 响应头必须配置：`Cache-Control: no-store, no-cache, must-revalidate, max-age=0`、`Pragma: no-cache`、`Expires: 0`、`Referrer-Policy: no-referrer`、`X-Robots-Tag: noindex, nofollow`。
5. 本地预览验收必须在支持 HTTP 服务端中间件的环境下执行（如 `npm run preview` / `npm run audit:302`），不得仅以 `file://` 离线打开页面替代服务端 302 测试。

## 二、12 项必检验收清单

1. 点击闪电鼠购买按钮是否直接跳转
2. 点击其他 22 家品牌购买按钮是否直接跳转
3. 是否出现浏览器确认提示
4. 是否出现 alert 或 confirm
5. 是否出现中间跳转页面
6. 本地预览 HTTP 服务是否正常
7. 正式部署 HTTP 302 是否正常
8. 邀请码是否完整保留
9. 是否存在 AFF 原始链接泄露
10. 是否存在 404 或错误跳转
11. 手机端和桌面端是否都能正常使用
12. 是否存在重复跳转或循环跳转
