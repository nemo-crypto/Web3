import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

test('search preserves modified arrow keys for native editing and accessibility shortcuts', async t => {
  const { window } = new JSDOM(`<body data-base="/Web3">
    <button data-open-search>搜索</button>
    <dialog id="search-dialog">
      <input id="search-input" value="钱包"><ul id="search-results"></ul><p id="search-status"></p>
    </dialog></body>`, { url: 'https://example.invalid/Web3/', runScripts: 'outside-only' });
  t.after(() => window.close());
  const { document } = window;
  document.querySelector('dialog').showModal = () => {};
  window.fetch = async () => Response.json([
    { path: 'wallet.html', title: '钱包', content: '钱包基础' },
  ]);
  window.eval(readFileSync(new URL('./app.js', import.meta.url), 'utf8'));
  document.querySelector('[data-open-search]').click();
  await new Promise(resolve => setImmediate(resolve));

  const input = document.querySelector('#search-input');
  for (const modifier of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey']) {
    const event = new window.KeyboardEvent('keydown', {
      key: 'ArrowDown', cancelable: true, [modifier]: true,
    });
    input.dispatchEvent(event);
    assert.equal(event.defaultPrevented, false, modifier);
    assert.equal(document.activeElement, input, modifier);
  }

  input.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }));
  assert.equal(document.activeElement, document.querySelector('#search-results a'));
});
