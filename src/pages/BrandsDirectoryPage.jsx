import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceList } from '../components/ServiceList';
import { filterServices } from '../utils/filters';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';
import categories from '../data/categories.json';

export function BrandsDirectoryPage({ mode = 'archive' }) {
  const [query, setQuery] = useState('');
  const [routeCategory, setRouteCategory] = useState('all');
  const [priceTier, setPriceTier] = useState('all');
  const [couponOnly, setCouponOnly] = useState(false);

  const filtered = useMemo(
    () => filterServices(services, { query, routeCategory, priceTier, couponOnly }),
    [query, routeCategory, priceTier, couponOnly]
  );

  const isDatabase = mode === 'database';
  const path = isDatabase ? '/database' : '/brands';
  const pageTitle = isDatabase
    ? '机场服务数据库｜23家服务参数表与实时筛选索引'
    : '23家品牌档案｜全球机场研究所独立建档目录';
  const description = isDatabase
    ? '支持按线路架构、起步价格带与优惠码条件筛选横向比对的 23 家机场服务核心参数数据库。'
    : '全球机场研究所收录的 23 家机场服务完整档案卡片，统一呈现起步价格、线路架构、协议支持、优惠码与核验状态。';

  const tocItems = [
    { id: 'filter-controls', label: '条件检索与筛选' },
    { id: 'directory-results', label: isDatabase ? '参数矩阵表（23家）' : '品牌档案卡片库' }
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead title={formatPageTitle(pageTitle)} description={description} path={path} />
      <Breadcrumbs items={[{ label: isDatabase ? '机场服务数据库' : '23家品牌档案' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">
          {isDatabase ? 'GAI DATABASE · 23 ENTITIES' : 'BRAND DOSSIERS · GAI-01 TO GAI-23'}
        </span>
        <h1>{pageTitle}</h1>
        <p className="gai-page-lead">{description}</p>
      </header>

      <DisclosureBanner />

      <section id="filter-controls" className="gai-filter-bar" aria-label="数据库筛选器">
        <input
          type="search"
          className="gai-input"
          placeholder="搜索品牌名、优惠码、线路（IEPL/IPLC）或协议（VLESS）..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="关键词检索"
        />
        <select
          className="gai-select"
          value={routeCategory}
          onChange={(e) => setRouteCategory(e.target.value)}
          aria-label="按线路架构筛选"
        >
          {categories.routeCategories.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          className="gai-select"
          value={priceTier}
          onChange={(e) => setPriceTier(e.target.value)}
          aria-label="按价格区间筛选"
        >
          {categories.priceTiers.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={couponOnly}
            onChange={(e) => setCouponOnly(e.target.checked)}
          />
          <span>仅看已提供优惠码</span>
        </label>
      </section>

      <section id="directory-results" className="gai-section">
        <div className="gai-section-head">
          <h2>
            共匹配 {filtered.length} / {services.length} 家建档服务
          </h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link
              to={isDatabase ? '/brands' : '/database'}
              className="gai-btn gai-btn--outline gai-btn--sm"
            >
              {isDatabase ? '切换为档案卡片视图' : '切换为数据库表格视图'}
            </Link>
          </div>
        </div>

        <ServiceList services={filtered} mode={isDatabase ? 'table' : 'cards'} />
      </section>
    </InstituteLayout>
  );
}
