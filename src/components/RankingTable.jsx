import React from 'react';
import { Link } from 'react-router-dom';
import { CouponCopyButton } from './CouponCopyButton';
import { BuyButton } from './BuyButton';

export function RankingTable({ services = [] }) {
  const ordered = [...services].sort((a, b) => a.displayRank - b.displayRank);

  return (
    <div className="gai-table-wrap">
      <table className="gai-table">
        <thead>
          <tr>
            <th>序位</th>
            <th>档案编号</th>
            <th>品牌名称</th>
            <th>起步价格</th>
            <th>线路架构</th>
            <th>协议</th>
            <th>优惠码</th>
            <th>核验状态与披露</th>
            <th>详情与官方购买</th>
          </tr>
        </thead>
        <tbody>
          {ordered.map((item) => (
            <tr key={item.id}>
              <td><strong>#{item.displayRank}</strong></td>
              <td><code>{item.dossierCode}</code></td>
              <td>
                <Link to={item.detailPath} style={{ fontWeight: 700 }}>
                  {item.name}
                </Link>
              </td>
              <td><strong>{item.startingPrice}元/{item.billingUnit}</strong></td>
              <td>{item.routeType}</td>
              <td>{item.protocol}</td>
              <td>
                <CouponCopyButton code={item.couponCode} compact />
              </td>
              <td style={{ fontSize: '12px', color: 'var(--color-ink-secondary)' }}>
                <div>{item.verificationStatus}</div>
                <div style={{ color: 'var(--color-warn)' }}>商业合作建档</div>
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
