import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

test('home progress only counts completed lessons in the current catalog', t => {
  const current = 'course/wallets/security.md';
  const retired = 'course/wallets/retired.md';
  const { window } = new JSDOM(`<body data-base="/Web3" data-course-size="1">
    <a data-resume data-resume-lessons="${current}" href="/Web3/course/wallets/security.html">开始第一课</a>
    <p data-overall-progress></p>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());

  const key = 'web3-course:progress:v1';
  const overall = window.document.querySelector('[data-overall-progress]');
  const stored = JSON.stringify([current, retired]);
  window.localStorage.setItem(key, stored);
  window.eval(source);
  assert.equal(overall.textContent, '已学 1 / 1 课');
  assert.equal(window.localStorage.getItem(key), stored);

  window.localStorage.setItem(key, JSON.stringify([retired]));
  window.dispatchEvent(new window.StorageEvent('storage', { key }));
  assert.equal(overall.textContent, '');
});
