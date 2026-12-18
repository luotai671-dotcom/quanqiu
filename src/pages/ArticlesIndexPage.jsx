import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import { ALL_ARTICLES, AI_TOOL_GUIDES, getArticleUrl } from '../utils/content';

export function ArticlesIndexPage() {
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = useMemo(() => {
    const set = new Set(ALL_ARTICLES.map((a) => a.category));
    return ['all', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') return ALL_ARTICLES;
    return ALL_ARTICLES.filter((a) => a.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <InstituteLayout
      tocItems={[
        { id: 'articles-library', label: `研究文章总库（${ALL_ARTICLES.length}篇）` },
        { id: 'ai-guides-index', label: `AI 工具独立指南（${AI_TOOL_GUIDES.length}篇）` }
      ]}
    >
      <SeoHead
        title={formatPageTitle(`最新研究文章｜${ALL_ARTICLES.length}篇核心问题、技术解析与客户端配置长文`)}
        description="全球机场研究所全部原创技术研究文章索引：包含20项核心研究问题、商业专题、IEPL/IPLC专线解析、VLESS/Reality与六大系统配置教程。"
        path="/articles"
      />
      <Breadcrumbs items={[{ label: '研究资料' }, { label: '最新研究文章' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">
          RESEARCH MONOGRAPHS · {ALL_ARTICLES.length} ARTICLES + {AI_TOOL_GUIDES.length} AI GUIDES
        </span>
        <h1>最新研究文章｜核心问题解答、技术解析与系统教程汇编</h1>
        <p className="gai-page-lead">
          汇集本所 20 项核心研究问题、市场专题实证、技术实验室文档与客户端配置教程，所有文章均具备独立 URL 与 FAQ。
        </p>
      </header>

      <section id="articles-library" className="gai-section">
        <div className="gai-section-head">
          <h2>研究文章分类索引（当前显示 {filtered.length} / {ALL_ARTICLES.length} 篇）</h2>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`gai-btn gai-btn--sm ${categoryFilter === cat ? 'gai-btn--petrol' : 'gai-btn--outline'}`}
              >
                {cat === 'all' ? '全部分类' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="gai-cards-grid">
          {filtered.map((article) => (
            <article
              key={article.slug}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px',
                background: 'var(--color-surface)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                {article.questionCode && <span className="gai-badge gai-badge--code">{article.questionCode}</span>}
                <span className="gai-badge gai-badge--petrol">{article.category}</span>
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)' }}>
                  {article.publishedAt} · {article.readingMinutes} min
                </span>
              </div>
              <h3 style={{ fontSize: '16px', margin: 0 }}>
                <Link to={getArticleUrl(article)}>{article.title}</Link>
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                {article.summary}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '6px' }}>
                {(article.tags || []).map((tag) => (
                  <span key={tag} className="gai-badge">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ai-guides-index" className="gai-section">
        <div className="gai-section-head">
          <h2>AI 工具与类别独立指南（{AI_TOOL_GUIDES.length} 篇）</h2>
          <Link to="/tools/ai-directory" className="gai-btn gai-btn--outline gai-btn--sm">
            进入 AI 工具大全目录 →
          </Link>
        </div>
        <div className="gai-btn-row">
          {AI_TOOL_GUIDES.map((tool) => (
            <Link key={tool.slug} to={`/tools/ai/${tool.slug}`} className="gai-btn gai-btn--outline gai-btn--sm">
              {tool.name}
            </Link>
          ))}
        </div>
      </section>
    </InstituteLayout>
  );
}
