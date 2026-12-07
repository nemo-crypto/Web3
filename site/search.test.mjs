import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const valid = [{ path: 'wallet.html', title: '钱包', stage: '基础', content: '钱包基础' }];

function page(t, responses, configure = () => {}) {
  const dom = new JSDOM(`<body data-base="/Web3"><button data-open-search>搜索</button>
    <dialog id="search-dialog" data-index="/Web3/assets/search-index-v1.json">
    <input id="search-input" value="钱包"><ul id="search-results"></ul><p id="search-status"></p><button id="search-retry" hidden>重试搜索</button></dialog>`,
    { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const dialog = window.document.querySelector('dialog');
  const requests = [];
  dialog.showModal = () => { dialog.open = true; };
  window.fetch = async (url, options) => {
    requests.push(url);
    const response = responses.shift();
    return typeof response === 'function' ? response(options) : response;
  };
  configure(window);
  window.eval(source);
  return {
    requests,
    retryButton: window.document.getElementById('search-retry'),
    status: () => window.document.getElementById('search-status').textContent,
    async open(close = true) {
      window.document.querySelector('button').click();
      await new Promise(resolve => setImmediate(resolve));
      if (close) dialog.open = false;
      return window.document.querySelector('#search-status').textContent;
    },
    result() {
      return window.document.querySelector('#search-results a')?.getAttribute('href');
    },
  };
}

test('search falls back from a malformed versioned index', async t => {
  const app = page(t, [Response.json({ error: 'invalid' }), Response.json(valid)]);
  assert.equal(await app.open(), '找到 1 条结果');
  assert.equal(app.result(), '/Web3/wallet.html');
  assert.deepEqual(app.requests, ['/Web3/assets/search-index-v1.json', '/Web3/assets/search-index.json']);
});

test('opening search again retries after both indexes fail', async t => {
  const app = page(t, [Response.json([null]), new Response('', { status: 503 }), Response.json(valid)]);
  assert.match(await app.open(), /暂时无法加载/);
  assert.equal(await app.open(), '找到 1 条结果');
  assert.equal(app.result(), '/Web3/wallet.html');
});


test('retry recovers search without closing the dialog or losing the query', async t => {
  const app = page(t, [Response.json([null]), new Response('', { status: 503 }), Response.json(valid)]);
  assert.match(await app.open(false), /暂时无法加载/);
  assert.equal(app.retryButton.hidden, false);

  app.retryButton.click();
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(app.retryButton.closest('dialog').open, true);
  assert.equal(app.retryButton.hidden, true);
  assert.equal(app.status(), '找到 1 条结果');
  assert.equal(app.result(), '/Web3/wallet.html');
});

test('a second failed attempt keeps retry available and a rapid click shares the request', async t => {
  const unavailable = () => new Response('', { status: 503 });
  const app = page(t, [
    unavailable(), unavailable(),
    unavailable(), unavailable(),
    Response.json(valid),
  ]);
  await app.open(false);

  app.retryButton.click();
  app.retryButton.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.requests.length, 4);
  assert.equal(app.retryButton.hidden, false);
  assert.match(app.status(), /暂时无法加载/);

  app.retryButton.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.requests.length, 5);
  assert.equal(app.retryButton.hidden, true);
  assert.equal(app.result(), '/Web3/wallet.html');
});


test('a stalled search index is canceled and search falls back to the stable index', async t => {
  let expire;
  let signal;
  const stalled = options => {
    signal = options.signal;
    return new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    });
  };
  const app = page(t, [stalled, Response.json(valid)], window => {
    window.setTimeout = callback => {
      expire = callback;
      return 1;
    };
  });
  assert.equal(await app.open(false), '正在载入搜索索引…');
  assert.equal(signal.aborted, false);

  expire();
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(signal.aborted, true);
  assert.deepEqual(app.requests, ['/Web3/assets/search-index-v1.json', '/Web3/assets/search-index.json']);
  assert.equal(app.result(), '/Web3/wallet.html');
});

test('search recovers after both indexes time out', async t => {
  const timeouts = [];
  const signals = [];
  const stalled = ({ signal }) => {
    signals.push(signal);
    return new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    });
  };
  const app = page(t, [stalled, stalled, Response.json(valid)], window => {
    window.setTimeout = callback => timeouts.push(callback);
  });
  await app.open(false);

  for (let attempt = 0; attempt < 2; attempt++) {
    assert.equal(signals[attempt].aborted, false);
    timeouts[attempt]();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(signals[attempt].aborted, true);
  }

  assert.match(app.status(), /暂时无法加载/);
  assert.equal(app.retryButton.hidden, false);
  app.retryButton.click();
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(app.requests.length, 3);
  assert.equal(app.retryButton.hidden, true);
  assert.equal(app.result(), '/Web3/wallet.html');
});

test('search waits for composition to finish and keeps arrow keys in the input', async t => {
  const app = page(t, [Response.json(valid)]);
  assert.equal(await app.open(false), '找到 1 条结果');
  const input = app.retryButton.closest('dialog').querySelector('#search-input');
  const { CompositionEvent, InputEvent, KeyboardEvent } = input.ownerDocument.defaultView;

  input.dispatchEvent(new CompositionEvent('compositionstart'));
  input.value = 'qian';
  input.dispatchEvent(new InputEvent('input', { isComposing: true }));
  assert.equal(app.result(), '/Web3/wallet.html');
  const arrow = new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true });
  input.dispatchEvent(arrow);
  assert.equal(arrow.defaultPrevented, false);

  input.value = '跨链';
  input.dispatchEvent(new CompositionEvent('compositionend'));
  assert.equal(app.result(), undefined);
  assert.match(app.status(), /没有找到结果/);
});


test('arrow keys move between search results and back to the search field', async t => {
  const app = page(t, [Response.json([
    ...valid,
    { path: 'keys.html', title: '钱包密钥', stage: '基础', content: '钱包密钥' },
  ])]);
  assert.equal(await app.open(false), '找到 2 条结果');
  const dialog = app.retryButton.closest('dialog');
  const input = dialog.querySelector('#search-input');
  const [first, second] = dialog.querySelectorAll('#search-results a');
  const doc = dialog.ownerDocument;
  const press = (target, key) => target.dispatchEvent(
    new doc.defaultView.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
  );
  assert.equal(doc.activeElement, input);
  press(input, 'ArrowDown');
  assert.equal(doc.activeElement, first);
  press(first, 'ArrowDown');
  assert.equal(doc.activeElement, second);
  press(second, 'ArrowUp');
  assert.equal(doc.activeElement, first);
  press(first, 'ArrowUp');
  assert.equal(doc.activeElement, input);
});
