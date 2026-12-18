import React from 'react';
import { Link } from 'react-router-dom';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav className="gai-breadcrumbs" aria-label="面包屑导航">
      <Link to="/">研究所首页</Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <span aria-hidden="true">/</span>
            {isLast || !item.to ? (
              <span style={{ color: 'var(--color-ink)' }}>{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
