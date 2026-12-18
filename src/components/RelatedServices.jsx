import React from 'react';
import { Link } from 'react-router-dom';
import { ServiceCard } from './ServiceCard';

export function RelatedServices({ currentService, allServices = [] }) {
  const peers = [...allServices]
    .filter((s) => s.id !== currentService.id)
    .sort((a, b) => {
      const aMatch = (a.routeCategory === currentService.routeCategory ? 2 : 0) + (a.priceTier === currentService.priceTier ? 1 : 0);
      const bMatch = (b.routeCategory === currentService.routeCategory ? 2 : 0) + (b.priceTier === currentService.priceTier ? 1 : 0);
      if (bMatch !== aMatch) return bMatch - aMatch;
      return a.displayRank - b.displayRank;
    })
    .slice(0, 4);

  return (
    <section className="gai-section" aria-label="相关品牌推荐模块">
      <div className="gai-section-head">
        <h2>同类型与相近价格带参考品牌</h2>
        <Link to="/brands" className="gai-btn gai-btn--outline gai-btn--sm">
          返回全部 23 家档案 →
        </Link>
      </div>
      <div className="gai-cards-grid">
        {peers.map((peer) => (
          <ServiceCard key={peer.id} service={peer} ctaLabel="了解品牌详情" buyLabel="访问品牌官网" />
        ))}
      </div>
    </section>
  );
}
