import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import { AI_TOOL_GUIDES, NETWORK_TOOL_GUIDES, ALL_ARTICLES, getArticleUrl } from '../utils/content';
import toolsData from '../data/tools.json';
import navigation from '../data/navigation.json';

const TOOL_SLUG_MAP = {
  'ChatGPT (OpenAI)': 'chatgpt',
  'Claude (Anthropic)': 'claude',
  'Google Gemini': 'gemini',
  'Perplexity AI': 'perplexity',
  Cursor: 'cursor',
  'GitHub Copilot': 'github-copilot',
  Midjourney: 'midjourney',
  Runway: 'runway',
  ElevenLabs: 'elevenlabs',
  'n8n / Zapier': 'ai-automation-tools'
};

function resolveNetworkSlug(tool) {
  if (tool.slug) return tool.slug;
  const match = NETWORK_TOOL_GUIDES.find((g) => g.officialUrl === tool.url || g.name === tool.name);
  return match ? match.slug : null;
}

function resolveDirectoryRouteLabel(routePath) {
  const net = NETWORK_TOOL_GUIDES.find((t) => `/tools/network/${t.slug}` === routePath);
  if (net) return `${net.name}：${net.title.split('：')[1] || net.primaryKeyword}`;
  const art = ALL_ARTICLES.find((a) => getArticleUrl(a) === routePath);
  if (art) return art.title;
  for (const g of navigation.groups) {
    const found = g.items.find((i) => i.path === routePath);
    if (found) return found.label;
  }
  return routePath;
}

export function ToolsDirectoryPage({ mode = 'ai' }) {
  const isAi = mode === 'ai';
  const data = isAi ? toolsData.aiDirectory : toolsData.networkUtilities;
  const path = isAi ? '/tools/ai-directory' : '/tools/network-utilities';

  const articleDirectory = !isAi && Array.isArray(data.articleDirectory) ? data.articleDirectory : [];

  const tocItems = [
    ...(isAi
      ? [{ id: 'ai-guides-grid', label: '16 篇 AI 工具独立深度指南' }]
      : [{ id: 'network-article-directory', label: '站内文章目录（五大分类）' }]),
    ...data.categories.map((c) => ({ id: c.id, label: c.name }))
  ];

  const railModules = isAi
    ? []
    : [
        {
          title: '五大文章分类索引',
          badge: '5-DIR',
          items: articleDirectory.map((dir) => ({
            label: dir.title,
            to: `#${dir.id}`
          }))
        },
        {
          title: '核心实验室与技术专题',
          badge: 'LABS',
          items: [
            { label: 'DNS 与分流技术实验室', to: '/lab/dns-routing' },
            { label: 'IEPL 专线技术研究', to: '/lab/iepl' },
            { label: 'IPLC 专线技术研究', to: '/lab/iplc' },
            { label: 'VLESS 与 Reality 协议栈', to: '/lab/vless-reality' },
            { label: '网络故障排查专题', to: '/lab/troubleshooting' }
          ]
        }
      ];

  return (
    <InstituteLayout tocItems={tocItems} railModules={railModules}>
      <SeoHead title={formatPageTitle(data.title)} description={data.description} path={path} />
      <Breadcrumbs items={[{ label: '客户端与数字工具' }, { label: isAi ? 'AI工具大全' : '网络工具大全' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">
          {isAi
            ? 'AI TOOLS DIRECTORY · 16 STANDALONE GUIDES'
            : `NETWORK DIAGNOSTICS SUITE · ${NETWORK_TOOL_GUIDES.length} STANDALONE TUTORIALS`}
        </span>
        <h1>{data.title}</h1>
        <p className="gai-page-lead">{data.intro}</p>
      </header>

      {isAi && (
        <section id="ai-guides-grid" className="gai-section">
          <div className="gai-section-head">
            <h2>16 个主要 AI 工具与类别独立指南（含平台要求、限制与 FAQ）</h2>
          </div>
          <div className="gai-cards-grid">
            {AI_TOOL_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderLeft: '3px solid var(--color-petrol)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '13px',
                  background: 'var(--color-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <h3 style={{ fontSize: '15.5px', margin: 0 }}>
                    <Link to={`/tools/ai/${guide.slug}`}>{guide.name}</Link>
                  </h3>
                  <span className="gai-badge gai-badge--petrol">{guide.category}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                  {guide.metaDescription}
                </p>
                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '6px' }}>
                  <Link to={`/tools/ai/${guide.slug}`} className="gai-btn gai-btn--petrol gai-btn--sm">
                    阅读独立使用指南 →
                  </Link>
                  <a
                    href={guide.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="gai-btn gai-btn--outline gai-btn--sm"
                  >
                    官网 ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {!isAi && articleDirectory.length > 0 && (
        <section id="network-article-directory" className="gai-section">
          <div className="gai-section-head">
            <h2>站内网络诊断文章目录（五大分类索引）</h2>
            <span className="gai-badge gai-badge--petrol">14 篇独立工具教程 + 技术联动</span>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)', marginBottom: '12px' }}>
            按“出口归属与纯净度 → DNS/WebRTC/IPv6 防泄漏 → 延迟路由测速 → 多点故障定界 → 代理客户端内核规则”五大主题编排站内独立文章，点击分类或文题即可直达真实正文页面。
          </p>
          <div className="gai-btn-row" style={{ marginBottom: '14px' }}>
            {articleDirectory.map((dir) => (
              <a key={dir.id} href={`#${dir.id}`} className="gai-tag">
                {dir.title}
              </a>
            ))}
          </div>
          <div className="gai-cards-grid">
            {articleDirectory.map((dir) => (
              <article
                key={dir.id}
                id={dir.id}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderTop: '3px solid var(--color-petrol)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '14px',
                  background: 'var(--color-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '15.5px', margin: 0, color: 'var(--color-petrol)' }}>
                    {dir.title}
                  </h3>
                  <a href={`#${dir.toolCategoryId}`} className="gai-badge">
                    查看工具对比 ↓
                  </a>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                  {dir.summary}
                </p>
                <ul style={{ margin: '2px 0 0', paddingLeft: '18px', fontSize: '13.5px', display: 'grid', gap: '5px' }}>
                  {dir.routes.map((r) => (
                    <li key={r}>
                      <Link to={r}>{resolveDirectoryRouteLabel(r)}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {data.categories.map((cat) => (
        <section key={cat.id} id={cat.id} className="gai-section">
          <div className="gai-section-head">
            <h2>{cat.name}</h2>
            <span className="gai-badge">{cat.items.length} 项收录</span>
          </div>

          {!isAi && cat.techIntro && (
            <div style={{ marginBottom: '12px' }}>
              <h3 style={{ fontSize: '15px', color: 'var(--color-petrol)', marginBottom: '4px' }}>
                分类技术介绍
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                {cat.techIntro}
              </p>
            </div>
          )}

          {!isAi && Array.isArray(cat.scenarios) && cat.scenarios.length > 0 && (
            <div
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderLeft: '3px solid var(--color-amber)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 14px',
                background: 'var(--color-glacier-tint)',
                marginBottom: '12px'
              }}
            >
              <h3 style={{ fontSize: '14.5px', color: 'var(--color-petrol)', margin: '0 0 6px' }}>
                典型使用场景说明
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px', color: 'var(--color-ink-secondary)', display: 'grid', gap: '4px' }}>
                {cat.scenarios.map((sc) => (
                  <li key={sc}>{sc}</li>
                ))}
              </ul>
            </div>
          )}

          {!isAi && cat.comparisonTable && (
            <div style={{ marginBottom: '14px' }}>
              <h3 style={{ fontSize: '15px', color: 'var(--color-petrol)', marginBottom: '6px' }}>
                分类工具功能对比
              </h3>
              <div className="gai-table-wrap">
                <table className="gai-table">
                  <thead>
                    <tr>
                      {cat.comparisonTable.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cat.comparisonTable.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i}>{i === 0 ? <strong>{cell}</strong> : cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!isAi && (
            <h3 style={{ fontSize: '15px', color: 'var(--color-petrol)', marginBottom: '8px' }}>
              工具卡片与独立教程列表
            </h3>
          )}

          <div className="gai-cards-grid">
            {cat.items.map((tool) => {
              const guideSlug = isAi ? TOOL_SLUG_MAP[tool.name] : null;
              const networkSlug = !isAi ? resolveNetworkSlug(tool) : null;
              const detailRoute = guideSlug
                ? `/tools/ai/${guideSlug}`
                : networkSlug
                  ? `/tools/network/${networkSlug}`
                  : null;
              const networkGuide = networkSlug
                ? NETWORK_TOOL_GUIDES.find((g) => g.slug === networkSlug)
                : null;
              return (
                <article
                  key={tool.name}
                  style={{
                    border: '1px solid var(--color-glacier-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '14px',
                    background: 'var(--color-glacier-tint)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <h4 style={{ fontSize: '15.5px', margin: 0 }}>
                      {detailRoute ? <Link to={detailRoute}>{tool.name}</Link> : tool.name}
                    </h4>
                    {networkGuide && (
                      <span className="gai-badge gai-badge--petrol">{networkGuide.primaryKeyword}</span>
                    )}
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--color-ink)', margin: 0 }}>
                    {tool.summary || tool.usage}
                  </p>
                  {networkGuide && (
                    <p style={{ fontSize: '12.5px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                      <strong>独立教程：</strong>
                      <Link to={detailRoute}>{networkGuide.title}</Link>
                    </p>
                  )}
                  <div style={{ fontSize: '12px', color: 'var(--color-petrol)', fontWeight: 600 }}>
                    {isAi ? `线路适配：${tool.regionNote}` : `观测提示：${tool.note}`}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '4px' }}>
                    {guideSlug && (
                      <Link to={`/tools/ai/${guideSlug}`} className="gai-btn gai-btn--petrol gai-btn--sm">
                        阅读指南
                      </Link>
                    )}
                    {networkSlug && (
                      <Link to={`/tools/network/${networkSlug}`} className="gai-btn gai-btn--petrol gai-btn--sm">
                        查看详细教程
                      </Link>
                    )}
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="gai-btn gai-btn--outline gai-btn--sm"
                    >
                      {isAi ? '官网 ↗' : '官方网站 ↗'}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {!isAi && (cat.relatedTutorials?.length > 0 || cat.faqLinks?.length > 0) && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '12px',
                marginTop: '14px'
              }}
            >
              {cat.relatedTutorials?.length > 0 && (
                <div
                  style={{
                    border: '1px solid var(--color-glacier-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px',
                    background: 'var(--color-surface)'
                  }}
                >
                  <h3 style={{ fontSize: '14px', color: 'var(--color-petrol)', margin: '0 0 8px' }}>
                    相关教程入口
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', display: 'grid', gap: '4px' }}>
                    {cat.relatedTutorials.map((t) => (
                      <li key={t.to}>
                        <Link to={t.to}>{t.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {cat.faqLinks?.length > 0 && (
                <div
                  style={{
                    border: '1px solid var(--color-glacier-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px',
                    background: 'var(--color-surface)'
                  }}
                >
                  <h3 style={{ fontSize: '14px', color: 'var(--color-petrol)', margin: '0 0 8px' }}>
                    常见问题入口
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', display: 'grid', gap: '4px' }}>
                    {cat.faqLinks.map((f) => (
                      <li key={f.to}>
                        <Link to={f.to}>{f.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      ))}

      <section className="gai-section">
        <div className="gai-btn-row">
          <Link to={isAi ? '/tools/network-utilities' : '/tools/ai-directory'} className="gai-btn gai-btn--petrol">
            切换至{isAi ? '网络工具大全' : 'AI工具大全'}
          </Link>
          <Link to="/services/shandianshu/" className="gai-btn gai-btn--outline">
            查看闪电鼠档案
          </Link>
        </div>
      </section>
    </InstituteLayout>
  );
}
