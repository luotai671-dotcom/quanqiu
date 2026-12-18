import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import docs from '../data/docs.json';

export function DocPage({ docKey }) {
  const doc = docs[docKey] || docs.about;
  const tocItems = [
    ...(doc.tags ? [{ id: 'doc-tags', label: '高频检索索引入口' }] : []),
    ...(doc.qaList ? [{ id: 'doc-faq', label: '常见问题详解' }] : []),
    ...(doc.sections || []).map((sec, i) => ({ id: `doc-sec-${i}`, label: sec.heading }))
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead title={formatPageTitle(doc.title)} description={doc.description} path={doc.path} />
      <Breadcrumbs items={[{ label: '研究资料' }, { label: doc.title.split('｜')[0] }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">{doc.eyebrow}</span>
        <h1>{doc.title}</h1>
        <p className="gai-page-lead">{doc.lead}</p>
      </header>

      {doc.tags && (
        <section id="doc-tags" className="gai-section">
          <div className="gai-section-head">
            <h2>高频检索索引入口</h2>
          </div>
          <div className="gai-cards-grid">
            {doc.tags.map((tag) => (
              <Link
                key={tag.to}
                to={tag.to}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                  background: 'var(--color-glacier-tint)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <strong style={{ color: 'var(--color-graphite)' }}>{tag.term}</strong>
                <span className="gai-badge gai-badge--petrol">{tag.category}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {doc.qaList && (
        <section id="doc-faq" className="gai-section">
          <div className="gai-section-head">
            <h2>常见问题详解</h2>
          </div>
          <div style={{ display: 'grid', gap: '12px' }}>
            {doc.qaList.map((item) => (
              <article
                key={item.q}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '14px',
                  background: 'var(--color-glacier-tint)'
                }}
              >
                <h3 style={{ fontSize: '15px', color: 'var(--color-petrol)', margin: '0 0 6px' }}>
                  Q：{item.q}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                  A：{item.a}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {doc.sections &&
        doc.sections.map((sec, idx) => (
          <section key={sec.heading} id={`doc-sec-${idx}`} className="gai-section gai-article-body">
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </section>
        ))}

      <section className="gai-section">
        <div className="gai-btn-row">
          <Link to="/brands" className="gai-btn gai-btn--petrol gai-btn--sm">
            浏览 23 家品牌档案
          </Link>
          <Link to="/#core-research-questions" className="gai-btn gai-btn--outline gai-btn--sm">
            20 个核心研究问题 →
          </Link>
          {(docKey === 'about' || docKey === 'standards' || docKey === 'disclosure') && (
            <Link
              to="/articles/gai-evaluation-methodology-and-transparency"
              className="gai-btn gai-btn--amber gai-btn--sm"
            >
              阅读评测方法论白皮书 →
            </Link>
          )}
          <Link to="/standards" className="gai-btn gai-btn--outline gai-btn--sm">
            查看评测标准
          </Link>
          <Link to="/disclosure" className="gai-btn gai-btn--outline gai-btn--sm">
            商业合作声明
          </Link>
        </div>
      </section>
    </InstituteLayout>
  );
}
