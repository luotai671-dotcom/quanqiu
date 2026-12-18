import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';

const rootEl = document.getElementById('root');
const hasPreRenderedHtml =
  rootEl.innerHTML.trim().length > 0 && !rootEl.innerHTML.includes('<!--app-html-->');

if (hasPreRenderedHtml) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}
