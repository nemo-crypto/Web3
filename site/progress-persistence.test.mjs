import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

test('the progress warning clears when saving works again', t => {
  const { window } = new JSDOM(`<body data-base="/Web3">
    <article data-lesson="course/02-wallets/01-wallet-types.md"></article>
    <div class="completion"><p>进度保存在当前浏览器。</p><button data-complete>标记为已学</button></div>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());
  const button = window.document.querySelector('[data-complete]');
  const message = window.document.querySelector('.completion p');
  const key = 'web3-course:progress:v1';
  const store = window.Storage.prototype;
  const setItem = store.setItem;
  let unavailable = true;
  store.setItem = function (name, value) {
    if (unavailable && name === key) throw new window.DOMException('Storage unavailable', 'QuotaExceededError');
    setItem.call(this, name, value);
  };

  window.eval(source);
  button.click();
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(message.getAttribute('role'), 'status');
  assert.match(message.textContent, /无法保存进度/);

  unavailable = false;
  button.click();
  assert.equal(button.getAttribute('aria-pressed'), 'false');
  assert.equal(window.localStorage.getItem(key), '[]');
  assert.equal(message.textContent, '进度保存在当前浏览器。');
  assert.equal(message.hasAttribute('role'), false);
});
