import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import navigation from '../data/navigation.json';
import { BrandLogo } from './BrandLogo';
import { NavIcon } from './Icons';

export function SidebarNav({ isOpen, onClose }) {
  const { pathname } = useLocation();
  const [openGroups, setOpenGroups] = useState(() => {
    const initial = {};
    navigation.groups.forEach((group) => {
      const hasActive = group.items.some((item) => item.path === pathname);
      initial[group.id] = group.defaultOpen || hasActive;
    });
    return initial;
  });

  useEffect(() => {
    setOpenGroups((prev) => {
      const next = { ...prev };
      navigation.groups.forEach((group) => {
        if (group.items.some((item) => item.path === pathname)) {
          next[group.id] = true;
        }
      });
      return next;
    });
  }, [pathname]);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div
        className={`gai-drawer-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`gai-sidebar ${isOpen ? 'is-open' : ''}`}
        aria-label="主导航栏"
      >
        <div className="gai-sidebar-brand">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <BrandLogo variant="sidebar" />
            <button
              type="button"
              className="gai-sidebar-close"
              onClick={onClose}
              aria-label="关闭导航菜单"
            >
              <NavIcon name="close" size={16} />
            </button>
          </div>
          <div className="gai-sidebar-meta">
            <span>GAI ARCHIVE · 23 RECORDS</span>
            <span style={{ color: 'var(--color-amber)' }}>2026-Q4</span>
          </div>
        </div>

        <nav className="gai-nav-groups" aria-label="六大研究栏目">
          {navigation.groups.map((group) => {
            const expanded = Boolean(openGroups[group.id]);
            return (
              <div key={group.id} className="gai-nav-group">
                <button
                  type="button"
                  className="gai-nav-group-btn"
                  aria-expanded={expanded}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="gai-nav-group-title">
                    <NavIcon name={group.icon} size={14} />
                    <span>{group.title}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <span className="gai-nav-code">{group.code}</span>
                    <span
                      style={{
                        display: 'inline-flex',
                        transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                        transition: 'transform 0.15s ease'
                      }}
                    >
                      <NavIcon name="chevron" size={13} />
                    </span>
                  </span>
                </button>

                {expanded && (
                  <ul className="gai-nav-list">
                    {group.items.map((item) => {
                      const active =
                        pathname === item.path ||
                        (item.path === '/brands' && pathname.startsWith('/services/')) ||
                        (item.path === '/articles' &&
                          (pathname.startsWith('/articles/') || pathname.startsWith('/research/')));
                      return (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            className={`gai-nav-link ${active ? 'is-active' : ''}`}
                            aria-current={active ? 'page' : undefined}
                            onClick={onClose}
                          >
                            <NavIcon name={item.icon} size={13} />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
