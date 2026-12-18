import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceCard } from '../components/ServiceCard';
import site from '../data/site.json';
import services from '../data/services.json';
import { ALL_ARTICLES as articles, RESEARCH_20_ARTICLES } from '../utils/content';
import navigation from '../data/navigation.json';

export function HomePage() {
  const featuredServices = [...services]
    .sort((a, b) => a.displayRank - b.displayRank)
    .slice(0, 6);
  const latestArticles = articles.slice(0, 6);
  const tocItems = [
    { id: 'overview-metrics', label: '研究所档案总览' },
    { id: 'core-research-questions', label: '20个核心研究问题' },
    { id: 'featured-dossiers', label: '建档服务档案（23家库前6样本）' },
    { id: 'research-pillars', label: '六大研究模块导航' },
    { id: 'latest-reports', label: '近期技术研究报告' }
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={`${site.brandName} · ${site.englishName}｜机场服务档案与线路技术研究`}
        description={site.description}
        path="/"
      />

      <section className="gai-hero gai-hero--split">
        <div>
          <span className="gai-eyebrow">GAI ARCHIVE · QUANQIUJICHANG.MOM</span>
          <h1>全球机场研究所：跨境服务档案与线路技术实证平台</h1>
          <p className="gai-hero-lead">
            立足客观参数与可核验基础资料，系统归档 23 家服务品牌、20 项核心研究问题、IEPL / IPLC / VLESS 线路技术研究、套餐价格观察与六大操作系统客户端手册。
          </p>
          <div className="gai-btn-row">
            <Link to="/brands" className="gai-btn gai-btn--amber">
              浏览 23 家品牌档案
            </Link>
            <Link to="/decision-center" className="gai-btn gai-btn--ghost">
              前往选购决策中心
            </Link>
            <a href="#core-research-questions" className="gai-btn gai-btn--ghost">
              20 项核心研究问题
            </a>
          </div>
        </div>
        <div className="gai-hero-visual">
          <img
            src="/images/brand-key-visual.svg"
            alt="全球机场研究所跨境线路拓扑与观测主视觉"
            width="640"
            height="360"
          />
        </div>
      </section>

      <section id="overview-metrics" className="gai-metrics-grid" aria-label="研究所核心数据指标">
        {site.metrics.map((metric) => (
          <div key={metric.label} className="gai-metric-box">
            <div className="gai-metric-label">{metric.label}</div>
            <div className="gai-metric-value">{metric.value}</div>
            <div className="gai-metric-note">{metric.note}</div>
          </div>
        ))}
      </section>

      <section id="core-research-questions" className="gai-section">
        <div className="gai-section-head">
          <h2>20 个核心研究问题（全站独立专题文章索引）</h2>
          <Link to="/articles" className="gai-btn gai-btn--outline gai-btn--sm">
            进入完整研究文库 →
          </Link>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', marginBottom: '14px' }}>
          围绕 2027 年服务选型、IEPL/IPLC 线路对比、VLESS/Reality 协议、套餐周期评估、六端客户端配置及 AI 排障建立 20 篇独立研究文章，点击任一问题即可阅读完整正文与 FAQ。
        </p>
        <div className="gai-research-grid">
          {RESEARCH_20_ARTICLES.map((article) => (
            <article key={article.questionCode} className="gai-research-card-wrap">
              <Link to={article.url} className="gai-research-card">
                <div className="gai-research-card-meta">
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="gai-badge gai-badge--code">{article.questionCode}</span>
                    <span className="gai-badge gai-badge--petrol">{article.category}</span>
                  </div>
                  <span className="gai-research-card-stats">
                    {(article.faqs || []).length} FAQ · 约 {article.readingMinutes} 分钟
                  </span>
                </div>
                <h3 className="gai-research-card-title">{article.title}</h3>
                <p className="gai-research-summary">{article.summary}</p>
                <div className="gai-research-card-foot">
                  <span className="gai-research-card-q" title={article.question}>
                    {article.question}
                  </span>
                  <span className="gai-research-card-cta">阅读全文 →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <DisclosureBanner />

      <section id="featured-dossiers" className="gai-section">
        <div className="gai-section-head">
          <h2>建档服务档案样本（统一字段 · 客观展示）</h2>
          <Link to="/brands" className="gai-btn gai-btn--outline gai-btn--sm">
            查看全部 23 家档案 →
          </Link>
        </div>
        <div className="gai-cards-grid">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} ctaLabel="查看套餐" buyLabel="官方购买" />
          ))}
        </div>
      </section>

      <section id="research-pillars" className="gai-section">
        <div className="gai-section-head">
          <h2>全站六大研究部门索引</h2>
          <Link to="/database" className="gai-btn gai-btn--outline gai-btn--sm">
            进入参数数据库 →
          </Link>
        </div>
        <div className="gai-cards-grid--3">
          {navigation.groups.map((group) => (
            <div
              key={group.id}
              style={{
                background: 'var(--color-glacier-tint)',
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span className="gai-badge gai-badge--code">{group.code}</span>
                <span style={{ fontSize: '12px', color: 'var(--color-ink-muted)' }}>{group.items.length} 个栏目</span>
              </div>
              <h3 style={{ fontSize: '16px', marginBottom: '8px', color: 'var(--color-petrol)' }}>{group.title}</h3>
              <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '13px', display: 'grid', gap: '4px' }}>
                {group.items.slice(0, 4).map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="latest-reports" className="gai-section">
        <div className="gai-section-head">
          <h2>最新技术实验与市场研究报告</h2>
          <Link to="/articles" className="gai-btn gai-btn--outline gai-btn--sm">
            阅读全部研究文章 →
          </Link>
        </div>
        <div className="gai-cards-grid">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px',
                background: 'var(--color-surface)'
              }}
            >
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap' }}>
                <span className="gai-badge gai-badge--petrol">{article.category}</span>
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)' }}>
                  {article.publishedAt} · {article.readingMinutes} 分钟阅读
                </span>
              </div>
              <h3 style={{ fontSize: '15.5px', marginBottom: '6px' }}>
                <Link to={article.url || `/articles/${article.slug}`}>{article.title}</Link>
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-ink-secondary)', marginBottom: 0 }}>
                {article.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </InstituteLayout>
  );
}
