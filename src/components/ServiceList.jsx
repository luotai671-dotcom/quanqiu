import React from 'react';
import { Link } from 'react-router-dom';
import { ServiceCard } from './ServiceCard';
import { CouponCopyButton } from './CouponCopyButton';
import { BuyButton } from './BuyButton';

export function ServiceList({ services = [], mode = 'cards' }) {
  const ordered = [...services].sort((a, b) => a.displayRank - b.displayRank);

  if (ordered.length === 0) {
    return (
      <p style={{ color: 'var(--color-ink-secondary)' }}>
        当前筛选条件下暂无匹配档案，请放宽线路或价格带限制重试。
      </p>
    );
  }

  if (mode === 'table') {
    return (
      <div className="gai-table-wrap">
        <table className="gai-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>品牌名称</th>
              <th>起步价格</th>
              <th>线路架构</th>
              <th>协议</th>
              <th>优惠码</th>
              <th>核验状态</th>
              <th>操作入口</th>
            </tr>
          </thead>
          <tbody>
            {ordered.map((item) => (
              <tr key={item.id}>
                <td><code>#{item.displayRank}</code></td>
                <td>
                  <Link to={item.detailPath} style={{ fontWeight: 700 }}>
                    {item.name}
                  </Link>
                  <div style={{ fontSize: '11px', color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' }}>
                    {item.dossierCode}
                  </div>
                </td>
                <td><strong>{item.startingPrice}元/{item.billingUnit}</strong></td>
                <td>{item.routeType}</td>
                <td>{item.protocol}</td>
                <td>
                  <CouponCopyButton code={item.couponCode} compact />
                </td>
                <td style={{ fontSize: '12px', color: 'var(--color-ink-secondary)' }}>
                  {item.verificationStatus}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <Link to={item.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
                      了解品牌详情
                    </Link>
                    <BuyButton officialUrl={item.officialUrl} brandName={item.name} label="官方购买" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="gai-cards-grid">
      {ordered.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
