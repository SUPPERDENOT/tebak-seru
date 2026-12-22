const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

function buatHandlerFetch({ fetchImpl, cachedResponse }) {
  const handlers = {};
  const responseError = { type: 'error-response' };
  const context = {
    self: {
      addEventListener(type, handler) {
        handlers[type] = handler;
      },
    },
    caches: {
      match: async () => cachedResponse,
    },
    fetch: fetchImpl,
    Response: {
      error: () => responseError,
    },
  };

  vm.runInNewContext(sw, context);
  return { handler: handlers.fetch, responseError };
}

async function jalankanFetch(handler, request = { url: 'https://example.test/app.js' }) {
  let responsePromise;
  handler({
    request,
    respondWith(promise) {
      responsePromise = promise;
    },
  });
  return responsePromise;
}

test('fallback Service Worker memakai respons cache saat jaringan gagal', async () => {
  const cached = { status: 200, body: 'cached' };
  const { handler } = buatHandlerFetch({
    fetchImpl: async () => {
      throw new Error('network unavailable');
    },
    cachedResponse: cached,
  });

  assert.equal(await jalankanFetch(handler), cached);
});

test('fallback Service Worker mengembalikan Response.error saat cache kosong', async () => {
  const { handler, responseError } = buatHandlerFetch({
    fetchImpl: async () => {
      throw new Error('network unavailable');
    },
    cachedResponse: undefined,
  });

  assert.equal(await jalankanFetch(handler), responseError);
});

test('fallback Service Worker meneruskan respons jaringan saat tersedia', async () => {
  const networkResponse = { status: 200, body: 'network' };
  const { handler } = buatHandlerFetch({
    fetchImpl: async () => networkResponse,
    cachedResponse: undefined,
  });

  assert.equal(await jalankanFetch(handler), networkResponse);
});
