// src/aitoolbar-init.js
// Drop-in auto-injection layer. Add data-ai-toolbar to any input or textarea
// and this script will wrap it with the toolbar automatically.
import './aitoolbar.js';

const WRAPPER_CLASS = 'ai-toolbar-field';
const STYLE_TAG_ID  = 'ai-toolbar-field-styles';

function injectGlobalStyles() {
  if (document.getElementById(STYLE_TAG_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_TAG_ID;
  style.textContent = `
    .${WRAPPER_CLASS} {
      display: inline-flex;
      align-items: stretch;
      border: 1px solid #ccc;
      border-radius: 6px;
      background: #fff;
      padding: 4px 8px;
      gap: 4px;
      box-sizing: border-box;
    }
    .${WRAPPER_CLASS} input,
    .${WRAPPER_CLASS} textarea {
      border: none;
      outline: none;
      background: transparent;
      flex: 1;
      min-width: 0;
      font: inherit;
    }
    .${WRAPPER_CLASS} textarea {
      resize: vertical;
    }
  `;
  document.head.appendChild(style);
}

function injectToolbar(input) {
  if (input._aiToolbarInjected) return;
  input._aiToolbarInjected = true;

  const wrapper = document.createElement('div');
  wrapper.className = WRAPPER_CLASS;

  // Transfer explicit inline width so the wrapper maintains the field's size
  if (input.style.width) {
    wrapper.style.width = input.style.width;
    input.style.removeProperty('width');
  }

  input.replaceWith(wrapper);
  wrapper.appendChild(input);

  const toolbar = document.createElement('ai-toolbar');
  wrapper.appendChild(toolbar);

  // Re-emit widget-action as ai-action on the input, enriched with text context
  toolbar.addEventListener('widget-action', (e) => {
    input.dispatchEvent(new CustomEvent('ai-action', {
      bubbles: true,
      detail: {
        action: e.detail.action,
        value: input.value,
        selectionStart: input.selectionStart ?? null,
        selectionEnd:   input.selectionEnd   ?? null,
      }
    }));
  });
}

function init() {
  injectGlobalStyles();
  document.querySelectorAll('[data-ai-toolbar]').forEach(injectToolbar);

  new MutationObserver(mutations => {
    for (const { addedNodes } of mutations) {
      for (const node of addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.matches('[data-ai-toolbar]')) injectToolbar(node);
        node.querySelectorAll('[data-ai-toolbar]').forEach(injectToolbar);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
