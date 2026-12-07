import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const key = 'web3-course:progress:v1';

test('course progress reads and writes storage while holding the browser lock', async t => {
  const lesson = 'course/02-wallets/01-wallet-types.md';
  const otherLesson = 'course/02-wallets/02-keys-backup-and-recovery.md';
  const { window } = new JSDOM(`<body data-base="/Web3">
    <article data-lesson="${lesson}"></article>
    <div class="completion"><p>进度保存在当前浏览器。</p><button data-complete>标记为已学</button></div>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());

  let release;
  const lockAvailable = new Promise(resolve => { release = resolve; });
  Object.defineProperty(window.navigator, 'locks', {
    value: {
      async request(name, callback) {
        assert.equal(name, key);
        await lockAvailable;
        callback();
      },
    },
  });
  window.eval(source);
  const button = window.document.querySelector('[data-complete]');
  button.click();
  assert.equal(button.getAttribute('aria-disabled'), 'true');
  assert.equal(window.localStorage.getItem(key), null);

  window.localStorage.setItem(key, JSON.stringify([otherLesson]));
  release();
  await new Promise(resolve => setImmediate(resolve));

  assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), [otherLesson, lesson]);
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(button.hasAttribute('aria-disabled'), false);

  window.navigator.locks.request = async () => {
    throw new window.DOMException('Locks are unavailable', 'SecurityError');
  };
  button.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(JSON.parse(window.localStorage.getItem(key)), [otherLesson]);
  assert.equal(button.hasAttribute('aria-disabled'), false);
});
