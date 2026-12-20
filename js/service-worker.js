/**
 * Service Worker for Null and Void QA Course
 * Provides offline support and caching strategy
 * 
 * @global self
 * @global clients
 */

const CACHE_VERSION = "v1.0.18";
const CACHE_NAME = `nullandvoid-${CACHE_VERSION}`;
const RUNTIME_CACHE = `nullandvoid-runtime-${CACHE_VERSION}`;

const NETWORK_FIRST_ASSETS = [
  "/js/i18n.js",
  "/js/icons.js",
  "/js/auth.js",
  "/data/translations-en.js"
];

function isNetworkFirstAsset(request) {
  const url = new URL(request.url);
  return NETWORK_FIRST_ASSETS.includes(url.pathname)
    || url.pathname.startsWith("/data/")
    || url.pathname.startsWith("/js/");
}

function shouldServeOfflinePage(request) {
  return request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html');
}

async function createOfflinePageResponse() {
  let texts = null;
  try {
    // This runs while offline, so read the copy saved at install time first.
    const res = (await caches.match('/data/translations-pt.json')) || (await fetch('/data/translations-pt.json'));
    if (res && res.ok) {
      const json = await res.json();
      // expected shape: { offline: { title, heading, message, cta, lang } }
      if (json && json.offline) texts = json.offline;
    }
  } catch (e) {
    // ignore fetch errors and fall back to built-in defaults
  }

  const t = Object.assign(
    {
      title: 'Null and Void - Offline',
      heading: 'Você está offline',
      message: 'O conteúdo não está disponível no momento, mas você ainda pode retornar à página inicial.',
      cta: 'Voltar para a home',
      lang: 'pt-BR',
    },
    texts || {},
  );

  return new Response(
    `<!DOCTYPE html>
      <html lang="${t.lang}">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>${escapeHtml(t.title)}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: system-ui, sans-serif; background: #0b1120; color: #f8fafc; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 2rem; }
            .container { text-align: center; max-width: 520px; }
            .icon { font-size: 4rem; margin-bottom: 1rem; }
            a { color: #38bdf8; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="icon">📡</div>
            <h1>${escapeHtml(t.heading)}</h1>
            <p>${escapeHtml(t.message)}</p>
            <p><a href="/">${escapeHtml(t.cta)}</a></p>
          </div>
        </body>
      </html>`,
    {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    },
  );
}

// Minimal HTML-escape helper for insertion into the offline page
function escapeHtml(s) {
  if (!s) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Assets to cache on install: everything index.html and verify.html load from
// this site, so the course opens without a connection after the first visit.
const CRITICAL_ASSETS = [
  "/",
  "/index.html",
  "/verify.html",
  "/manifest.json",
  "/css/styles.css",
  "/css/redesign.css",
  "/books/",
  "/images/favicon.svg",
  "/images/apple-touch-icon.svg",
  "/images/icon-192x192.svg",
  "/images/icon-96x96.svg",
  "/images/icon-512x512.svg",
  "/certificate/render.js",
  "/js/utils.js",
  "/js/app-storage.js",
  "/js/app-i18n.js",
  "/js/app-navigation.js",
  "/js/app-bootstrap.js",
  "/js/view-helpers.js",
  "/js/lesson-renderers.js",
  "/js/lesson-content.js",
  "/js/icons.js",
  "/js/certificates.js",
  "/js/i18n.js",
  "/js/auth.js",
  "/js/app-ui.js",
  "/js/app-settings.js",
  "/js/app-achievements.js",
  "/js/app-content.js",
  "/js/app-search.js",
  "/js/app-bookmarks.js",
  "/js/app-home.js",
  "/js/app-track.js",
  "/js/app-tracks.js",
  "/js/app.js",
  "/js/app-init.js",
  "/js/app-lesson.js",
  "/js/app-dashboard.js",
  "/data/tracks.js",
  "/data/translations-en.js",
  "/data/translations-pt.json",
  "/data/nav-items.js",
  "/data/lesson-enrichment.js",
  "/data/quizzes.js",
  "/data/lesson-quizzes.js",
  "/data/checklists.js",
  "/data/labs.js",
  "/data/achievements.js",
  "/data/glossary.js",
  "/data/performance-track.js",
  "/data/daily-challenges.js",
  "/data/mentorship.js",
  "/data/mobile-labs.js",
  "/data/cert-secret.js",
];


// Install: cache critical assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // One file at a time: a single missing file must not leave the cache empty.
      Promise.all(
        CRITICAL_ASSETS.map((asset) =>
          cache.add(asset).catch((err) => {
            console.warn("[SW] Could not cache", asset, err);
          })
        )
      )
    )
  );
});

// Activate: clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((cacheNames) => Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            return caches.delete(cacheName);
          }
        })
      )),
      self.clients.claim(),
    ])
  );
});

// Fetch: implement caching strategy
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests. POST, PUT and other methods should bypass the cache.
  if (request.method !== "GET") {
    return;
  }

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Skip chrome extensions and other non-http(s) requests
  if (!request.url.startsWith("http")) {
    return;
  }

  // Keep app scripts fresh so an older cache cannot override the initial view.
  if (isNetworkFirstAsset(request)) {
    event.respondWith(networkFirst(request));
  } else if (
    request.url.includes("/css/") ||
    request.url.includes("/js/") ||
    request.url.includes("/data/") ||
    request.url.endsWith(".js") ||
    request.url.endsWith(".css")
  ) {
    // Cache first for static assets
    event.respondWith(cacheFirst(request));
  } else {
    // Network first for HTML and dynamic content
    event.respondWith(networkFirst(request));
  }
});

/**
 * Cache first strategy: try cache, fall back to network
 */
async function cacheFirst(request) {
  try {
    const cached = (await caches.match(request)) || (await caches.match(request, { ignoreSearch: true }));
    if (cached) {
      return cached;
    }

    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    // Cache successful responses
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, response.clone());

    return response;
  } catch (error) {
    console.warn("[SW] Cache first failed:", error);
    if (shouldServeOfflinePage(request)) {
      return createOfflinePageResponse();
    }

    return new Response("Offline - asset not available", {
      status: 503,
      statusText: "Service Unavailable"
    });
  }
}

/**
 * Network first strategy: try network, fall back to cache
 */
async function networkFirst(request) {
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    // Cache successful responses
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, response.clone());

    return response;
  } catch (error) {
    console.warn("[SW] Network request failed:", error);
    const cached = (await caches.match(request)) || (await caches.match(request, { ignoreSearch: true }));
    if (cached) {
      return cached;
    }

    if (shouldServeOfflinePage(request)) {
      return createOfflinePageResponse();
    }

    return new Response("Offline - asset not available", {
      status: 503,
      statusText: "Service Unavailable"
    });
  }
}

// Handle messages from clients (for push notifications later)
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// Push notifications support (future)
self.addEventListener("push", (event) => {
  const title = "Null and Void";
  const options = {
    body: event.data ? event.data.text() : "Conteúdo novo disponível",
    icon: "/images/icon-192x192.svg",
    badge: "/images/icon-96x96.svg"
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// Handle notification clicks
/* global clients */
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      // Check if app is already open
      for (const client of clientList) {
        // client.url is absolute, so compare it with this site's address.
        if (new URL(client.url).origin === self.location.origin && "focus" in client) {
          return client.focus();
        }
      }
      // Otherwise open it
      if (clients.openWindow) {
        return clients.openWindow("/");
      }
    })
  );
});
