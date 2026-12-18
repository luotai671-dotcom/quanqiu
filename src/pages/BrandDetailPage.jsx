import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisclosureBanner } from '../components/DisclosureBanner';
import { ServiceDetailSummaryCard } from '../components/ServiceDetailSummaryCard';
import { CouponCopyButton } from '../components/CouponCopyButton';
import { BuyButton } from '../components/BuyButton';
import { RelatedServices } from '../components/RelatedServices';
import { formatPageTitle } from '../utils/seo';
import services from '../data/services.json';
import { ALL_ARTICLES as articles, getArticleUrl } from '../utils/content';

export function BrandDetailPage() {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <InstituteLayout>
        <SeoHead title={formatPageTitle('未找到指定品牌档案')} path="/brands" />
        <Breadcrumbs items={[{ label: '23家品牌档案', to: '/brands' }, { label: '档案未找到' }]} />
        <div className="gai-section">
          <h1>未找到对应的服务档案</h1>
          <p>请返回 23 家品牌档案总览页选择有效服务编号。</p>
          <Link to="/brands" className="gai-btn gai-btn--petrol">
            返回 23 家品牌档案
          </Link>
        </div>
      </InstituteLayout>
    );
  }

  const matchedArticles = (service.relatedArticles || [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);

  const tocItems = [
    { id: 'sec-intro', label: '1. 品牌介绍' },
    { id: 'sec-plans', label: '2. 套餐及价格' },
    { id: 'sec-coupon', label: '3. 优惠码' },
    { id: 'sec-route', label: '4. 线路架构' },
    { id: 'sec-protocol', label: '5. 协议支持' },
    { id: 'sec-clients', label: '6. 客户端兼容性' },
    { id: 'sec-usecases', label: '7. 适用场景' },
    { id: 'sec-notes', label: '8. 购买注意事项' },
    { id: 'sec-pros-limits', label: '9. 已知优势与限制' },
    { id: 'sec-articles', label: '10. 相关文章' },
    { id: 'sec-faq', label: '11. 常见问题 FAQ' }
  ];

  const routeLabPath =
    service.routeCategory === 'IPLC'
      ? '/lab/iplc'
      : service.routeCategory === 'IEPL'
        ? '/lab/iepl'
        : '/routing-comparison';

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead
        title={formatPageTitle(`${service.name} (${service.dossierCode}) 品牌档案、套餐价格与线路分析`)}
        description={`${service.name}客观研究档案：起步价 ${service.startingPrice}元/${service.billingUnit}，线路架构 ${service.routeType}，协议支持 ${service.protocol}，优惠码 ${service.couponCode}。`}
        path={service.detailPath}
      />

      <Breadcrumbs
        items={[
          { label: '23家品牌档案', to: '/brands' },
          { label: `${service.dossierCode} · ${service.name}` }
        ]}
      />

      <header className="gai-page-header">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="gai-badge gai-badge--code">{service.dossierCode}</span>
          <span className="gai-badge gai-badge--petrol">{service.routeType}</span>
          <span className="gai-badge gai-badge--partner">商业合作建档</span>
          <span className="gai-badge">{service.verificationStatus}</span>
        </div>
        <h1>{service.name} 机场评测与独立服务档案（{service.dossierCode}）</h1>
        <p className="gai-page-lead">{service.description}</p>
      </header>

      <DisclosureBanner compact />

      <ServiceDetailSummaryCard service={service} />

      <section id="sec-intro" className="gai-section gai-article-body">
        <h2>1. {service.name} 品牌介绍与建档评测概览</h2>
        <p>
          <strong>{service.name}</strong>（档案编号 <code>{service.dossierCode}</code>，站内序位 #{service.displayRank}）已录入全球机场研究所 23 家服务档案库。{service.description}
        </p>
        <p>
          关于该品牌的官网入口访问、套餐价格体系、节点分布详情、流媒体解锁与退款政策等未获原始披露的细化规格，本所均诚实标注为“待核实”，不作主观夸大或虚构测速参数。以下评测依据最近核验日期：{service.lastVerifiedAt}，点击页面官方购买或查看套餐入口均经由站内服务端 302 路由直接跳转。
        </p>
      </section>

      <section id="sec-plans" className="gai-section gai-article-body">
        <div className="gai-section-head">
          <h2>2. 套餐及价格</h2>
          <Link to="/price-watch" className="gai-btn gai-btn--outline gai-btn--sm">
            全站价格对比表 →
          </Link>
        </div>
        <div className="gai-metrics-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <div className="gai-metric-box">
            <div className="gai-metric-label">已核验起步价格</div>
            <div className="gai-metric-value">{service.startingPrice} 元 / {service.billingUnit}</div>
            <div className="gai-metric-note">以官网实时结算页为准</div>
          </div>
          <div className="gai-metric-box">
            <div className="gai-metric-label">完整周期套餐与流量配额</div>
            <div className="gai-metric-value" style={{ fontSize: '16px' }}>待核实</div>
            <div className="gai-metric-note">季付/年付/不限时档位待官网页面核对</div>
          </div>
          <div className="gai-metric-box">
            <div className="gai-metric-label">同时在线设备数与节点倍率</div>
            <div className="gai-metric-value" style={{ fontSize: '16px' }}>待核实</div>
            <div className="gai-metric-note">购买前请在控制台查看具体条款</div>
          </div>
        </div>
        <div className="gai-btn-row">
          <BuyButton officialUrl={service.officialUrl} brandName={service.name} label="查看套餐" variant="petrol" size="md" />
        </div>
      </section>

      <section id="sec-coupon" className="gai-section">
        <div className="gai-section-head">
          <h2>3. 优惠码与折扣信息</h2>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
          {service.couponCode === '未提供'
            ? '当前建档原始资料中未登记优惠码，购买时可直接对比官网周期原价或留意官方站内活动公告。'
            : `已核验参考优惠码如下，复制后可在官网结账页面输入验证适用的周期与实际减免金额：`}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          <CouponCopyButton code={service.couponCode} />
          <BuyButton officialUrl={service.officialUrl} brandName={service.name} label="官方购买" size="md" />
        </div>
      </section>

      <section id="sec-route" className="gai-section gai-article-body">
        <div className="gai-section-head">
          <h2>4. 线路架构与节点分布（线路类型核验）</h2>
          <Link to={routeLabPath} className="gai-btn gai-btn--outline gai-btn--sm">
            查阅对应线路技术研究 →
          </Link>
        </div>
        <p>
          <strong>已核验线路类型：</strong><code>{service.routeType}</code>。具体国家与地区节点分布数量及单个入口运营商明细：<strong>待核实</strong>（请在官网控制台查看实时节点列表）。
        </p>
        <p>
          {service.routeType === '未提供'
            ? '该服务底层跨境传输路径（IEPL / IPLC / BGP 中转 / 公网直连）在原始资料中未予标注，目前状态为待核实，建议先通过月付体验确认本地网络路由表现。'
            : `关于 ${service.routeType} 在国内三网入口调度、跨区抖动控制与公网拥塞规避方面的工程机制，可参阅本所「线路技术实验室」对应专题报告；其分地区具体 POP 城市与实测 RTT 方差当前标记为待核实。`}
        </p>
      </section>

      <section id="sec-protocol" className="gai-section gai-article-body">
        <div className="gai-section-head">
          <h2>5. 协议支持</h2>
          <Link to="/lab/vless-reality" className="gai-btn gai-btn--outline gai-btn--sm">
            VLESS 技术解析 →
          </Link>
        </div>
        <p>
          <strong>已核验核心协议：</strong><code>{service.protocol}</code>（其他协议如 Trojan / Shadowsocks / Hysteria2 是否并行下发：待核实）。
        </p>
        <p>
          VLESS 属于新一代轻量级无冗余加密传输协议，配合现代客户端的 TLS 指纹与分流规则能够兼顾传输效率与环境适应度。
        </p>
      </section>

      <section id="sec-clients" className="gai-section">
        <div className="gai-section-head">
          <h2>6. 客户端兼容性（基于已核验 {service.protocol} 协议）</h2>
        </div>
        <div className="gai-table-wrap">
          <table className="gai-table">
            <thead>
              <tr>
                <th>操作系统</th>
                <th>推荐支持 {service.protocol} 的客户端</th>
                <th>教程入口</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Windows</td>
                <td>Clash Verge Rev (Mihomo) / v2rayN</td>
                <td><Link to="/guides/windows">Windows 教程 →</Link></td>
              </tr>
              <tr>
                <td>macOS</td>
                <td>Clash Verge Rev / Stash / Surge</td>
                <td><Link to="/guides/macos">macOS 教程 →</Link></td>
              </tr>
              <tr>
                <td>Linux</td>
                <td>mihomo CLI / sing-box / Clash Verge Rev</td>
                <td><Link to="/guides/linux">Linux 教程 →</Link></td>
              </tr>
              <tr>
                <td>iOS</td>
                <td>Shadowrocket / Stash / Quantumult X</td>
                <td><Link to="/guides/ios">iOS 教程 →</Link></td>
              </tr>
              <tr>
                <td>Android</td>
                <td>Clash Meta for Android / v2rayNG / NekoBox</td>
                <td><Link to="/guides/android">Android 教程 →</Link></td>
              </tr>
              <tr>
                <td>iPadOS</td>
                <td>Stash for iPad / Shadowrocket</td>
                <td><Link to="/guides/ipados">iPadOS 教程 →</Link></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sec-usecases" className="gai-section">
        <div className="gai-section-head">
          <h2>7. 适用场景</h2>
        </div>
        <div className="gai-tag-cloud" style={{ marginBottom: '10px' }}>
          {service.useCases.map((u) => (
            <span key={u} className="gai-badge gai-badge--petrol">{u}</span>
          ))}
        </div>
        <p style={{ fontSize: '14px', color: 'var(--color-ink-secondary)', marginBottom: 0 }}>
          以上场景归类依据其已核验起步价（{service.startingPrice}元/{service.billingUnit}）、{service.routeType} 线路标记及 {service.protocol} 协议兼容性整理；具体高阶流媒体解锁或特定区域 AI 访问权限请以官网实际节点列表为准（当前标记为待核实）。
        </p>
      </section>

      <section id="sec-notes" className="gai-section">
        <div className="gai-section-head">
          <h2>8. 购买注意事项与退款政策核验</h2>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)', marginBottom: '10px' }}>
          <strong>官网入口与退款政策说明：</strong>点击站内“官方购买”或“查看套餐”按钮可通过服务端 HTTP 302 前往 {service.name} 官网入口。关于{service.name} 的具体退款政策、工单响应时长与封号边界目前均标注为<strong>待核实</strong>，初次试用建议先评估月付档位后再决定长周期方案，也可在下方浏览同类替代方案对比。
        </p>
        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px', display: 'grid', gap: '6px' }}>
          {service.purchaseNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section id="sec-pros-limits" className="gai-section">
        <div className="gai-section-head">
          <h2>9. 已知优势与限制（含待核实项）</h2>
        </div>
        <div className="gai-pros-cons">
          <div>
            <strong style={{ color: 'var(--color-ok)' }}>已知优势</strong>
            <ul>
              {service.pros.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong style={{ color: 'var(--color-warn)' }}>限制与待核实边界</strong>
            <ul>
              {service.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="sec-articles" className="gai-section">
        <div className="gai-section-head">
          <h2>10. 品牌专题规划与相关技术文章</h2>
          <Link to="/articles" className="gai-btn gai-btn--outline gai-btn--sm">
            全部研究文章 →
          </Link>
        </div>
        {service.plannedTopics && service.plannedTopics.length > 0 && (
          <div style={{ marginBottom: '14px', background: 'var(--color-glacier-tint)', padding: '12px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-glacier-border)' }}>
            <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--color-petrol)' }}>
              {service.name} 独立研究主题索引（5 项专项跟踪）
            </strong>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px', display: 'grid', gap: '4px' }}>
              {service.plannedTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="gai-cards-grid">
          {matchedArticles.map((art) => (
            <article
              key={art.slug}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                background: 'var(--color-glacier-tint)'
              }}
            >
              <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)', marginBottom: '4px' }}>
                {art.publishedAt} · {art.category}
              </div>
              <h3 style={{ fontSize: '15px', marginBottom: '4px' }}>
                <Link to={getArticleUrl(art)}>{art.title}</Link>
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                {art.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="sec-faq" className="gai-section">
        <div className="gai-section-head">
          <h2>11. 常见问题 FAQ</h2>
        </div>
        <div style={{ display: 'grid', gap: '10px' }}>
          {service.faqs.map((faq) => (
            <div
              key={faq.q}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px 14px',
                background: 'var(--color-glacier-tint)'
              }}
            >
              <h3 style={{ fontSize: '14.5px', margin: '0 0 4px', color: 'var(--color-petrol)' }}>
                Q：{faq.q}
              </h3>
              <span style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)' }}>
                A：{faq.a}
              </span>
            </div>
          ))}
        </div>
      </section>

      <RelatedServices currentService={service} allServices={services} />
    </InstituteLayout>
  );
}
