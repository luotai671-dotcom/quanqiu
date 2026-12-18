import baseArticles from '../data/articles.json';
import commercialArticles from '../data/articles-commercial.json';
import techArticles from '../data/articles-tech.json';
import guideArticles from '../data/articles-guides.json';
import aiToolGuides from '../data/ai-tools-articles.json';
import networkToolGuides from '../data/network-tools-articles.json';

export const RESEARCH_20_ARTICLES = baseArticles.filter((a) => Boolean(a.questionCode));
export const LEGACY_MONOGRAPHS = baseArticles.filter((a) => !a.questionCode);

export const REGULAR_ARTICLES = [
  ...commercialArticles,
  ...techArticles,
  ...guideArticles,
  ...LEGACY_MONOGRAPHS
];

export const ALL_ARTICLES = [...RESEARCH_20_ARTICLES, ...REGULAR_ARTICLES];

export const COMMERCIAL_ARTICLES = commercialArticles;
export const TECH_LIBRARY_ARTICLES = [...techArticles, ...guideArticles];
export const AI_TOOL_GUIDES = aiToolGuides;
export const NETWORK_TOOL_GUIDES = networkToolGuides;

export function getArticleUrl(article) {
  return article?.url || `/articles/${article?.slug}`;
}

export function getArticleBySlug(slug) {
  return REGULAR_ARTICLES.find((a) => a.slug === slug);
}

export function getResearchArticleBySlug(slug) {
  return RESEARCH_20_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByTopicHub(hubPath) {
  return ALL_ARTICLES.filter((a) => a.topicHub === hubPath);
}

export function getAiToolGuideBySlug(slug) {
  return AI_TOOL_GUIDES.find((t) => t.slug === slug);
}

export function getNetworkToolGuideBySlug(slug) {
  return NETWORK_TOOL_GUIDES.find((t) => t.slug === slug);
}
