import React from 'react';

export function BuyButton({
  officialUrl,
  brandName,
  label = '官方购买',
  variant = 'amber',
  size = 'sm'
}) {
  const variantClass =
    variant === 'petrol'
      ? 'gai-btn--petrol'
      : variant === 'outline'
        ? 'gai-btn--outline'
        : 'gai-btn--amber';
  const sizeClass = size === 'sm' ? 'gai-btn--sm' : '';

  return (
    <a
      href={officialUrl}
      rel="noopener noreferrer nofollow"
      className={`gai-btn ${variantClass} ${sizeClass}`.trim()}
      aria-label={`${label} - ${brandName}`}
    >
      {label}
    </a>
  );
}
