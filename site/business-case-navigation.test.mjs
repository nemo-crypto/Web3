import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

test('a case link scrolls to the target after revealing it through the filter', t => {
  const { window } = new JSDOM(`<body data-base="/Web3">
    <nav data-case-filters>
      <button data-filter="wallet">钱包</button>
      <button data-filter="payment">支付</button>
    </nav>
    <section data-case-list>
      <p data-case-status></p>
      <details id="wallet-resume" data-topic="wallet"><summary>钱包恢复</summary></details>
      <details id="checkout-replay" data-topic="payment"><summary>付款重放</summary></details>
    </section>
    <dialog id="search-dialog"></dialog>
    <input id="search-input"><ul id="search-results"></ul><p id="search-status"></p>
  </body>`, { url: 'https://example.invalid/Web3/reference/business-cases.html', runScripts: 'outside-only' });
  t.after(() => window.close());
  window.eval(source);

  const doc = window.document;
  const checkout = doc.getElementById('checkout-replay');
  const scrolled = [];
  checkout.scrollIntoView = () => scrolled.push({ hidden: checkout.hidden, open: checkout.open });
  doc.querySelector('[data-filter="wallet"]').click();
  assert.equal(checkout.hidden, true);

  window.history.replaceState(null, '', '#checkout-replay');
  window.dispatchEvent(new window.HashChangeEvent('hashchange'));
  assert.deepEqual(scrolled, [{ hidden: false, open: true }]);
  assert.equal(doc.querySelector('[data-filter="payment"]').getAttribute('aria-pressed'), 'true');
});
