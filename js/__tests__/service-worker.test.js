const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadServiceWorker() {
  const handlers = {};
  const cache = {
    add: jest.fn(() => Promise.resolve()),
    put: jest.fn(),
  };
  const caches = {
    open: jest.fn(() => Promise.resolve(cache)),
    match: jest.fn(),
    keys: jest.fn(() => Promise.resolve([])),
    delete: jest.fn(() => Promise.resolve(true)),
  };
  const clients = {
    claim: jest.fn(() => Promise.resolve()),
    matchAll: jest.fn(() => Promise.resolve([])),
    openWindow: jest.fn(),
  };
  const fetch = jest.fn();
  const self = {
    addEventListener: jest.fn((type, handler) => {
      handlers[type] = handler;
    }),
    clients,
    location: { origin: 'https://course.test' },
    registration: { showNotification: jest.fn() },
    skipWaiting: jest.fn(),
  };
  class MockResponse {
    constructor(body, options = {}) {
      this.body = body;
      this.status = options.status || 200;
      this.ok = this.status >= 200 && this.status < 300;
      this.headers = options.headers || {};
    }

    clone() {
      return this;
    }
  }
  const logger = { warn: jest.fn(), error: jest.fn() };
  const context = vm.createContext({
    self,
    clients,
    caches,
    fetch,
    URL,
    Response: MockResponse,
    console: logger,
    location: self.location,
  });
  const source = fs.readFileSync(path.join(__dirname, '..', 'service-worker.js'), 'utf8');
  vm.runInContext(source, context, { filename: 'service-worker.js' });

  return { context, handlers, cache, caches, clients, fetch, logger };
}

describe('service worker review fixes', () => {
  test('install caches each critical asset even when one cache request fails', async () => {
    const { handlers, cache, caches, logger } = loadServiceWorker();
    cache.add.mockImplementation((asset) => (
      asset === '/index.html' ? Promise.reject(new Error('missing')) : Promise.resolve()
    ));
    const waitUntil = jest.fn();

    handlers.install({ waitUntil });
    await waitUntil.mock.calls[0][0];

    expect(caches.open).toHaveBeenCalledWith('nullandvoid-v1.0.18');
    expect(cache.add).toHaveBeenCalledWith('/css/redesign.css');
    expect(cache.add).toHaveBeenCalledWith('/verify.html');
    expect(cache.add).toHaveBeenCalledWith('/data/mobile-labs.js');
    expect(cache.add).toHaveBeenCalledWith('/books/');
    expect(cache.add).toHaveBeenCalledWith('/images/apple-touch-icon.svg');
    expect(cache.add).toHaveBeenCalledWith('/images/icon-96x96.svg');
    expect(logger.warn).toHaveBeenCalledWith('[SW] Could not cache', '/index.html', expect.any(Error));
  });

  test('cache-first uses a saved response when the requested URL has a query string', async () => {
    const { context, caches } = loadServiceWorker();
    const cachedResponse = { ok: true };
    caches.match
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(cachedResponse);
    const request = {
      url: 'https://course.test/css/styles.css?v=2',
      mode: 'cors',
      method: 'GET',
      headers: { get: () => '' },
    };

    await expect(context.cacheFirst(request)).resolves.toBe(cachedResponse);
    expect(caches.match).toHaveBeenNthCalledWith(2, request, { ignoreSearch: true });
  });

  test('offline page uses the cached translation and escapes its text', async () => {
    const { context, caches, fetch } = loadServiceWorker();
    caches.match.mockResolvedValue({
      ok: true,
      json: async () => ({
        offline: {
          title: 'Offline <title>',
          heading: 'No <network>',
          message: 'Keep learning & testing.',
          cta: 'Go <home>',
          lang: 'en',
        },
      }),
    });

    const response = await context.createOfflinePageResponse();

    expect(caches.match).toHaveBeenCalledWith('/data/translations-pt.json');
    expect(fetch).not.toHaveBeenCalled();
    expect(response.status).toBe(503);
    expect(response.body).toContain('Offline &lt;title&gt;');
    expect(response.body).toContain('No &lt;network&gt;');
    expect(response.body).toContain('Keep learning &amp; testing.');
    expect(response.body).toContain('Go &lt;home&gt;');
  });
});
