import React from 'react';
import { CouponCopyButton } from './CouponCopyButton';
import { BuyButton } from './BuyButton';

export function ServiceDetailSummaryCard({ service }) {
  return (
    <section className="gai-section" aria-label="品牌核心参数摘要">
      <div className="gai-section-head">
        <h2>{service.name} · 核心参数摘要卡</h2>
        <span className="gai-price-pill">
          {service.startingPrice}元/{service.billingUnit}起
        </span>
      </div>

      <div className="gai-table-wrap">
        <table className="gai-table">
          <tbody>
            <tr>
              <th style={{ width: '150px' }}>品牌名称</th>
              <td><strong>{service.name}</strong></td>
              <th style={{ width: '150px' }}>档案编号</th>
              <td><code>{service.dossierCode}</code></td>
            </tr>
            <tr>
              <th>线路架构</th>
              <td>{service.routeType}</td>
              <th>协议支持</th>
              <td>{service.protocol}（其他协议支持情况：待核实）</td>
            </tr>
            <tr>
              <th>起步定价</th>
              <td>{service.startingPrice} 元 / {service.billingUnit}（完整高阶档位：待核实）</td>
              <th>优惠码</th>
              <td><CouponCopyButton code={service.couponCode} compact /></td>
            </tr>
            <tr>
              <th>适用场景</th>
              <td>{service.useCases.join(' · ')}</td>
              <th>核验状态</th>
              <td>{service.verificationStatus}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ fontSize: '12.5px', color: 'var(--color-ink-secondary)' }}>
          {service.disclosureNote}
        </span>
        <div className="gai-btn-row">
          <BuyButton officialUrl={service.officialUrl} brandName={service.name} label="官方购买" size="md" />
          <BuyButton
            officialUrl={service.officialUrl}
            brandName={service.name}
            label="访问品牌官网"
            variant="petrol"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}
