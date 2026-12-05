// Offline support: registers the service worker (only in the built app) and handles updates.
// - When the app opens and a new version is already downloaded, it switches to it at once.
// - When a new version arrives while the app is in use, a message offers "Update".
import { toast } from './ui/dom';

export function setupOffline(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  // Ask the browser not to clear saved progress (archive, settings) when space runs low.
  void navigator.storage?.persist?.().catch(() => {});

  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // The first install takes control without a reload; later versions reload once to use the new code.
    if (!hadController || reloading) return;
    reloading = true;
    location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      const startedAt = Date.now();

      const offer = (worker: ServiceWorker) => {
        if (!hadController) return; // first visit: nothing to update yet
        // Right after opening, switching is invisible; later, let the user choose the moment.
        if (Date.now() - startedAt < 4000) worker.postMessage('skip-waiting');
        else toast('A new version is ready', { label: 'Update', run: () => worker.postMessage('skip-waiting') }, 20000);
      };

      if (reg.waiting) offer(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) offer(worker);
        });
      });

      // An installed app can stay open for days: look for updates whenever it comes back to the front.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void reg.update().catch(() => {});
      });
    } catch {
      /* offline support is optional; the app works without it */
    }
  });
}
