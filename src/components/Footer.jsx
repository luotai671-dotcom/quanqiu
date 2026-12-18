import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import site from '../data/site.json';

export function Footer() {
  return (
    <footer className="gai-footer" role="contentinfo" aria-label="全站页脚导航与机构信息">
      <div className="gai-footer-inner">
        <div className="gai-footer-grid">
          <div className="gai-footer-brand">
            <div className="gai-footer-logo">
              <BrandLogo variant="footer" />
            </div>
            <div className="gai-footer-brand-meta">
              <div className="gai-footer-brand-name">{site.brandName}</div>
              <div className="gai-footer-brand-en">{site.englishName}</div>
            </div>
            <p className="gai-footer-desc">
              独立运营的跨境网络服务资料馆与路线技术研究平台，全站 23 家建档品牌采用统一核验字段与客观展示准则，商业推广关系均明确披露。
            </p>
            <p className="gai-footer-focus">
              <strong>研究方向：</strong>
              涵盖 23 家机场档案、IEPL/IPLC 专线与 VLESS/Reality 协议分析、套餐价格梯度观察、网络诊断工具及全平台客户端配置教程。
            </p>
            <Link to="/" className="gai-footer-domain">
              {site.domain}
            </Link>
          </div>

          <div className="gai-footer-col">
            <h4>研究与机场档案</h4>
            <ul className="gai-footer-links">
              <li><Link to="/about">研究所介绍</Link></li>
              <li><Link to="/brands">机场品牌档案</Link></li>
              <li><Link to="/topics/recommendations">机场推荐与评测</Link></li>
              <li><Link to="/price-watch">机场价格观察</Link></li>
              <li><Link to="/lab/iepl">线路技术研究</Link></li>
              <li><Link to="/articles">最新文章</Link></li>
            </ul>
          </div>

          <div className="gai-footer-col">
            <h4>技术与知识库</h4>
            <ul className="gai-footer-links">
              <li><Link to="/routing-comparison">IEPL与IPLC技术</Link></li>
              <li><Link to="/lab/vless-reality">VLESS与Reality</Link></li>
              <li><Link to="/lab/dns-routing">DNS与网络诊断</Link></li>
              <li><Link to="/tools/network-utilities">网络测速工具</Link></li>
              <li><Link to="/tools/ai-directory">AI工具研究</Link></li>
              <li><Link to="/guides/windows">全平台客户端教程</Link></li>
            </ul>
          </div>

          <div className="gai-footer-col">
            <h4>规范与服务</h4>
            <ul className="gai-footer-links">
              <li><Link to="/standards">评测标准</Link></li>
              <li><Link to="/disclosure">商业合作声明</Link></li>
              <li><Link to="/privacy">隐私政策</Link></li>
              <li><Link to="/disclaimer">免责声明</Link></li>
              <li><Link to="/contact">联系方式</Link></li>
            </ul>
          </div>
        </div>

        <div className="gai-footer-bottom">
          <span>
            © 2026 <strong>{site.brandName}</strong> ({site.englishName}) · {site.domain}
          </span>
          <span>
            最近核验：<strong>{site.lastUpdated}</strong> · 联络邮箱：{site.contactEmail} · 商业合作均作客观披露
          </span>
        </div>
      </div>
    </footer>
  );
}
