import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceCard } from '../components/ServiceCard';
import { BuyButton } from '../components/BuyButton';
import { CouponCopyButton } from '../components/CouponCopyButton';
import { DisclosureBanner } from '../components/DisclosureBanner';
import {
  getResearchArticleBySlug,
  RESEARCH_20_ARTICLES,
  ALL_ARTICLES,
  getArticleUrl
} from '../utils/content';
import services from '../data/services.json';
import navigation from '../data/navigation.json';

function findRouteLabel(path) {
  for (const g of navigation.groups) {
    const found = g.items.find((i) => i.path === path);
    if (found) return found.label;
  }
  const art = ALL_ARTICLES.find((a) => getArticleUrl(a) === path);
  if (art) return art.title;
  return path;
}

export function ResearchArticlePage() {
  const { slug } = useParams();
  const article = getResearchArticleBySlug(slug);

  if (!article) {
    return (
      <InstituteLayout>
        <SeoHead title="未找到研究问题文章 - 全球机场研究所" path="/" />
        <Breadcrumbs items={[{ label: '20个核心研究问题', to: '/#core-research-questions' }, { label: '未找到' }]} />
        <div className="gai-section">
          <h1>未找到对应的研究问题文章</h1>
          <Link to="/" className="gai-btn gai-btn--petrol">
            返回研究所首页
          </Link>
        </div>
      </InstituteLayout>
    );
  }

  const currentIdx = RESEARCH_20_ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? RESEARCH_20_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < RESEARCH_20_ARTICLES.length - 1
      ? RESEARCH_20_ARTICLES[currentIdx + 1]
      : null;

  const shandianshu = services.find((s) => s.id === 'shandianshu');
  const relatedBrands = (article.relatedBrandIds || [])
    .filter((id) => id !== 'shandianshu')
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);

  const relatedArticles = (article.relatedArticleSlugs || [])
    .map((s) => ALL_ARTICLES.find((a) => a.slug === s))
    .filter(Boolean);

  const tocItems = [
    { id: 'sec-direct', label: '1. 直接回答' },
    { id: 'sec-bg', label: '2. 背景知识' },
    { id: 'sec-mech', label: '3. 技术原理与机制' },
    { id: 'sec-scene', label: '4. 实际应用场景' },
    { id: 'sec-compare', label: '5. 详细分析与比较' },
    { id: 'sec-guide', label: '6. 操作与选择建议' },
    { id: 'sec-mistakes', label: '7. 常见误区与风险' },
    { id: 'sec-conclusion', label: '8. 总结' },
    { id: 'sec-faq', label: '9. 常见问题 FAQ' }
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={article.seoTitle || article.title}
        description={article.metaDescription}
        path={article.url}
        type="article"
      />

      <Breadcrumbs
        items={[
          { label: '核心研究问题', to: '/#core-research-questions' },
          { label: `${article.questionCode} · ${article.question}` }
        ]}
      />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="gai-badge gai-badge--code">{article.questionCode}</span>
          <span className="gai-badge gai-badge--petrol">{article.category}</span>
          <span className="gai-badge">发布 {article.publishedAt}</span>
          <span className="gai-badge">更新 {article.updatedAt || '2026-12-18'}</span>
          <span className="gai-badge">约 {article.readingMinutes} 分钟 · {article.author}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="gai-page-lead">
          <strong>核心研究问题：</strong>{article.question}
        </p>
      </header>

      <figure className="gai-article-figure">
        <img
          src="/images/brand-key-visual.svg"
          alt={`${article.questionCode}：${article.title} — 全球机场研究所实证研究图解`}
          width="640"
          height="140"
          loading="lazy"
        />
        <figcaption>
          {article.questionCode} 档案图解 · 归属专题：{article.category}（{article.publishedAt}）
        </figcaption>
      </figure>

      <article className="gai-article-body">
        <section id="sec-direct" className="gai-section">
          <h2>一、问题直接回答</h2>
          <p>{article.directAnswer}</p>
        </section>

        <section id="sec-bg" className="gai-section">
          <h2>二、相关背景知识</h2>
          {(article.background || []).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </section>

        <section id="sec-mech" className="gai-section">
          <h2>三、技术原理与服务机制</h2>
          {(article.mechanism || []).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </section>

        <section id="sec-scene" className="gai-section">
          <h2>四、实际应用场景</h2>
          {(article.scenarios || []).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </section>

        <section id="sec-compare" className="gai-section">
          <h2>五、详细分析与比较</h2>
          {(article.analysisComparison || []).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {article.comparisonTable && (
            <div className="gai-table-wrap" style={{ marginTop: '12px' }}>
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
          )}
        </section>

        <section id="sec-guide" className="gai-section">
          <h2>六、具体操作方法与选择建议</h2>
          {(article.actionableGuide || []).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}

          {shandianshu && article.shandianshuContext && (
            <div
              style={{
                marginTop: '14px',
                border: '1px solid var(--color-champagne)',
                borderLeft: '4px solid var(--color-amber)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px',
                background: 'var(--color-champagne-tint)'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <strong style={{ color: 'var(--color-petrol)' }}>
                  关联建档样本对照：闪电鼠（{shandianshu.dossierCode}）
                </strong>
                <span className="gai-badge gai-badge--partner">商业合作建档 · {shandianshu.startingPrice}元/{shandianshu.billingUnit}起</span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--color-ink)', marginBottom: '10px' }}>
                {article.shandianshuContext}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
                <CouponCopyButton code={shandianshu.couponCode} compact />
                <div className="gai-btn-row">
                  <Link to={shandianshu.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
                    了解闪电鼠档案
                  </Link>
                  <BuyButton officialUrl={shandianshu.officialUrl} brandName={shandianshu.name} label="官方购买" />
                </div>
              </div>
            </div>
          )}
        </section>

        <section id="sec-mistakes" className="gai-section">
          <h2>七、常见误区与风险注意事项</h2>
          <h3 style={{ fontSize: '15.5px', color: 'var(--color-warn)', marginBottom: '8px' }}>常见认知与操作误区</h3>
          <ul style={{ margin: '0 0 14px', paddingLeft: '18px', fontSize: '14px', display: 'grid', gap: '6px' }}>
            {(article.commonMistakes || []).map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h3 style={{ fontSize: '15.5px', color: 'var(--color-petrol)', marginBottom: '8px' }}>风险提示与核实边界</h3>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px', display: 'grid', gap: '6px' }}>
            {(article.risksAndCautions || []).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <section id="sec-conclusion" className="gai-section">
          <h2>八、研究总结</h2>
          <p style={{ marginBottom: article.sources?.length ? '10px' : 0 }}>{article.conclusion}</p>
          {article.sources && article.sources.length > 0 && (
            <p style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: 0 }}>
              <strong>参考信息来源：</strong>{article.sources.join('；')}
            </p>
          )}
        </section>

        <section id="sec-faq" className="gai-section">
          <div className="gai-section-head">
            <h2>九、常见问题独立 FAQ（{(article.faqs || []).length} 项）</h2>
          </div>
          <div style={{ display: 'grid', gap: '10px' }}>
            {(article.faqs || []).map((faq) => (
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
      </article>

      {relatedBrands.length > 0 && (
        <section id="q-brands" className="gai-section">
          <div className="gai-section-head">
            <h2>同类建档品牌延伸参考</h2>
            <Link to="/brands" className="gai-btn gai-btn--outline gai-btn--sm">
              查看全部 23 家 →
            </Link>
          </div>
          <DisclosureBanner compact />
          <div className="gai-cards-grid">
            {relatedBrands.map((brand) => (
              <ServiceCard key={brand.id} service={brand} ctaLabel="查看套餐" buyLabel="官方购买" />
            ))}
          </div>
        </section>
      )}

      <section className="gai-section">
        <div className="gai-section-head">
          <h2>相关技术文章与专题延伸阅读</h2>
        </div>
        {relatedArticles.length > 0 && (
          <div className="gai-cards-grid" style={{ marginBottom: '14px' }}>
            {relatedArticles.map((art) => (
              <div
                key={art.slug}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px',
                  background: 'var(--color-glacier-tint)'
                }}
              >
                <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)', marginBottom: '4px' }}>
                  {art.category}
                </div>
                <Link to={getArticleUrl(art)} style={{ fontWeight: 700, fontSize: '14.5px' }}>
                  {art.title}
                </Link>
              </div>
            ))}
          </div>
        )}
        {article.relatedRoutes && article.relatedRoutes.length > 0 && (
          <div className="gai-btn-row" style={{ marginBottom: '14px' }}>
            {article.relatedRoutes.map((route) => (
              <Link key={route} to={route} className="gai-btn gai-btn--outline gai-btn--sm">
                {findRouteLabel(route)} →
              </Link>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', paddingTop: '10px', borderTop: '1px solid var(--color-glacier-border)' }}>
          {prevArticle ? (
            <Link to={prevArticle.url} className="gai-btn gai-btn--outline gai-btn--sm">
              ← {prevArticle.questionCode}：{prevArticle.question}
            </Link>
          ) : (
            <span />
          )}
          {nextArticle ? (
            <Link to={nextArticle.url} className="gai-btn gai-btn--petrol gai-btn--sm">
              {nextArticle.questionCode}：{nextArticle.question} →
            </Link>
          ) : null}
        </div>
      </section>
    </InstituteLayout>
  );
}
