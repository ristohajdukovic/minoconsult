import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function renderPage({ path, copyrightYear }) {
  return renderToString(React.createElement(App, {
    initialPath: path,
    copyrightYear,
  }));
}
