import React, { useState, useMemo } from 'react';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { PriceComparisonTable } from '../components/PriceComparisonTable';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';
import categories from '../data/categories.json';

export function PriceComparisonPage({ variant = 'watch' }) {
  const [tier, setTier] = useState('all');
  const [sortOrder, setSortOrder] = useState('rank');

  const path = variant === 'topic' ? '/topics/plan-comparison' : '/price-watch';
  const pageTitle =
    variant === 'topic'
      ? '机场套餐比较｜23家服务月付起步价、线路架构与优惠码对照表'
      : '套餐价格观察｜23家服务价格梯度与入门单价分析';
  const description =
    '全面对比 23 家建档机场的起步月费（8元–30元/月）、线路架构、VLESS 协议支持、参考优惠码及核验状态。';

  const items = useMemo(() => {
    const filtered = tier === 'all' ? services : services.filter((s) => s.priceTier === tier);
    if (sortOrder === 'asc') {
      return [...filtered].sort((a, b) => a.startingPrice - b.startingPrice || a.displayRank - b.displayRank);
    }
    if (sortOrder === 'desc') {
      return [...filtered].sort((a, b) => b.startingPrice - a.startingPrice || a.displayRank - b.displayRank);
    }
    return [...filtered].sort((a, b) => a.displayRank - b.displayRank);
  }, [tier, sortOrder]);

  return (
    <InstituteLayout
      tocItems={[
        { id: 'price-tiers-guide', label: '三大已核验起步价格带' },
        { id: 'price-matrix', label: '23 家套餐参数对比表' }
      ]}
    >
      <SeoHead title={formatPageTitle(pageTitle)} description={description} path={path} />
      <Breadcrumbs items={[{ label: variant === 'topic' ? '机场套餐比较' : '套餐价格观察' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">PRICE WATCH · 23 BRAND PLANS</span>
        <h1>{pageTitle}</h1>
        <p className="gai-page-lead">{description}</p>
      </header>

      <DisclosureBanner compact />

      <section id="price-tiers-guide" className="gai-section">
        <div className="gai-section-head">
          <h2>23 家建档品牌月付起步价格分布</h2>
        </div>
        <div className="gai-metrics-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <div className="gai-metric-box">
            <div className="gai-metric-label">低门槛起步（≤10元/月）</div>
            <div className="gai-metric-value">8元 – 10元 / 月</div>
            <div className="gai-metric-note">闪电鼠、大佬云、环球梯、榴莲云（8元）、光年梯（10元）</div>
          </div>
          <div className="gai-metric-box">
            <div className="gai-metric-label">主流均衡（15–22元/月）</div>
            <div className="gai-metric-value">15元 – 22元 / 月</div>
            <div className="gai-metric-note">涵盖云界线、神行加速、极连云、光速云、灵动云、瞬云等 12 家</div>
          </div>
          <div className="gai-metric-box">
            <div className="gai-metric-label">中高端档（24–30元/月）</div>
            <div className="gai-metric-value">24元 – 30元 / 月</div>
            <div className="gai-metric-note">闪跃、隐形人（24元）、飞V、二猫云、梯子云（25元）、浪网（30元）</div>
          </div>
        </div>
      </section>

      <section id="price-matrix" className="gai-section">
        <div className="gai-section-head">
          <h2>全站价格与参数对比表（{items.length} 家）</h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <select className="gai-select" value={tier} onChange={(e) => setTier(e.target.value)} aria-label="价格带筛选">
              {categories.priceTiers.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
            <select className="gai-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} aria-label="排序方式">
              <option value="rank">按档案默认序位</option>
              <option value="asc">起步月费：由低到高</option>
              <option value="desc">起步月费：由高到低</option>
            </select>
          </div>
        </div>

        <PriceComparisonTable services={items} />
      </section>
    </InstituteLayout>
  );
}
