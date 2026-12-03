import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const valid = [{ path: 'wallet.html', title: '钱包', stage: '基础', content: '钱包基础' }];

function page(t, responses) {
  const dom = new JSDOM(`<body data-base="/Web3"><button data-open-search>搜索</button>
    <dialog id="search-dialog" data-index="/Web3/assets/search-index-v1.json">
    <input id="search-input" value="钱包"><ul id="search-results"></ul><p id="search-status"></p></dialog>`,
    { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const dialog = window.document.querySelector('dialog');
  const requests = [];
  dialog.showModal = () => { dialog.open = true; };
  window.fetch = async url => {
    requests.push(url);
    return responses.shift();
  };
  window.eval(source);
  return {
    requests,
    async open() {
      window.document.querySelector('button').click();
      await new Promise(resolve => setImmediate(resolve));
      dialog.open = false;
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
