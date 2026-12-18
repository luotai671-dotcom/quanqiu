import React, { useState, useMemo } from 'react';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { RankingTable } from '../components/RankingTable';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';
import categories from '../data/categories.json';
import site from '../data/site.json';

export function RankingsPage() {
  const [routeFilter, setRouteFilter] = useState('all');

  const items = useMemo(() => {
    const base = routeFilter === 'all' ? services : services.filter((s) => s.routeCategory === routeFilter);
    return [...base].sort((a, b) => a.displayRank - b.displayRank);
  }, [routeFilter]);

  const tocItems = [
    { id: 'ranking-methodology', label: '评价维度与数据来源' },
    { id: 'ranking-table', label: '23 家服务独立对比矩阵' }
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={formatPageTitle('机场排行榜｜23家服务档案公开参数与独立比较榜单')}
        description="全球机场研究所独立对比排行榜：明确展示 23 家服务档案的线路架构、起步价格、VLESS 协议支持、参考优惠码、核验状态与商业推广披露。"
        path="/topics/rankings"
      />
      <Breadcrumbs items={[{ label: '市场专题' }, { label: '机场排行榜' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">
          INDEPENDENT COMPARISON RANKING · UPDATED {site.lastUpdated}
        </span>
        <h1>机场排行榜｜23 家建档服务公开参数与独立比较榜单</h1>
        <p className="gai-page-lead">
          本排行榜作为独立比较专题呈现，明确列出评价维度、核验状态、更新时间与商业合作披露，所有品牌均直接对接站内详情档案与服务端 302 官方购买通道。
        </p>
      </header>

      <DisclosureBanner />

      <section id="ranking-methodology" className="gai-section">
        <div className="gai-section-head">
          <h2>公开评价维度、数据来源与更新时间</h2>
          <span className="gai-badge gai-badge--code">数据更新：{site.lastUpdated}</span>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
          数据来源：全球机场研究所 2026 年第四季度（{site.lastUpdated} 核验）建档基础资料库，结合线路架构透明度、月付起步门槛、协议适配、公开优惠信息与合规披露五个维度进行呈现。
        </p>
        <div className="gai-metrics-grid">
          {categories.rankingDimensions.map((dim) => (
            <div key={dim.key} className="gai-metric-box">
              <div className="gai-metric-label">参考权重 {dim.weight}</div>
              <div className="gai-metric-value" style={{ fontSize: '16px' }}>{dim.label}</div>
              <div className="gai-metric-note">{dim.note}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="ranking-table" className="gai-section">
        <div className="gai-section-head">
          <h2>23 家服务对比排行表（共 {items.length} 家）</h2>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label htmlFor="rank-route" style={{ fontSize: '12.5px', color: 'var(--color-ink-secondary)' }}>
              线路筛选：
            </label>
            <select
              id="rank-route"
              className="gai-select"
              value={routeFilter}
              onChange={(e) => setRouteFilter(e.target.value)}
            >
              {categories.routeCategories.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <RankingTable services={items} />
      </section>
    </InstituteLayout>
  );
}
