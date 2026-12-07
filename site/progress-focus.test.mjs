import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

test('the progress button stays focusable and ignores repeated activation while saving', async t => {
  const { window } = new JSDOM(`<body data-base="/Web3">
    <article data-lesson="course/02-wallets/01-wallet-types.md"></article>
    <div class="completion"><p>进度保存在当前浏览器。</p><button data-complete>标记为已学</button></div>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());

  let release;
  let requests = 0;
  const lockAvailable = new Promise(resolve => { release = resolve; });
  Object.defineProperty(window.navigator, 'locks', {
    value: {
      async request(_name, callback) {
        requests++;
        await lockAvailable;
        callback();
      },
    },
  });
  window.eval(source);

  const { document } = window;
  const button = document.querySelector('[data-complete]');
  button.focus();
  button.click();
  button.click();

  assert.equal(button.disabled, false);
  assert.equal(button.getAttribute('aria-disabled'), 'true');
  assert.equal(document.activeElement, button);
  assert.equal(requests, 1);

  release();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(button.hasAttribute('aria-disabled'), false);
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(document.activeElement, button);

  button.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests, 2);
  assert.equal(button.getAttribute('aria-pressed'), 'false');
});
