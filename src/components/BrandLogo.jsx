import React from 'react';
import { Link } from 'react-router-dom';

export function BrandLogo({ variant = 'sidebar', compact = false }) {
  if (variant === 'footer') {
    return (
      <Link to="/" aria-label="全球机场研究所首页">
        <img
          src="/assets/logo-footer.svg"
          alt="全球机场研究所 GLOBAL AIRPORT INSTITUTE"
          width="300"
          height="60"
        />
      </Link>
    );
  }

  return (
    <Link to="/" className="gai-sidebar-brand-link" aria-label="全球机场研究所首页">
      <img
        src="/assets/logo-mark.svg"
        alt="全球机场研究所标识"
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
      />
      <div>
        <div style={{ fontWeight: 700, fontSize: compact ? '14px' : '15.5px', lineHeight: 1.2, letterSpacing: '0.03em' }}>
          全球机场研究所
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: compact ? '9px' : '9.5px',
            color: 'var(--color-champagne)',
            letterSpacing: '0.1em',
            marginTop: '2px'
          }}
        >
          GLOBAL AIRPORT INSTITUTE
        </div>
      </div>
    </Link>
  );
}
