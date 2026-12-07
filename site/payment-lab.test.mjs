import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { initLabs } from './lab-ui.mjs';
import { labContent, labPages } from './labs.mjs';

test('drafting a payment does not block reconciliation of existing payments', t => {
  const lab = labPages.find(page => page.id === 'payments');
  const { window } = new JSDOM(labContent(lab, '', path => path));
  t.after(() => window.close());
  const { document } = window;
  initLabs(document);
  const form = document.querySelector('form');
  const panel = document.querySelector('[data-results]');
  const events = document.querySelector('[data-events]');
  const click = name => document.querySelector('[data-event="' + name + '"]').click();

  click('deposit');
  assert.equal(events.children.length, 1);
  form.elements.amount.value = '';
  form.elements.amount.dispatchEvent(new window.Event('input', { bubbles: true }));
  assert.equal(panel.hidden, false);
  click('deposit');
  assert.equal(events.children.length, 1);
  assert.equal(document.activeElement, form.elements.amount);
  click('reorg');
  assert.equal(events.children.length, 2);
  assert.match(panel.textContent, /待付款/);
  click('reset');
  assert.equal(events.children.length, 0);
});
