import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceCard } from '../components/ServiceCard';
import { formatPageTitle } from '../utils/seo';
import { getArticlesByTopicHub, getArticleUrl } from '../utils/content';
import topicsData from '../data/topics.json';
import services from '../data/services.json';
import navigation from '../data/navigation.json';

function findNavLabel(path) {
  for (const group of navigation.groups) {
    const found = group.items.find((i) => i.path === path);
    if (found) return { groupTitle: group.title, label: found.label };
  }
  return { groupTitle: '专题研究', label: '专题页面' };
}

export function MarketTopicPage({ topicSlug }) {
  const topic = topicsData.topics.find((t) => t.slug === topicSlug) || topicsData.topics[0];
  const navMeta = findNavLabel(topic.path);
  const relatedServices = (topic.recommendedBrandSlugs || [])
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);
  const hubArticles = getArticlesByTopicHub(topic.path);

  const tocItems = [
    ...(hubArticles.length > 0 ? [{ id: 'hub-articles', label: '本专题深度研究文章' }] : []),
    ...topic.sections.map((s, idx) => ({ id: `sec-${idx}`, label: s.title })),
    ...(topic.faqs && topic.faqs.length > 0 ? [{ id: 'topic-faq', label: '本专题常见问题 FAQ' }] : []),
    ...(relatedServices.length > 0 ? [{ id: 'related-brands', label: '关联观察档案' }] : [])
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead title={formatPageTitle(topic.title)} description={topic.description} path={topic.path} />
      <Breadcrumbs items={[{ label: navMeta.groupTitle }, { label: navMeta.label }]} />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="gai-eyebrow gai-eyebrow--light" style={{ marginBottom: 0 }}>{topic.eyebrow}</span>
          <span className="gai-badge">数据依据：23 家建档参数库与公开技术文档</span>
          <span className="gai-badge">更新于 {topic.updatedAt || '2026-12-18'}</span>
        </div>
        <h1>{topic.title}</h1>
        <p className="gai-page-lead">{topic.intro}</p>
      </header>

      {topic.keyMetrics && topic.keyMetrics.length > 0 && (
        <section className="gai-metrics-grid" aria-label="关键观测数据">
          {topic.keyMetrics.map((m) => (
            <div key={m.label} className="gai-metric-box">
              <div className="gai-metric-label">{m.label}</div>
              <div className="gai-metric-value">{m.value}</div>
              <div className="gai-metric-note">{m.note}</div>
            </div>
          ))}
        </section>
      )}

      {hubArticles.length > 0 && (
        <section id="hub-articles" className="gai-section">
          <div className="gai-section-head">
            <h2>本专题深度研究文章（{hubArticles.length} 篇独立长文）</h2>
            <Link to="/articles" className="gai-btn gai-btn--outline gai-btn--sm">
              全部研究文章 →
            </Link>
          </div>
          <div className="gai-cards-grid">
            {hubArticles.map((art) => (
              <article
                key={art.slug}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderLeft: '3px solid var(--color-amber)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '14px',
                  background: 'var(--color-glacier-tint)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)' }}>
                  {art.publishedAt} · {art.readingMinutes} 分钟阅读 · 含 {(art.faqs || []).length} 个 FAQ
                </div>
                <h3 style={{ fontSize: '16px', margin: 0 }}>
                  <Link to={getArticleUrl(art)}>{art.title}</Link>
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                  {art.summary}
                </p>
                <div style={{ marginTop: 'auto' }}>
                  <Link to={getArticleUrl(art)} className="gai-btn gai-btn--petrol gai-btn--sm">
                    阅读全文 →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {topic.comparisonTable && (
        <section className="gai-section">
          <div className="gai-section-head">
            <h2>架构结构化对比矩阵</h2>
          </div>
          <div className="gai-table-wrap">
            <table className="gai-table">
              <thead>
                <tr>
                  {topic.comparisonTable.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topic.comparisonTable.rows.map((row) => (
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

      {topic.sections.map((section, idx) => (
        <section key={section.title} id={`sec-${idx}`} className="gai-section gai-article-body">
          <h2>{section.title}</h2>
          {Array.isArray(section.paragraphs) ? (
            section.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)
          ) : (
            <p>{section.body}</p>
          )}
        </section>
      ))}

      {topic.faqs && topic.faqs.length > 0 && (
        <section id="topic-faq" className="gai-section">
          <div className="gai-section-head">
            <h2>本专题常见问题 FAQ（{topic.faqs.length} 项）</h2>
          </div>
          <div style={{ display: 'grid', gap: '10px' }}>
            {topic.faqs.map((faq) => (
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
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--color-ink-secondary)' }}>
                  A：{faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {relatedServices.length > 0 && (
        <section id="related-brands" className="gai-section">
          <div className="gai-section-head">
            <h2>本专题关联建档品牌样本</h2>
            <Link to="/brands" className="gai-btn gai-btn--outline gai-btn--sm">
              全部 23 家档案 →
            </Link>
          </div>
          <DisclosureBanner compact />
          <div className="gai-cards-grid">
            {relatedServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}

      {topic.relatedRoutes && topic.relatedRoutes.length > 0 && (
        <section className="gai-section">
          <div className="gai-section-head">
            <h2>延伸阅读与站内关联专题</h2>
          </div>
          <div className="gai-btn-row">
            {topic.relatedRoutes.map((r) => {
              const info = findNavLabel(r);
              return (
                <Link key={r} to={r} className="gai-btn gai-btn--outline gai-btn--sm">
                  {info.label !== '专题页面' ? info.label : r} →
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </InstituteLayout>
  );
}
