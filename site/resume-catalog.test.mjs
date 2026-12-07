import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

test('the home page skips saved lessons that have left the catalog', t => {
  const { window } = new JSDOM(`<body data-base="/Web3">
    <a data-resume data-resume-lessons="course/wallets/security.md" href="/Web3/course/intro/start.html">开始第一课</a>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());

  const key = 'web3-course:last-lesson:v1';
  const resume = window.document.querySelector('[data-resume]');
  window.localStorage.setItem(key, JSON.stringify('course/wallets/retired.md'));
  window.eval(source);
  assert.equal(resume.getAttribute('href'), '/Web3/course/intro/start.html');
  assert.equal(resume.textContent, '开始第一课');

  window.localStorage.setItem(key, JSON.stringify('course/wallets/security.md'));
  window.dispatchEvent(new window.StorageEvent('storage', { key }));
  assert.equal(resume.getAttribute('href'), '/Web3/course/wallets/security.html');

  window.localStorage.setItem(key, JSON.stringify('course/wallets/retired.md'));
  window.dispatchEvent(new window.StorageEvent('storage', { key }));
  assert.equal(resume.getAttribute('href'), '/Web3/course/intro/start.html');
});
