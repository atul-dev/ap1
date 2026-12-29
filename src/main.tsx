import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { installTrustedTypesPolicy } from './security/trustedTypes';
import './index.css';

installTrustedTypesPolicy();

// GitHub Pages cannot send X-Frame-Options or CSP frame-ancestors (the latter is
// ignored in <meta>), so refuse to run inside a frame to prevent clickjacking.
let framed = true;
try {
  framed = window.top !== window.self;
} catch {
  framed = true;
}

if (framed) {
  const p = document.createElement('p');
  const a = document.createElement('a');
  a.href = location.href;
  a.target = '_top';
  a.rel = 'noopener noreferrer';
  a.textContent = 'Open the Garhwali and Nepali courses in its own window';
  p.append(a);
  document.getElementById('root')!.replaceChildren(p);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  // Cache the app shell and all course content for offline use.
  registerSW({ immediate: true });
}
