import React from 'react';
import { HomePage } from '../pages/HomePage';
import { BrandsDirectoryPage } from '../pages/BrandsDirectoryPage';
import { BrandDetailPage } from '../pages/BrandDetailPage';
import { RecommendationsPage } from '../pages/RecommendationsPage';
import { RankingsPage } from '../pages/RankingsPage';
import { PriceComparisonPage } from '../pages/PriceComparisonPage';
import { DecisionCenterPage } from '../pages/DecisionCenterPage';
import { ReviewsIndexPage } from '../pages/ReviewsIndexPage';
import { MarketTopicPage } from '../pages/MarketTopicPage';
import { ClientGuidePage } from '../pages/ClientGuidePage';
import { ToolsDirectoryPage } from '../pages/ToolsDirectoryPage';
import { AiToolDetailPage } from '../pages/AiToolDetailPage';
import { NetworkToolDetailPage } from '../pages/NetworkToolDetailPage';
import { ArticlesIndexPage } from '../pages/ArticlesIndexPage';
import { ArticleDetailPage } from '../pages/ArticleDetailPage';
import { ResearchArticlePage } from '../pages/ResearchArticlePage';
import { DocPage } from '../pages/DocPage';

import site from '../data/site.json';
import services from '../data/services.json';
import topicsData from '../data/topics.json';
import guidesData from '../data/guides.json';
import toolsData from '../data/tools.json';
import docsData from '../data/docs.json';
import { REGULAR_ARTICLES, RESEARCH_20_ARTICLES, AI_TOOL_GUIDES, NETWORK_TOOL_GUIDES } from '../utils/content';
import { formatPageTitle } from '../utils/seo';

export const STATIC_ROUTES = [
  // SEC-01 研究所首页
  { path: '/', element: <HomePage /> },
  { path: '/issue-observation', element: <MarketTopicPage topicSlug="issue-observation" /> },
  { path: '/recommended-archives', element: <RecommendationsPage variant="archives" /> },
  { path: '/database', element: <BrandsDirectoryPage mode="database" /> },
  { path: '/decision-center', element: <DecisionCenterPage /> },

  // SEC-02 品牌与市场研究
  { path: '/brands', element: <BrandsDirectoryPage mode="archive" /> },
  { path: '/reviews', element: <ReviewsIndexPage /> },
  { path: '/routing-comparison', element: <MarketTopicPage topicSlug="routing-comparison" /> },
  { path: '/price-watch', element: <PriceComparisonPage variant="watch" /> },
  { path: '/deals-archive', element: <MarketTopicPage topicSlug="deals-archive" /> },
  { path: '/usage-guides', element: <MarketTopicPage topicSlug="usage-guides" /> },

  // SEC-03 线路技术实验室
  { path: '/lab/iepl', element: <MarketTopicPage topicSlug="lab-iepl" /> },
  { path: '/lab/iplc', element: <MarketTopicPage topicSlug="lab-iplc" /> },
  { path: '/lab/vless-reality', element: <MarketTopicPage topicSlug="lab-vless-reality" /> },
  { path: '/lab/dedicated-relay', element: <MarketTopicPage topicSlug="lab-dedicated-relay" /> },
  { path: '/lab/latency-analysis', element: <MarketTopicPage topicSlug="lab-latency-analysis" /> },
  { path: '/lab/stability', element: <MarketTopicPage topicSlug="lab-stability" /> },
  { path: '/lab/dns-routing', element: <MarketTopicPage topicSlug="lab-dns-routing" /> },
  { path: '/lab/troubleshooting', element: <MarketTopicPage topicSlug="lab-troubleshooting" /> },

  // SEC-04 市场专题
  { path: '/topics/recommendations', element: <RecommendationsPage variant="topic" /> },
  { path: '/topics/rankings', element: <RankingsPage /> },
  { path: '/topics/budget', element: <MarketTopicPage topicSlug="topic-budget" /> },
  { path: '/topics/one-yuan', element: <MarketTopicPage topicSlug="topic-one-yuan" /> },
  { path: '/topics/one-cent', element: <MarketTopicPage topicSlug="topic-one-cent" /> },
  { path: '/topics/free', element: <MarketTopicPage topicSlug="topic-free" /> },
  { path: '/topics/2027-outlook', element: <MarketTopicPage topicSlug="topic-2027-outlook" /> },
  { path: '/topics/plan-comparison', element: <PriceComparisonPage variant="topic" /> },

  // SEC-05 客户端与数字工具
  { path: '/guides/windows', element: <ClientGuidePage platformSlug="windows" /> },
  { path: '/guides/macos', element: <ClientGuidePage platformSlug="macos" /> },
  { path: '/guides/linux', element: <ClientGuidePage platformSlug="linux" /> },
  { path: '/guides/ios', element: <ClientGuidePage platformSlug="ios" /> },
  { path: '/guides/android', element: <ClientGuidePage platformSlug="android" /> },
  { path: '/guides/ipados', element: <ClientGuidePage platformSlug="ipados" /> },
  { path: '/tools/ai-directory', element: <ToolsDirectoryPage mode="ai" /> },
  { path: '/tools/network-utilities', element: <ToolsDirectoryPage mode="network" /> },

  // SEC-06 研究资料
  { path: '/articles', element: <ArticlesIndexPage /> },
  { path: '/hot-searches', element: <DocPage docKey="hot-searches" /> },
  { path: '/faq', element: <DocPage docKey="faq" /> },
  { path: '/docs/network-knowledge', element: <DocPage docKey="network-knowledge" /> },
  { path: '/about', element: <DocPage docKey="about" /> },
  { path: '/standards', element: <DocPage docKey="standards" /> },
  { path: '/disclosure', element: <DocPage docKey="disclosure" /> },
  { path: '/privacy', element: <DocPage docKey="privacy" /> },
  { path: '/disclaimer', element: <DocPage docKey="disclaimer" /> },
  { path: '/contact', element: <DocPage docKey="contact" /> }
];

export function getAllStaticRoutes() {
  const serviceRoutes = services.map((s) => `/services/${s.id}/`);
  const articleRoutes = REGULAR_ARTICLES.map((a) => `/articles/${a.slug}`);
  const researchRoutes = RESEARCH_20_ARTICLES.map((a) => `/research/${a.slug}`);
  const aiToolRoutes = AI_TOOL_GUIDES.map((t) => `/tools/ai/${t.slug}`);
  const networkToolRoutes = NETWORK_TOOL_GUIDES.map((t) => `/tools/network/${t.slug}`);
  return [
    ...STATIC_ROUTES.map((r) => r.path),
    ...serviceRoutes,
    ...articleRoutes,
    ...researchRoutes,
    ...aiToolRoutes,
    ...networkToolRoutes
  ];
}

const STATIC_META_MAP = {
  '/': {
    title: `${site.brandName} · ${site.englishName}｜机场服务档案与线路技术研究`,
    description: site.description
  },
  '/recommended-archives': {
    title: formatPageTitle('品牌推荐档案｜按预算与线路架构分组的服务档案库'),
    description: '按低门槛 IEPL 起步、主流 IEPL 与 IPLC 专线对比分组呈现的客观品牌推荐档案。'
  },
  '/database': {
    title: formatPageTitle('机场服务数据库｜23家服务参数表与实时筛选索引'),
    description: '支持按线路架构、起步价格带与优惠码条件筛选横向比对的 23 家机场服务核心参数数据库。'
  },
  '/decision-center': {
    title: formatPageTitle('选购决策中心｜按月度预算、线路架构与优惠信息筛选'),
    description: '全球机场研究所交互式选购决策中心：根据预算、线路架构与优惠信息匹配服务档案。'
  },
  '/brands': {
    title: formatPageTitle('23家品牌档案｜全球机场研究所独立建档目录'),
    description: '全球机场研究所收录的 23 家机场服务完整档案卡片，统一呈现起步价格、线路架构与优惠码。'
  },
  '/reviews': {
    title: formatPageTitle('品牌独立评测｜23家服务已核验参数与待核实边界记录'),
    description: '汇总全球机场研究所对 23 家机场服务的独立建档简评、已知优势及待核实局限性。'
  },
  '/price-watch': {
    title: formatPageTitle('套餐价格观察｜23家服务价格梯度与入门单价分析'),
    description: '全面对比 23 家建档机场的起步月费（8元–30元/月）、线路架构与参考优惠码。'
  },
  '/topics/recommendations': {
    title: formatPageTitle('机场推荐专题｜2026–2027 按预算与线路架构客观推荐指南'),
    description: '基于客观展示标准按起步价格带与线路架构分组呈现建档服务与商业合作披露。'
  },
  '/topics/rankings': {
    title: formatPageTitle('机场排行榜｜23家服务档案公开参数与独立比较榜单'),
    description: '公开五项评测权重与核验状态的独立对比榜单，无人工锁定排位宣称。'
  },
  '/topics/plan-comparison': {
    title: formatPageTitle('机场套餐比较｜23家服务月付起步价、线路架构与优惠码对照表'),
    description: '横向对比全站 23 家服务月付起步价格、线路类型、协议及参考优惠码。'
  },
  '/tools/ai-directory': {
    title: formatPageTitle(toolsData.aiDirectory.title),
    description: toolsData.aiDirectory.description
  },
  '/tools/network-utilities': {
    title: formatPageTitle(toolsData.networkUtilities.title),
    description: toolsData.networkUtilities.description
  },
  '/articles': {
    title: formatPageTitle('最新研究文章｜70篇核心问题、技术解析与客户端配置长文'),
    description: '全球机场研究所全部原创技术研究文章索引与实证测试报告。'
  }
};

export function getRouteMetadata(routePath) {
  if (STATIC_META_MAP[routePath]) {
    return { ...STATIC_META_MAP[routePath], type: 'webpage', breadcrumb: [{ name: '研究所首页', url: '/' }] };
  }

  const topic = topicsData.topics.find((t) => t.path === routePath);
  if (topic) {
    return {
      title: formatPageTitle(topic.title),
      description: topic.description,
      type: 'webpage',
      faqs: topic.faqs,
      breadcrumb: [{ name: '研究所首页', url: '/' }, { name: topic.title.split('｜')[0], url: topic.path }]
    };
  }

  const guide = guidesData.platforms.find((p) => p.path === routePath);
  if (guide) {
    return {
      title: formatPageTitle(guide.title),
      description: guide.description,
      type: 'webpage',
      faqs: guide.faq,
      breadcrumb: [
        { name: '研究所首页', url: '/' },
        { name: `${guide.osName} 教程`, url: guide.path }
      ]
    };
  }

  const doc = Object.values(docsData).find((d) => d.path === routePath);
  if (doc) {
    return {
      title: formatPageTitle(doc.title),
      description: doc.description,
      type: 'webpage',
      faqs: doc.qaList,
      breadcrumb: [{ name: '研究所首页', url: '/' }, { name: doc.title.split('｜')[0], url: doc.path }]
    };
  }

  if (routePath.startsWith('/services/')) {
    const id = routePath.replace(/^\/services\/|\/+$/g, '');
    const service = services.find((s) => s.id === id);
    if (service) {
      return {
        title: formatPageTitle(`${service.name} (${service.dossierCode}) 品牌档案、套餐价格与线路分析`),
        description: `${service.name}客观研究档案：起步价 ${service.startingPrice}元/${service.billingUnit}，线路架构 ${service.routeType}，协议支持 ${service.protocol}，优惠码 ${service.couponCode}。`,
        type: 'article',
        publishedAt: service.lastVerifiedAt,
        faqs: service.faqs,
        breadcrumb: [
          { name: '研究所首页', url: '/' },
          { name: '23家品牌档案', url: '/brands' },
          { name: service.name, url: service.detailPath }
        ]
      };
    }
  }

  if (routePath.startsWith('/research/')) {
    const slug = routePath.replace('/research/', '');
    const article = RESEARCH_20_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: article.seoTitle || formatPageTitle(article.title),
        description: article.metaDescription || article.summary,
        type: 'article',
        publishedAt: article.publishedAt,
        faqs: article.faqs,
        breadcrumb: [
          { name: '研究所首页', url: '/' },
          { name: '核心研究问题', url: '/#core-research-questions' },
          { name: `${article.questionCode} · ${article.title}`, url: article.url }
        ]
      };
    }
  }

  if (routePath.startsWith('/articles/')) {
    const slug = routePath.replace('/articles/', '');
    const article = REGULAR_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: formatPageTitle(article.title),
        description: article.metaDescription || article.summary,
        type: 'article',
        publishedAt: article.publishedAt,
        faqs: article.faqs,
        breadcrumb: [
          { name: '研究所首页', url: '/' },
          { name: '最新研究文章', url: '/articles' },
          { name: article.title, url: `/articles/${article.slug}` }
        ]
      };
    }
  }

  if (routePath.startsWith('/tools/ai/')) {
    const slug = routePath.replace('/tools/ai/', '');
    const aiGuide = AI_TOOL_GUIDES.find((t) => t.slug === slug);
    if (aiGuide) {
      return {
        title: formatPageTitle(aiGuide.title),
        description: aiGuide.metaDescription,
        type: 'article',
        publishedAt: aiGuide.publishedAt,
        faqs: aiGuide.faqs,
        breadcrumb: [
          { name: '研究所首页', url: '/' },
          { name: 'AI工具大全', url: '/tools/ai-directory' },
          { name: aiGuide.name, url: `/tools/ai/${aiGuide.slug}` }
        ]
      };
    }
  }

  if (routePath.startsWith('/tools/network/')) {
    const slug = routePath.replace('/tools/network/', '');
    const netGuide = NETWORK_TOOL_GUIDES.find((t) => t.slug === slug);
    if (netGuide) {
      return {
        title: formatPageTitle(netGuide.title),
        description: netGuide.metaDescription,
        type: 'article',
        publishedAt: netGuide.publishedAt,
        faqs: netGuide.faqs,
        breadcrumb: [
          { name: '研究所首页', url: '/' },
          { name: '网络工具大全', url: '/tools/network-utilities' },
          { name: netGuide.name, url: `/tools/network/${netGuide.slug}` }
        ]
      };
    }
  }

  return { ...STATIC_META_MAP['/'], type: 'webpage', breadcrumb: [{ name: '研究所首页', url: '/' }] };
}

export { BrandDetailPage, ArticleDetailPage, ResearchArticlePage, AiToolDetailPage, NetworkToolDetailPage };
