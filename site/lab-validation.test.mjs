import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { initLabs } from './lab-ui.mjs';
import { labContent, labPages } from './labs.mjs';

test('a lab hides obsolete calculations until the input is valid again', t => {
  const lab = labPages.find(page => page.id === 'swap');
  const { window } = new JSDOM(labContent(lab, '', path => path));
  t.after(() => window.close());
  const { document } = window;
  initLabs(document);
  const amount = document.querySelector('[name="amount"]');
  const panel = document.querySelector('[data-results="swap"]');
  const error = document.querySelector('[data-lab-error]');
  const initial = panel.textContent;

  amount.value = '';
  amount.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.equal(panel.hidden, true);
  assert.equal(error.hidden, false);

  amount.value = '200';
  amount.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.equal(panel.hidden, false);
  assert.equal(error.hidden, true);
  assert.notEqual(panel.textContent, initial);
});
