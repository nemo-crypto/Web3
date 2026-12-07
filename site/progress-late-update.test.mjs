import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const key = 'web3-course:progress:v1';

test('marking a lesson preserves progress written before the storage event arrives', t => {
  const lesson = 'course/02-wallets/01-wallet-types.md';
  const elsewhere = 'course/02-wallets/02-keys-backup-and-recovery.md';
  const { window } = new JSDOM(`<body data-base="/Web3">
    <article data-lesson="${lesson}"></article>
    <div class="completion"><p>进度保存在当前浏览器。</p><button data-complete>标记为已学</button></div>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());
  const button = window.document.querySelector('[data-complete]');

  window.eval(source);
  window.localStorage.setItem(key, JSON.stringify([elsewhere]));
  button.click();
  assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), [elsewhere, lesson]);
  assert.equal(button.getAttribute('aria-pressed'), 'true');

  window.localStorage.setItem(key, JSON.stringify([elsewhere]));
  button.click();
  assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), [elsewhere]);
  assert.equal(button.getAttribute('aria-pressed'), 'false');
});
