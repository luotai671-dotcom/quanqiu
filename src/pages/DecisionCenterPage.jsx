import React, { useState, useMemo } from 'react';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceList } from '../components/ServiceList';
import { filterServices } from '../utils/filters';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';
import categories from '../data/categories.json';

export function DecisionCenterPage() {
  const [priceTier, setPriceTier] = useState('all');
  const [routeCategory, setRouteCategory] = useState('all');
  const [couponOnly, setCouponOnly] = useState(false);

  const matches = useMemo(
    () => filterServices(services, { priceTier, routeCategory, couponOnly }),
    [priceTier, routeCategory, couponOnly]
  );

  return (
    <InstituteLayout
      tocItems={[
        { id: 'decision-wizard', label: '条件选择器' },
        { id: 'decision-results', label: '匹配候选服务档案' }
      ]}
    >
      <SeoHead
        title={formatPageTitle('选购决策中心｜按月度预算、线路架构与优惠信息筛选')}
        description="全球机场研究所交互式选购决策中心：根据您的月度预算区间、线路架构偏好与优惠码可用性快速匹配 23 家服务档案。"
        path="/decision-center"
      />
      <Breadcrumbs items={[{ label: '选购决策中心' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">DECISION MATRIX · LOCAL FILTER</span>
        <h1>选购决策中心｜按预算与线路架构筛选机场服务</h1>
        <p className="gai-page-lead">
          所有筛选均在浏览器本地实时运算完成。选定预算带与线路类型后，可直接对比候选品牌优缺点与待核实边界。
        </p>
      </header>

      <DisclosureBanner compact />

      <section id="decision-wizard" className="gai-section">
        <div className="gai-section-head">
          <h2>第一步：设定筛选条件</h2>
          <button
            type="button"
            className="gai-btn gai-btn--outline gai-btn--sm"
            onClick={() => {
              setPriceTier('all');
              setRouteCategory('all');
              setCouponOnly(false);
            }}
          >
            重置条件
          </button>
        </div>

        <div className="gai-filter-bar">
          <div style={{ flex: '1 1 200px' }}>
            <label htmlFor="dc-budget" style={{ display: 'block', fontSize: '12px', marginBottom: '4px', color: 'var(--color-ink-muted)' }}>
              月度起步预算
            </label>
            <select id="dc-budget" className="gai-select" style={{ width: '100%' }} value={priceTier} onChange={(e) => setPriceTier(e.target.value)}>
              {categories.priceTiers.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          <div style={{ flex: '1 1 200px' }}>
            <label htmlFor="dc-route" style={{ display: 'block', fontSize: '12px', marginBottom: '4px', color: 'var(--color-ink-muted)' }}>
              线路架构分类
            </label>
            <select id="dc-route" className="gai-select" style={{ width: '100%' }} value={routeCategory} onChange={(e) => setRouteCategory(e.target.value)}>
              {categories.routeCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>

          <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', paddingTop: '18px' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', cursor: 'pointer' }}>
              <input type="checkbox" checked={couponOnly} onChange={(e) => setCouponOnly(e.target.checked)} />
              <span>仅显示提供参考优惠码的品牌</span>
            </label>
          </div>
        </div>
      </section>

      <section id="decision-results" className="gai-section">
        <div className="gai-section-head">
          <h2>第二步：查看符合条件的参考档案（{matches.length} 家）</h2>
        </div>
        <ServiceList services={matches} mode="cards" />
      </section>
    </InstituteLayout>
  );
}
