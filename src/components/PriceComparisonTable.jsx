import React from 'react';
import { Link } from 'react-router-dom';
import { CouponCopyButton } from './CouponCopyButton';
import { BuyButton } from './BuyButton';

export function PriceComparisonTable({ services = [] }) {
  return (
    <div className="gai-table-wrap">
      <table className="gai-table">
        <thead>
          <tr>
            <th>档案编号</th>
            <th>品牌名称</th>
            <th>起步价格</th>
            <th>计费周期</th>
            <th>线路架构</th>
            <th>协议支持</th>
            <th>优惠码</th>
            <th>核验状态</th>
            <th>套餐与官网入口</th>
          </tr>
        </thead>
        <tbody>
          {services.map((item) => (
            <tr key={item.id}>
              <td><code>{item.dossierCode}</code></td>
              <td>
                <Link to={item.detailPath} style={{ fontWeight: 700 }}>
                  {item.name}
                </Link>
              </td>
              <td><strong>{item.startingPrice} 元</strong></td>
              <td>按{item.billingUnit}起步</td>
              <td>{item.routeType}</td>
              <td>{item.protocol}</td>
              <td><CouponCopyButton code={item.couponCode} compact /></td>
              <td style={{ fontSize: '12px', color: 'var(--color-ink-secondary)' }}>
                {item.verificationStatus}
              </td>
              <td>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <Link to={item.detailPath} className="gai-btn gai-btn--outline gai-btn--sm">
                    查看套餐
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
