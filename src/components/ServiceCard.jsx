import React from 'react';
import { Link } from 'react-router-dom';
import { CouponCopyButton } from './CouponCopyButton';
import { BuyButton } from './BuyButton';

export function ServiceCard({ service, ctaLabel = '查看套餐', buyLabel = '官方购买' }) {
  return (
    <article className="gai-service-card">
      <div className="gai-service-card-top">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span className="gai-badge gai-badge--code">{service.dossierCode}</span>
            <span className="gai-badge gai-badge--petrol">{service.routeType}</span>
            <span className="gai-badge gai-badge--partner">商业合作建档</span>
          </div>
          <h3 className="gai-service-title">
            <Link to={service.detailPath}>{service.name}</Link>
          </h3>
          <div className="gai-service-sub">协议：{service.protocol} · 核验状态：{service.verificationStatus}</div>
        </div>
        <div className="gai-price-pill">
          {service.startingPrice}元/{service.billingUnit}起
        </div>
      </div>

      <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', margin: 0 }}>
        {service.description}
      </p>

      <div className="gai-kv-list">
        <div className="gai-kv-row">
          <span className="gai-kv-key">线路架构</span>
          <span>{service.routeType}</span>
        </div>
        <div className="gai-kv-row">
          <span className="gai-kv-key">协议支持</span>
          <span>{service.protocol}</span>
        </div>
        <div className="gai-kv-row">
          <span className="gai-kv-key">适用场景</span>
          <span>{service.useCases.join(' · ')}</span>
        </div>
        <div className="gai-kv-row" style={{ alignItems: 'center' }}>
          <span className="gai-kv-key">优惠码</span>
          <CouponCopyButton code={service.couponCode} compact />
        </div>
      </div>

      <div className="gai-pros-cons">
        <div>
          <strong style={{ color: 'var(--color-ok)' }}>已核实优势</strong>
          <ul>
            {service.pros.slice(0, 2).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <strong style={{ color: 'var(--color-warn)' }}>待核实与局限</strong>
          <ul>
            {service.limitations.slice(0, 2).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gai-card-actions">
        <span style={{ fontSize: '12px', color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' }}>
          核验：{service.lastVerifiedAt}
        </span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Link to={service.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
            {ctaLabel}
          </Link>
          <BuyButton officialUrl={service.officialUrl} brandName={service.name} label={buyLabel} />
        </div>
      </div>
    </article>
  );
}
