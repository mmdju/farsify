import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Renders the page to HTML for the build; the browser hydrates it. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

/* the build script reads the document metadata from the compiled bundle */
export { SITE_META } from '@/content/site';
