import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

/* PWA: service worker + install prompt.
 * BASE_URL selalu diakhiri '/', jadi path SW benar di root maupun
 * subpath GitHub Pages (/skdprep/). Hanya di production agar dev
 * tidak tertahan cache. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    __skdprepInstallPrompt?: BeforeInstallPromptEvent;
  }
}

if (import.meta.env.PROD) {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    window.__skdprepInstallPrompt = event as BeforeInstallPromptEvent;
    window.dispatchEvent(new CustomEvent('skdprep:installable'));
  });

  window.addEventListener('appinstalled', () => {
    window.__skdprepInstallPrompt = undefined;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
        /* PWA opsional: kegagalan registrasi tidak boleh mengganggu app. */
      });
    });
  }
}
