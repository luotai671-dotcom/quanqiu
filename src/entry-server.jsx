import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { getAllStaticRoutes, getRouteMetadata } from './routes/routeConfig';

export function render(url) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  const meta = getRouteMetadata(url);
  return { html, meta };
}

export { getAllStaticRoutes };
