import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
const copyrightYear = Number(root.dataset.copyrightYear) || new Date().getFullYear();
const app = (
  <React.StrictMode>
    <App copyrightYear={copyrightYear} />
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
