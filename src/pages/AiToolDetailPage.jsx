import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import { getAiToolGuideBySlug, AI_TOOL_GUIDES, ALL_ARTICLES, getArticleUrl } from '../utils/content';
import navigation from '../data/navigation.json';

function resolveAiRouteLabel(routePath) {
  for (const g of navigation.groups) {
    const found = g.items.find((i) => i.path === routePath);
    if (found) return found.label;
  }
  const art = ALL_ARTICLES.find((a) => getArticleUrl(a) === routePath);
  if (art) return art.title;
  return routePath;
}

export function AiToolDetailPage() {
  const { slug } = useParams();
  const guide = getAiToolGuideBySlug(slug);

  if (!guide) {
    return (
      <InstituteLayout>
        <SeoHead title={formatPageTitle('未找到 AI 工具指南')} path="/tools/ai-directory" />
        <Breadcrumbs items={[{ label: 'AI工具大全', to: '/tools/ai-directory' }, { label: '未找到' }]} />
        <div className="gai-section">
          <h1>未找到对应的 AI 工具专题指南</h1>
          <Link to="/tools/ai-directory" className="gai-btn gai-btn--petrol">
            返回 AI 工具大全
          </Link>
        </div>
      </InstituteLayout>
    );
  }

  const peers = AI_TOOL_GUIDES.filter((t) => t.slug !== guide.slug).slice(0, 6);
  const rawToc = [
    { id: 'ai-direct', label: '核心解答' },
    { id: 'ai-bg', label: '背景与定位' },
    { id: 'ai-analysis', label: '功能与平台网络分析' },
    ...(guide.comparisonTable ? [{ id: 'ai-matrix', label: '适配对比表' }] : []),
    ...(guide.steps ? [{ id: 'ai-steps', label: '实操配置步骤' }] : []),
    { id: 'ai-cases', label: '适用场景与优缺点' },
    { id: 'ai-faq', label: '常见问题 FAQ' },
    { id: 'ai-summary', label: '总结' }
  ];
  const tocItems = rawToc.map((item, idx) => ({
    id: item.id,
    label: `${idx + 1}. ${item.label}`
  }));

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={formatPageTitle(guide.title)}
        description={guide.metaDescription}
        path={`/tools/ai/${guide.slug}`}
        type="article"
      />
      <Breadcrumbs
        items={[
          { label: '客户端与数字工具' },
          { label: 'AI工具大全', to: '/tools/ai-directory' },
          { label: guide.name }
        ]}
      />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="gai-badge gai-badge--petrol">{guide.category}</span>
          <span className="gai-badge gai-badge--code">发布 {guide.publishedAt}</span>
          <span className="gai-badge">更新 {guide.updatedAt || '2026-12-18'}</span>
          <span className="gai-badge">{guide.author || '全球机场研究所 AI 网络组'}</span>
          <span className="gai-badge">约 {guide.readingMinutes} 分钟</span>
        </div>
        <h1>{guide.title}</h1>
        <p className="gai-page-lead">{guide.metaDescription}</p>
        <div className="gai-btn-row" style={{ marginTop: '12px' }}>
          <a
            href={guide.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="gai-btn gai-btn--amber gai-btn--sm"
          >
            访问 {guide.name} 官网 ↗
          </a>
          <Link to="/tools/ai-directory" className="gai-btn gai-btn--outline gai-btn--sm">
            返回 AI 工具大全
          </Link>
        </div>
      </header>

      <article className="gai-article-body">
        <section id="ai-direct" className="gai-section">
          <h2>核心解答与使用定位</h2>
          <p>{guide.directAnswer}</p>
        </section>

        <section id="ai-bg" className="gai-section">
          <h2>背景与基本定义</h2>
          {guide.background.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </section>

        <section id="ai-analysis" className="gai-section">
          <h2>功能特征、平台要求与网络限制分析</h2>
          {guide.analysis.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </section>

        {guide.comparisonTable && (
          <section id="ai-matrix" className="gai-section">
            <h2>适配规范对比表</h2>
            <div className="gai-table-wrap">
              <table className="gai-table">
                <thead>
                  <tr>
                    {guide.comparisonTable.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.comparisonTable.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i}>{i === 0 ? <strong>{cell}</strong> : cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {guide.steps && (
          <section id="ai-steps" className="gai-section">
            <h2>标准化接入与使用步骤</h2>
            <div style={{ display: 'grid', gap: '10px' }}>
              {guide.steps.map((s) => (
                <div
                  key={s.step}
                  style={{
                    border: '1px solid var(--color-glacier-border)',
                    borderLeft: '3px solid var(--color-amber)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px 14px',
                    background: 'var(--color-glacier-tint)'
                  }}
                >
                  <h3 style={{ fontSize: '15.5px', marginBottom: '4px', color: 'var(--color-petrol)' }}>
                    {s.step}
                  </h3>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="ai-cases" className="gai-section">
          <h2>适用场景、优势限制与注意事项</h2>
          <div className="gai-tag-cloud" style={{ marginBottom: '12px' }}>
            {guide.useCases.map((u) => (
              <span key={u} className="gai-badge gai-badge--petrol">{u}</span>
            ))}
          </div>
          <div className="gai-pros-cons" style={{ marginBottom: '12px' }}>
            <div>
              <strong style={{ color: 'var(--color-ok)' }}>核心优势</strong>
              <ul>
                {guide.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong style={{ color: 'var(--color-warn)' }}>使用限制</strong>
              <ul>
                {guide.cons.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px' }}>
            {guide.cautions.map((c) => (
              <li key={c} style={{ marginBottom: '4px' }}>{c}</li>
            ))}
          </ul>
        </section>

        <section id="ai-faq" className="gai-section">
          <h2>常见问题 FAQ</h2>
          <div style={{ display: 'grid', gap: '10px' }}>
            {guide.faqs.map((faq) => (
              <div
                key={faq.q}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                  background: 'var(--color-glacier-tint)'
                }}
              >
                <h3 style={{ fontSize: '14.5px', margin: '0 0 4px', color: 'var(--color-petrol)' }}>
                  Q：{faq.q}
                </h3>
                <span style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)' }}>
                  A：{faq.a}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="ai-summary" className="gai-section">
          <h2>总结与关联指南</h2>
          <p>{guide.conclusion}</p>
          {guide.sources && guide.sources.length > 0 && (
            <p style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: '12px' }}>
              <strong>参考信息来源：</strong>{guide.sources.join('；')}
            </p>
          )}
          <div className="gai-btn-row" style={{ marginBottom: '12px' }}>
            {guide.relatedRoutes.map((route) => (
              <Link key={route} to={route} className="gai-btn gai-btn--outline gai-btn--sm">
                {resolveAiRouteLabel(route)} →
              </Link>
            ))}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: '6px' }}>
            更多 AI 工具专题：
          </div>
          <div className="gai-btn-row">
            {peers.map((p) => (
              <Link key={p.slug} to={`/tools/ai/${p.slug}`} className="gai-tag">
                {p.name}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </InstituteLayout>
  );
}
