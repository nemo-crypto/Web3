import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { initLabs } from './lab-ui.mjs';
import { labContent, labPages } from './labs.mjs';

test('each standalone lab renders and updates with its own form', async t => {
  for (const lab of labPages) {
    await t.test(lab.id, () => {
      const { window } = new JSDOM(labContent(lab, '/Web3', path => path));
      t.after(() => window.close());
      const { document } = window;
      initLabs(document);
      const result = document.querySelector('.result-number');
      assert.ok(result?.textContent.trim());
      const initial = result.textContent;
      if (lab.id === 'swap') {
        document.querySelector('[data-example]').click();
      } else if (lab.id === 'lending') {
        const slider = document.querySelector('[name="decline"]');
        slider.value = '0';
        slider.dispatchEvent(new window.Event('input', { bubbles: true }));
      } else {
        document.querySelector('[data-event="deposit"]').click();
      }
      assert.notEqual(document.querySelector('.result-number').textContent, initial);
    });
  }
});
