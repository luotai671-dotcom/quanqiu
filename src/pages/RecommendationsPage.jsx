import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceCard } from '../components/ServiceCard';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';

export function RecommendationsPage({ variant = 'topic' }) {
  const isArchives = variant === 'archives';
  const path = isArchives ? '/recommended-archives' : '/topics/recommendations';
  const pageTitle = isArchives
    ? '品牌推荐档案｜按预算与线路架构分组的服务档案库'
    : '机场推荐专题｜按起步价格带与线路类型客观选型参考';
  const description =
    '基于全球机场研究所客观展示标准，按低门槛 IEPL 起步、主流 15–18 元 IEPL、IPLC 专线对比及中高端档分组呈现建档服务。';

  const scenarios = [
    {
      id: 'scene-entry-iepl',
      title: '一、8–10 元低门槛 IEPL / 内网专线起步档案',
      note: '起步月费 8–10 元，支持 VLESS 协议，适合低成本试测与日常轻量检索。',
      ids: ['shandianshu', 'dalaoyun', 'huanqiuti', 'liulianyun', 'guangnianti']
    },
    {
      id: 'scene-mainstream-iepl',
      title: '二、15–25 元 IEPL 专线档案',
      note: '涵盖主流及中端月付 IEPL 服务，支持 VLESS 协议与对应参考优惠码。',
      ids: ['yunjiexian', 'shenxing', 'jilianyun', 'shanyue', 'feiv', 'ermaoyun']
    },
    {
      id: 'scene-iplc',
      title: '三、IPLC 专线架构档案（15–30 元/月）',
      note: '标注 IPLC 专线传输与 VLESS 协议支持，适合对照点对点专线起步价格。',
      ids: ['sujie', 'kunpeng', 'guangsu', 'lingdongyun', 'muguang', 'yinxingren', 'shunyun', 'tiziyun', 'yuntu', 'xingdaomeng', 'langwang']
    }
  ];

  const tocItems = scenarios.map((s) => ({ id: s.id, label: s.title }));

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead title={formatPageTitle(pageTitle)} description={description} path={path} />
      <Breadcrumbs items={[{ label: isArchives ? '品牌推荐档案' : '机场推荐专题' }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">SCENARIO CURATION · 23 VERIFIED ARCHIVES</span>
        <h1>{pageTitle}</h1>
        <p className="gai-page-lead">{description}</p>
      </header>

      <DisclosureBanner />

      {scenarios.map((group) => {
        const items = group.ids
          .map((id) => services.find((s) => s.id === id))
          .filter(Boolean);
        return (
          <section key={group.id} id={group.id} className="gai-section">
            <div className="gai-section-head">
              <h2>{group.title}</h2>
              <span style={{ fontSize: '12.5px', color: 'var(--color-ink-secondary)' }}>{group.note}</span>
            </div>
            <div className="gai-cards-grid">
              {items.map((service) => (
                <ServiceCard key={service.id} service={service} ctaLabel="查看套餐" buyLabel="官方购买" />
              ))}
            </div>
          </section>
        );
      })}

      <section className="gai-section">
        <div className="gai-section-head">
          <h2>需要进一步筛选对比？</h2>
        </div>
        <div className="gai-btn-row">
          <Link to="/decision-center" className="gai-btn gai-btn--petrol">
            使用交互式选购决策中心
          </Link>
          <Link to="/topics/rankings" className="gai-btn gai-btn--outline">
            查看独立量化对比榜单
          </Link>
          <Link to="/brands" className="gai-btn gai-btn--outline">
            浏览全部 23 家品牌档案
          </Link>
        </div>
      </section>
    </InstituteLayout>
  );
}
