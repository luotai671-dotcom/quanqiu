import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { CouponCopyButton } from '../components/CouponCopyButton';
import { BuyButton } from '../components/BuyButton';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';

export function ReviewsIndexPage() {
  const ordered = [...services].sort((a, b) => a.displayRank - b.displayRank);

  return (
    <InstituteLayout tocItems={[{ id: 'review-matrix', label: '23 家服务独立评测总览' }]}>
      <SeoHead
        title={formatPageTitle('品牌独立评测｜23家服务已核验参数与待核实边界记录')}
        description="汇总全球机场研究所对 23 家机场服务的独立建档简评、线路架构、起步价、已知优势及待核实局限性。"
        path="/reviews"
      />
      <Breadcrumbs items={[{ label: '品牌与市场研究' }, { label: '品牌独立评测' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">INDEPENDENT REVIEWS · 23 DOSSIERS</span>
        <h1>品牌独立评测｜23 家服务档案简评与核验边界对照</h1>
        <p className="gai-page-lead">
          每份档案均如实记录已核验基础参数与待核实边界，不编造未公开的套餐流量配额或虚假跑分；点击任意品牌可查阅完整详情页。
        </p>
      </header>

      <DisclosureBanner />

      <section id="review-matrix" className="gai-section">
        <div className="gai-section-head">
          <h2>23 家评测档案摘要目录</h2>
          <Link to="/standards" className="gai-btn gai-btn--outline gai-btn--sm">
            查阅评测与核验标准
          </Link>
        </div>
        <div style={{ display: 'grid', gap: '12px' }}>
          {ordered.map((item) => (
            <article
              key={item.id}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px 16px',
                background: 'var(--color-surface)'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="gai-badge gai-badge--code">{item.dossierCode}</span>
                  <h2 style={{ fontSize: '16.5px', margin: 0 }}>
                    <Link to={item.detailPath}>{item.name}</Link>
                  </h2>
                  <span className="gai-badge gai-badge--petrol">{item.routeType}</span>
                  <span className="gai-badge">{item.protocol}</span>
                </div>
                <span className="gai-price-pill">{item.startingPrice}元/{item.billingUnit}起</span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', marginBottom: '8px' }}>
                {item.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', fontSize: '12.5px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <CouponCopyButton code={item.couponCode} compact />
                  <span style={{ color: 'var(--color-ink-muted)' }}>{item.verificationStatus}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link to={item.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
                    了解品牌详情
                  </Link>
                  <BuyButton officialUrl={item.officialUrl} brandName={item.name} label="官方购买" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </InstituteLayout>
  );
}
