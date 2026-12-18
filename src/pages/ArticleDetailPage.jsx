import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BuyButton } from '../components/BuyButton';
import { CouponCopyButton } from '../components/CouponCopyButton';
import { formatPageTitle } from '../utils/seo';
import { getArticleBySlug, ALL_ARTICLES, getArticleUrl } from '../utils/content';
import services from '../data/services.json';
import navigation from '../data/navigation.json';

function resolveRouteLabel(routePath) {
  for (const g of navigation.groups) {
    const found = g.items.find((i) => i.path === routePath);
    if (found) return found.label;
  }
  const art = ALL_ARTICLES.find((a) => getArticleUrl(a) === routePath);
  if (art) return art.title;
  return routePath;
}

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const shandianshu = services.find((s) => s.id === 'shandianshu');

  if (!article) {
    return (
      <InstituteLayout>
        <SeoHead title={formatPageTitle('未找到研究文章')} path="/articles" />
        <Breadcrumbs items={[{ label: '最新研究文章', to: '/articles' }, { label: '文章未找到' }]} />
        <div className="gai-section">
          <h1>未找到对应的研究文章</h1>
          <Link to="/articles" className="gai-btn gai-btn--petrol">
            返回研究文章列表
          </Link>
        </div>
      </InstituteLayout>
    );
  }

  const isStructured = Boolean(article.directAnswer);
  const tocItems = isStructured
    ? [
        { id: 'art-direct', label: '核心解答' },
        { id: 'art-bg', label: '背景与定义' },
        { id: 'art-analysis', label: '深度分析' },
        ...(article.comparisonTable ? [{ id: 'art-matrix', label: '对比表' }] : []),
        ...(article.steps ? [{ id: 'art-steps', label: '操作步骤' }] : []),
        { id: 'art-cases', label: '适用场景与优缺点' },
        { id: 'art-faq', label: '常见问题 FAQ' },
        { id: 'art-summary', label: '总结与推荐阅读' }
      ]
    : (article.sections || []).map((s, idx) => ({ id: `art-sec-${idx}`, label: s.heading }));

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={formatPageTitle(article.title)}
        description={article.metaDescription || article.summary}
        path={`/articles/${article.slug}`}
        type="article"
      />
      <Breadcrumbs
        items={[
          { label: '最新研究文章', to: '/articles' },
          { label: article.title }
        ]}
      />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="gai-badge gai-badge--petrol">{article.category}</span>
          <span className="gai-badge gai-badge--code">发布 {article.publishedAt}</span>
          <span className="gai-badge">更新 {article.updatedAt || '2026-12-18'}</span>
          <span className="gai-badge">{article.author}</span>
          <span className="gai-badge">约 {article.readingMinutes} 分钟</span>
        </div>
        <h1>{article.title}</h1>
        <p className="gai-page-lead">{article.summary}</p>
      </header>

      {isStructured ? (
        <article className="gai-article-body">
          <section id="art-direct" className="gai-section">
            <h2>核心解答</h2>
            <p>{article.directAnswer}</p>
          </section>

          <section id="art-bg" className="gai-section">
            <h2>背景与基本定义</h2>
            {(article.background || []).map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </section>

          <section id="art-analysis" className="gai-section">
            <h2>深度技术与市场分析</h2>
            {(article.analysis || []).map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </section>

          {article.comparisonTable && (
            <section id="art-matrix" className="gai-section">
              <h2>结构化对比表</h2>
              <div className="gai-table-wrap">
                <table className="gai-table">
                  <thead>
                    <tr>
                      {article.comparisonTable.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.comparisonTable.rows.map((row) => (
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

          {article.steps && (
            <section id="art-steps" className="gai-section">
              <h2>实际操作步骤</h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                {article.steps.map((s) => (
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

          {shandianshu && article.shandianshuContext && (
            <section className="gai-section">
              <div
                style={{
                  border: '1px solid var(--color-champagne)',
                  borderLeft: '4px solid var(--color-amber)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '14px',
                  background: 'var(--color-champagne-tint)'
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <strong style={{ color: 'var(--color-petrol)' }}>
                    关联建档品牌参考：闪电鼠（{shandianshu.dossierCode}）
                  </strong>
                  <span className="gai-badge gai-badge--partner">商业合作披露 · {shandianshu.startingPrice}元/{shandianshu.billingUnit}起</span>
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--color-ink)', marginBottom: '10px' }}>
                  {article.shandianshuContext}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <CouponCopyButton code={shandianshu.couponCode} compact />
                  <div className="gai-btn-row">
                    <Link to={shandianshu.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
                      了解套餐详情
                    </Link>
                    <BuyButton officialUrl={shandianshu.officialUrl} brandName={shandianshu.name} label="查看品牌套餐" />
                  </div>
                </div>
              </div>
            </section>
          )}

          <section id="art-cases" className="gai-section">
            <h2>适用场景、优缺点与注意事项</h2>
            {article.useCases && (
              <div className="gai-tag-cloud" style={{ marginBottom: '12px' }}>
                {article.useCases.map((u) => (
                  <span key={u} className="gai-badge gai-badge--petrol">{u}</span>
                ))}
              </div>
            )}
            <div className="gai-pros-cons" style={{ marginBottom: '12px' }}>
              <div>
                <strong style={{ color: 'var(--color-ok)' }}>优势亮点</strong>
                <ul>
                  {(article.pros || []).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--color-warn)' }}>局限性</strong>
                <ul>
                  {(article.cons || []).map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
            {article.cautions && (
              <>
                <h3 style={{ fontSize: '15.5px', marginBottom: '6px' }}>操作与购买注意事项</h3>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px' }}>
                  {article.cautions.map((c) => (
                    <li key={c} style={{ marginBottom: '4px' }}>{c}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {article.faqs && article.faqs.length > 0 && (
            <section id="art-faq" className="gai-section">
              <h2>常见问题 FAQ</h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                {article.faqs.map((faq) => (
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
          )}

          <section id="art-summary" className="gai-section">
            <h2>总结与相关内容推荐</h2>
            <p>{article.conclusion}</p>
            {article.sources && article.sources.length > 0 && (
              <p style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: '12px' }}>
                <strong>参考信息来源：</strong>{article.sources.join('；')}
              </p>
            )}
            {article.relatedRoutes && article.relatedRoutes.length > 0 && (
              <div className="gai-btn-row">
                {article.relatedRoutes.map((route) => (
                  <Link key={route} to={route} className="gai-btn gai-btn--outline gai-btn--sm">
                    {resolveRouteLabel(route)} →
                  </Link>
                ))}
              </div>
            )}
          </section>
        </article>
      ) : (
        <article className="gai-section gai-article-body">
          {(article.sections || []).map((sec, idx) => (
            <section key={sec.heading} id={`art-sec-${idx}`} style={{ marginBottom: '18px' }}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}

          {article.relatedRoutes && article.relatedRoutes.length > 0 && (
            <div style={{ paddingTop: '14px', borderTop: '1px solid var(--color-glacier-border)' }}>
              <strong style={{ display: 'block', marginBottom: '8px', fontSize: '13.5px' }}>关联站内专题与档案：</strong>
              <div className="gai-btn-row">
                {article.relatedRoutes.map((route) => (
                  <Link key={route} to={route} className="gai-btn gai-btn--outline gai-btn--sm">
                    {route} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      )}
    </InstituteLayout>
  );
}
