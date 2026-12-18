import React from 'react';
import { Link } from 'react-router-dom';
import { InstituteLayout } from '../layouts/InstituteLayout';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPageTitle } from '../utils/seo';
import { getArticlesByTopicHub } from '../utils/content';
import guides from '../data/guides.json';

export function ClientGuidePage({ platformSlug }) {
  const guide = guides.platforms.find((p) => p.slug === platformSlug) || guides.platforms[0];
  const otherPlatforms = guides.platforms.filter((p) => p.slug !== guide.slug);
  const dedicatedTutorials = getArticlesByTopicHub(guide.path);

  const tocItems = [
    ...(guide.overview ? [{ id: 'platform-overview', label: '栏目导读与系统特征' }] : []),
    { id: 'dedicated-tutorials', label: '本系统独立深入教程' },
    { id: 'recommended-clients', label: '主流客户端内核选型' },
    { id: 'setup-steps', label: '四步标准化配置流程' },
    { id: 'platform-tips', label: '维护注意与排障问答' }
  ];

  return (
    <InstituteLayout tocItems={tocItems}>
      <SeoHead title={formatPageTitle(guide.title)} description={guide.description} path={guide.path} />
      <Breadcrumbs items={[{ label: '客户端与数字工具' }, { label: `${guide.osName} 教程` }]} />

      <header className="gai-page-header">
        <span className="gai-eyebrow gai-eyebrow--light">CLIENT MANUAL · {guide.osName}</span>
        <h1>{guide.title}</h1>
        <p className="gai-page-lead">{guide.description}</p>
      </header>

      {guide.overview && (
        <section id="platform-overview" className="gai-section gai-article-body">
          <h2>{guide.osName} 网络机制与客户端部署导读</h2>
          {Array.isArray(guide.overview) ? (
            guide.overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)
          ) : (
            <p style={{ marginBottom: 0 }}>{guide.overview}</p>
          )}
        </section>
      )}

      {dedicatedTutorials.length > 0 && (
        <section id="dedicated-tutorials" className="gai-section">
          <div className="gai-section-head">
            <h2>{guide.osName} 独立深入教程文章（{dedicatedTutorials.length} 篇）</h2>
          </div>
          <div className="gai-cards-grid">
            {dedicatedTutorials.map((art) => (
              <article
                key={art.slug}
                style={{
                  border: '1px solid var(--color-glacier-border)',
                  borderLeft: '3px solid var(--color-amber)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '14px',
                  background: 'var(--color-glacier-tint)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-muted)' }}>
                  {art.publishedAt} · {art.readingMinutes} 分钟阅读
                </div>
                <h3 style={{ fontSize: '15.5px', margin: 0 }}>
                  <Link to={`/articles/${art.slug}`}>{art.title}</Link>
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--color-ink-secondary)', margin: 0 }}>
                  {art.summary}
                </p>
                <div style={{ marginTop: 'auto' }}>
                  <Link to={`/articles/${art.slug}`} className="gai-btn gai-btn--petrol gai-btn--sm">
                    阅读独立教程 →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section id="recommended-clients" className="gai-section">
        <div className="gai-section-head">
          <h2>{guide.osName} 推荐客户端选型对比</h2>
        </div>
        <div className="gai-table-wrap">
          <table className="gai-table">
            <thead>
              <tr>
                <th>客户端名称</th>
                <th>底层内核</th>
                <th>授权方式</th>
                <th>核心适用特征</th>
              </tr>
            </thead>
            <tbody>
              {guide.recommendedClients.map((client) => (
                <tr key={client.name}>
                  <td><strong>{client.name}</strong></td>
                  <td><code>{client.kernel}</code></td>
                  <td>{client.license}</td>
                  <td>{client.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="setup-steps" className="gai-section">
        <div className="gai-section-head">
          <h2>标准化安装与导入配置步骤</h2>
        </div>
        <div style={{ display: 'grid', gap: '12px' }}>
          {guide.steps.map((s) => (
            <div
              key={s.step}
              style={{
                border: '1px solid var(--color-glacier-border)',
                borderLeft: '3px solid var(--color-amber)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px 14px',
                background: 'var(--color-glacier-tint)'
              }}
            >
              <h3 style={{ fontSize: '15.5px', marginBottom: '6px', color: 'var(--color-petrol)' }}>{s.step}</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-ink-secondary)' }}>{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="platform-tips" className="gai-section">
        <div className="gai-section-head">
          <h2>常见注意事项与系统排查</h2>
          <Link to="/lab/troubleshooting" style={{ fontSize: '12.5px' }}>
            进入完整网络故障排查 →
          </Link>
        </div>
        <ul style={{ margin: '0 0 16px', paddingLeft: '18px', fontSize: '14px' }}>
          {guide.tips.map((tip) => (
            <li key={tip} style={{ marginBottom: '6px' }}>{tip}</li>
          ))}
        </ul>
        <div style={{ display: 'grid', gap: '10px' }}>
          {guide.faq.map((item) => (
            <div key={item.q} style={{ background: 'var(--color-glacier-tint)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-glacier-border)' }}>
              <h3 style={{ fontSize: '14.5px', margin: '0 0 4px', color: 'var(--color-graphite)' }}>Q：{item.q}</h3>
              <span style={{ fontSize: '13.5px', color: 'var(--color-ink-secondary)' }}>A：{item.a}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="gai-section">
        <div className="gai-section-head">
          <h2>其他操作系统客户端教程</h2>
        </div>
        <div className="gai-btn-row">
          {otherPlatforms.map((p) => (
            <Link key={p.slug} to={p.path} className="gai-btn gai-btn--outline gai-btn--sm">
              {p.osName} 教程
            </Link>
          ))}
        </div>
      </section>
    </InstituteLayout>
  );
}
