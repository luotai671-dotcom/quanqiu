import React from 'react';
import { Link } from 'react-router-dom';
import site from '../data/site.json';
import docs from '../data/docs.json';

export function RightRail({ tocItems = [], railModules = [] }) {
  const hotTags = docs['hot-searches'].tags.slice(0, 8);

  return (
    <aside className="gai-right-rail" aria-label="研究辅助信息栏">
      {tocItems.length > 0 && (
        <section className="gai-rail-card" aria-label="本页章节目录">
          <h3 className="gai-rail-title">
            <span>本页导览</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-ink-muted)' }}>
              TOC
            </span>
          </h3>
          <ul className="gai-toc-list">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {railModules.map((mod) => (
        <section key={mod.title} className="gai-rail-card" aria-label={mod.title}>
          <h3 className="gai-rail-title">
            <span>{mod.title}</span>
            {mod.badge && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-ink-muted)' }}>
                {mod.badge}
              </span>
            )}
          </h3>
          <ul className="gai-toc-list">
            {mod.items.map((item) => (
              <li key={item.to}>
                {item.to.startsWith('#') ? (
                  <a href={item.to}>{item.label}</a>
                ) : (
                  <Link to={item.to}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="gai-rail-card gai-rail-card--dark" aria-label="研究所档案概况">
        <h3 className="gai-rail-title">
          <span>档案库概况</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px' }}>GAI-DB</span>
        </h3>
        <div style={{ display: 'grid', gap: '8px', fontSize: '12.5px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px' }}>
            <span style={{ color: 'var(--color-glacier-muted)' }}>收录服务档案</span>
            <strong style={{ color: 'var(--color-champagne-light)' }}>23 家（全核验）</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px' }}>
            <span style={{ color: 'var(--color-glacier-muted)' }}>月付起步区间</span>
            <strong style={{ color: 'var(--color-champagne-light)' }}>8元 – 30元 / 月</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px' }}>
            <span style={{ color: 'var(--color-glacier-muted)' }}>技术实验专题</span>
            <strong style={{ color: 'var(--color-champagne-light)' }}>8 项深度研究</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--color-glacier-muted)' }}>最近复核日期</span>
            <strong style={{ color: 'var(--color-amber)' }}>{site.lastUpdated}</strong>
          </div>
        </div>
        <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
          <Link to="/database" className="gai-btn gai-btn--amber gai-btn--sm" style={{ flex: 1 }}>
            进入数据库
          </Link>
          <Link to="/decision-center" className="gai-btn gai-btn--ghost gai-btn--sm" style={{ flex: 1 }}>
            选型匹配
          </Link>
        </div>
      </section>

      <section className="gai-rail-card" aria-label="快速研究索引">
        <h3 className="gai-rail-title">
          <span>热门检索专题</span>
          <Link to="/hot-searches" style={{ fontSize: '11px', fontWeight: 500 }}>
            全部 →
          </Link>
        </h3>
        <div className="gai-tag-cloud">
          {hotTags.map((tag) => (
            <Link key={tag.to} to={tag.to} className="gai-tag">
              {tag.term}
            </Link>
          ))}
        </div>
      </section>

      <section className="gai-rail-card" aria-label="独立性与披露声明">
        <h3 className="gai-rail-title">
          <span>客观展示准则</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--color-amber)' }}>
            RULE-04
          </span>
        </h3>
        <p style={{ fontSize: '12.5px', color: 'var(--color-ink-secondary)', marginBottom: '10px' }}>
          {site.disclosureSummary}
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Link to="/standards" style={{ fontSize: '12px', fontWeight: 600 }}>
            评测标准 →
          </Link>
          <Link to="/disclosure" style={{ fontSize: '12px', fontWeight: 600 }}>
            商业合作声明 →
          </Link>
        </div>
      </section>
    </aside>
  );
}
