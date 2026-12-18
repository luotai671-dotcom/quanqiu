import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SidebarNav } from '../components/SidebarNav';
import { TopHeader } from '../components/TopHeader';
import { RightRail } from '../components/RightRail';
import { Footer } from '../components/Footer';
import { BrandLogo } from '../components/BrandLogo';
import { NavIcon } from '../components/Icons';

export function InstituteLayout({ children, tocItems = [], railModules = [] }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Close drawer on Escape key
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <div className="gai-mobile-bar">
        <BrandLogo variant="sidebar" compact />
        <button
          type="button"
          className="gai-menu-trigger"
          aria-expanded={drawerOpen}
          aria-label="打开导航菜单"
          onClick={() => setDrawerOpen(true)}
        >
          <NavIcon name="menu" size={16} />
          <span>导航目录</span>
        </button>
      </div>

      <div className="gai-shell">
        <SidebarNav isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

        <div className="gai-center-wrap">
          <TopHeader />
          <main className="gai-main" id="main-content">
            {children}
          </main>
          <Footer />
        </div>

        <RightRail tocItems={tocItems} railModules={railModules} />
      </div>
    </>
  );
}
