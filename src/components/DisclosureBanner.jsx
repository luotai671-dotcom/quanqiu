import React from 'react';
import { Link } from 'react-router-dom';

export function DisclosureBanner({ compact = false }) {
  return (
    <div className="gai-disclosure" role="note" aria-label="客观展示与商业披露说明">
      <span className="gai-badge gai-badge--code" style={{ flexShrink: 0 }}>
        客观准则
      </span>
      <div>
        <span>
          本站所有 23 家服务档案均统一展示套餐价格、线路架构、协议支持及已核实的优缺点，不设置任何固定排位或席位标签。
          {!compact && ' 部分建档品牌含站内合作入口，均已标注合作披露并保留独立参数复核。'}
        </span>{' '}
        <Link to="/standards" style={{ fontWeight: 600 }}>
          查看评测标准
        </Link>
        {' · '}
        <Link to="/disclosure" style={{ fontWeight: 600 }}>
          商业合作声明
        </Link>
      </div>
    </div>
  );
}
