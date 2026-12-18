import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import {
  getNetworkToolGuideBySlug,
  NETWORK_TOOL_GUIDES,
  ALL_ARTICLES,
  getArticleUrl
} from '../utils/content';
import navigation from '../data/navigation.json';

function resolveNetworkRouteLabel(routePath) {
  for (const g of navigation.groups) {
    const found = g.items.find((i) => i.path === routePath);
    if (found) return found.label;
  }
  const net = NETWORK_TOOL_GUIDES.find((t) => `/tools/network/${t.slug}` === routePath);
  if (net) return `${net.name} 使用教程`;
  const art = ALL_ARTICLES.find((a) => getArticleUrl(a) === routePath);
  if (art) return art.title;
  return routePath;
}

export function NetworkToolDetailPage() {
  const { slug } = useParams();
  const guide = getNetworkToolGuideBySlug(slug);

  if (!guide) {
    return (
      <InstituteLayout>
        <SeoHead title={formatPageTitle('未找到网络诊断工具教程')} path="/tools/network-utilities" />
        <Breadcrumbs
          items={[
            { label: '客户端与数字工具' },
            { label: '网络工具大全', to: '/tools/network-utilities' },
            { label: '未找到' }
          ]}
        />
        <div className="gai-section">
          <h1>未找到对应的网络工具教程页面</h1>
          <Link to="/tools/network-utilities" className="gai-btn gai-btn--petrol">
            返回网络工具大全
          </Link>
        </div>
      </InstituteLayout>
    );
  }

  const sameCatPeers = NETWORK_TOOL_GUIDES.filter(
    (t) => t.slug !== guide.slug && t.categoryId === guide.categoryId
  );
  const otherCatPeers = NETWORK_TOOL_GUIDES.filter(
    (t) => t.slug !== guide.slug && t.categoryId !== guide.categoryId
  ).slice(0, Math.max(0, 8 - sameCatPeers.length));
  const peers = [...sameCatPeers, ...otherCatPeers];

  const categoryBackUrl = guide.categoryAnchor || `/tools/network-utilities#${guide.categoryId}`;

  const tocItems = [
    { id: 'nt-sec1', label: `1. ${guide.section1.heading}` },
    { id: 'nt-sec2', label: `2. ${guide.section2.heading}` },
    { id: 'nt-sec3', label: `3. ${guide.section3.heading}` },
    { id: 'nt-faq', label: '4. 常见问题解答（FAQ）' },
    { id: 'nt-related', label: '5. 相关文章与所属分类' }
  ];

  const railModules = [
    {
      title: '关联工具',
      badge: 'TOOLS',
      items: [
        ...sameCatPeers.map((p) => ({
          label: `${p.name}（同类）`,
          to: `/tools/network/${p.slug}`
        })),
        {
          label: `返回：${guide.category}`,
          to: categoryBackUrl
        }
      ]
    },
    {
      title: '相关技术教程',
      badge: 'GUIDES',
      items: (guide.relatedRoutes || []).slice(0, 6).map((route) => ({
        label: resolveNetworkRouteLabel(route),
        to: route
      }))
    }
  ];

  return (
    <InstituteLayout tocItems={tocItems} railModules={railModules}>
      <SeoHead
        title={formatPageTitle(guide.title)}
        description={guide.metaDescription}
        path={`/tools/network/${guide.slug}`}
        type="article"
      />
      <Breadcrumbs
        items={[
          { label: '客户端与数字工具' },
          { label: '网络工具大全', to: '/tools/network-utilities' },
          { label: guide.category, to: categoryBackUrl },
          { label: guide.name }
        ]}
      />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <Link to={categoryBackUrl} className="gai-badge gai-badge--petrol">
            {guide.category}
          </Link>
          <span className="gai-badge gai-badge--code">核心主题：{guide.primaryKeyword}</span>
          <span className="gai-badge">发布 {guide.publishedAt}</span>
          <span className="gai-badge">更新 {guide.updatedAt || '2026-12-18'}</span>
          <span className="gai-badge">{guide.author || '全球机场研究所网络诊断组'}</span>
          <span className="gai-badge">约 {guide.readingMinutes} 分钟</span>
        </div>
        <h1>{guide.title}</h1>
        <p className="gai-page-lead">{guide.metaDescription}</p>
        <div
          style={{
            marginTop: '10px',
            padding: '10px 14px',
            borderLeft: '3px solid var(--color-petrol)',
            background: 'var(--color-glacier-tint)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '14px',
            color: 'var(--color-ink-secondary)'
          }}
        >
          <strong style={{ color: 'var(--color-petrol)' }}>核心提要：</strong>
          {guide.directAnswer}
        </div>
        {guide.secondaryKeywords && guide.secondaryKeywords.length > 0 && (
          <div className="gai-tag-cloud" style={{ marginTop: '10px' }}>
            {guide.secondaryKeywords.map((kw) => (
              <span key={kw} className="gai-badge">{kw}</span>
            ))}
          </div>
        )}
        <div className="gai-btn-row" style={{ marginTop: '12px' }}>
          <a
            href={guide.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="gai-btn gai-btn--amber gai-btn--sm"
          >
            访问 {guide.name} 官方网站 ↗
          </a>
          <Link to={categoryBackUrl} className="gai-btn gai-btn--petrol gai-btn--sm">
            返回所属分类：{guide.category}
          </Link>
          <Link to="/tools/network-utilities" className="gai-btn gai-btn--outline gai-btn--sm">
            网络工具大全首页
          </Link>
        </div>

        <nav
          aria-label="文章目录导航"
          style={{
            marginTop: '14px',
            padding: '10px 14px',
            border: '1px solid var(--color-glacier-border)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-surface)'
          }}
        >
          <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-petrol)', marginBottom: '6px' }}>
            本文目录导航（点击跳转小节）
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 14px', fontSize: '13px' }}>
            {tocItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <article className="gai-article-body">
        <section id="nt-sec1" className="gai-section">
          <h2>{guide.section1.heading}</h2>
          <h3>检测对象与核心技术原理</h3>
          <p>{guide.section1.summary}</p>
          <h3>工具可提供的数据维度</h3>
          <p>{guide.section1.dataProvided}</p>
          <h3>检测边界与无法覆盖的范围</h3>
          <p>{guide.section1.cannotDetect}</p>
          <h3>核心术语解释</h3>
          <div style={{ display: 'grid', gap: '8px', marginTop: '8px' }}>
            {guide.glossary.map((g) => (
              <div
                key={g.term}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 12px',
                  background: 'var(--color-glacier-tint)'
                }}
              >
                <strong style={{ color: 'var(--color-petrol)' }}>{g.term}：</strong>
                <span style={{ fontSize: '14px', color: 'var(--color-ink-secondary)' }}>{g.definition}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="nt-sec2" className="gai-section">
          <h2>{guide.section2.heading}</h2>
          <h3>完整操作步骤</h3>
          <div style={{ display: 'grid', gap: '10px', marginBottom: '14px' }}>
            {guide.section2.steps.map((s) => (
              <div
                key={s.step}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderLeft: '3px solid var(--color-amber)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 14px',
                  background: 'var(--color-glacier-tint)'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px', color: 'var(--color-petrol)' }}>
                  {s.step}
                </div>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
          <h3>检测结果示例说明与指标解释</h3>
          <p>{guide.section2.sampleInterpretation}</p>
          <h3>如何判断结果是否正常</h3>
          <p>{guide.section2.normalCriteria}</p>
          <h3>技术指标说明与同类工具对照表</h3>
          <div className="gai-table-wrap">
            <table className="gai-table">
              <thead>
                <tr>
                  {guide.section2.comparisonTable.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.section2.comparisonTable.rows.map((row) => (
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

        <section id="nt-sec3" className="gai-section">
          <h2>{guide.section3.heading}</h2>
          <h3>常见检测异常与排查方法</h3>
          <p>{guide.section3.anomalyTroubleshooting}</p>
          <h3>不同设备与系统环境的表现差异</h3>
          <p>{guide.section3.deviceDifferences}</p>
          <h3>实际使用场景与应用案例</h3>
          <p>{guide.section3.applicationCase}</p>
        </section>

        {guide.showAirportRecommendation && guide.airportRecommendationNote && (
          <section className="gai-section" aria-label="线路选型参考">
            <div
              style={{
                border: '1px solid var(--color-champagne)',
                borderLeft: '4px solid var(--color-petrol)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px',
                background: 'var(--color-surface)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <strong style={{ color: 'var(--color-petrol)', fontSize: '15px' }}>
                  结合检测结果的线路选型参考（含商业合作披露）
                </strong>
                <span className="gai-badge">IEPL + 内网专线 · 起步 8 元/月</span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', marginBottom: '10px' }}>
                {guide.airportRecommendationNote}
              </p>
              <div className="gai-btn-row">
                <Link to="/services/shandianshu/" className="gai-btn gai-btn--petrol gai-btn--sm">
                  查看闪电鼠品牌档案
                </Link>
                <a href="/go/shandianshu" className="gai-btn gai-btn--amber gai-btn--sm">
                  官方购买
                </a>
                <Link to="/database" className="gai-btn gai-btn--outline gai-btn--sm">
                  对比全部 23 家服务参数
                </Link>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-ink-muted)', marginTop: '8px' }}>
                披露说明：购买通道采用站内服务端 302 跳转并关联推广关系；客观展示不代表保证具体流媒体或区域绝对稳定，请按需先月付验证。
              </div>
            </div>
          </section>
        )}

        <section id="nt-faq" className="gai-section">
          <h2>常见问题解答（FAQ）</h2>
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

        <section id="nt-related" className="gai-section">
          <h2>相关文章推荐与返回所属分类</h2>
          {guide.sources && guide.sources.length > 0 && (
            <p style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: '12px' }}>
              <strong>技术参考来源：</strong>{guide.sources.join('；')}
            </p>
          )}
          <div className="gai-btn-row" style={{ marginBottom: '12px' }}>
            <Link to={categoryBackUrl} className="gai-btn gai-btn--petrol gai-btn--sm">
              ← 返回所属分类：{guide.category}
            </Link>
            {(guide.relatedRoutes || []).map((route) => (
              <Link key={route} to={route} className="gai-btn gai-btn--outline gai-btn--sm">
                {resolveNetworkRouteLabel(route)} →
              </Link>
            ))}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--color-ink-muted)', marginBottom: '6px' }}>
            网络工具箱其余独立教程：
          </div>
          <div className="gai-btn-row">
            {peers.map((p) => (
              <Link key={p.slug} to={`/tools/network/${p.slug}`} className="gai-tag">
                {p.name}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </InstituteLayout>
  );
}
