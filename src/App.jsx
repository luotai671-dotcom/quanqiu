import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import {
  STATIC_ROUTES,
  BrandDetailPage,
  ArticleDetailPage,
  ResearchArticlePage,
  AiToolDetailPage,
  NetworkToolDetailPage
} from './routes/routeConfig';

export function App() {
  return (
    <Routes>
      {STATIC_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      <Route path="/services/:id" element={<BrandDetailPage />} />
      <Route path="/services/:id/" element={<BrandDetailPage />} />
      <Route path="/research/:slug" element={<ResearchArticlePage />} />
      <Route path="/articles/:slug" element={<ArticleDetailPage />} />
      <Route path="/tools/ai/:slug" element={<AiToolDetailPage />} />
      <Route path="/tools/network/:slug" element={<NetworkToolDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
