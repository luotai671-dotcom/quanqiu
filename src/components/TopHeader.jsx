import React from 'react';
import { Link } from 'react-router-dom';
import site from '../data/site.json';

export function TopHeader() {
  return (
    <header className="gai-top-header">
      <div className="gai-header-status">
        <span className="gai-status-dot" aria-hidden="true" />
        <span>
          <strong>{site.brandName}</strong>
          {' · '}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--color-ink-muted)' }}>
            {site.englishName}
          </span>
          {' · 观测周期：'}
          <span>{site.archiveVersion}</span>
        </span>
      </div>
      <div className="gai-header-actions">
        <Link to="/brands" className="gai-btn gai-btn--outline gai-btn--sm">
          23家品牌档案
        </Link>
        <Link to="/topics/rankings" className="gai-btn gai-btn--outline gai-btn--sm">
          独立量化排行
        </Link>
        <Link to="/decision-center" className="gai-btn gai-btn--petrol gai-btn--sm">
          选购决策中心
        </Link>
      </div>
    </header>
  );
}
