import React, { useState } from 'react';

export function CouponCopyButton({ code, compact = false }) {
  const [copied, setCopied] = useState(false);

  if (!code || code === '未提供') {
    return (
      <span className="gai-badge" style={{ color: 'var(--color-ink-muted)' }}>
        优惠码：未提供
      </span>
    );
  }

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const input = document.createElement('input');
        input.value = code;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <span className="gai-coupon-wrap">
      <code className="gai-coupon-code">{code}</code>
      <button
        type="button"
        onClick={handleCopy}
        className={`gai-btn gai-btn--outline ${compact ? 'gai-btn--sm' : ''}`}
        aria-label={`复制优惠码 ${code}`}
      >
        {copied ? '已复制' : '复制优惠码'}
      </button>
    </span>
  );
}
