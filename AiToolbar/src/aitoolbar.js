// src/aitoolbar.js
import { computePosition, offset, flip, shift } from '@floating-ui/dom';
import { gsap } from 'gsap';
import { getStyles } from './styles.js';
import { triggerIcon, toolbarItems } from './toolbar.config.js';

class AiToolbar extends HTMLElement {

  // ── Lifecycle ────────────────────────────────────────────────────────────

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._expanded = false;
    this._hoverTimeout = null;
    this._collapseTimer = null;
    this._initialized = false;
  }

  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;
    this._render();
    this._attachEvents();
  }

  // ── Initialization ───────────────────────────────────────────────────────

  _render() {
    this.shadowRoot.innerHTML = `
      <style>${getStyles()}</style>
      <div class="widget-root">
        <button class="trigger-icon" aria-haspopup="true" aria-expanded="false">
          ${triggerIcon}
        </button>
        <div class="menu" role="menu" aria-hidden="true">
          ${toolbarItems.map((item, i) => `
            <button class="menu-item" role="menuitem" data-action="${item.action}" data-label="${item.label}" aria-label="${item.label}" style="--i:${i}">
              ${item.svg}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    this._trigger = this.shadowRoot.querySelector('.trigger-icon');
    this._menu    = this.shadowRoot.querySelector('.menu');
    this._items   = this.shadowRoot.querySelectorAll('.menu-item');
  }

  _attachEvents() {
    const HOVER_DELAY    = 120;
    const COLLAPSE_DELAY = 200;

    this._trigger.addEventListener('pointerenter', () => {
      clearTimeout(this._collapseTimer);
      this._hoverTimeout = setTimeout(() => this._expand(), HOVER_DELAY);
    });

    this.shadowRoot.querySelector('.widget-root').addEventListener('pointerleave', () => {
      clearTimeout(this._hoverTimeout);
      if (this._expanded) {
        this._collapseTimer = setTimeout(() => this._collapse(), COLLAPSE_DELAY);
      }
    });

    this._menu.addEventListener('pointerenter', () => {
      clearTimeout(this._collapseTimer);
    });

    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this._expanded) this._collapse();
    });

    this._items.forEach(item => {
      item.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('widget-action', {
          bubbles: true,
          composed: true,
          detail: { action: item.dataset.action }
        }));
        this._collapse();
      });
    });
  }

  // ── Menu state ───────────────────────────────────────────────────────────

  _expand() {
    this._expanded = true;
    this._trigger.setAttribute('aria-expanded', 'true');
    this._menu.setAttribute('aria-hidden', 'false');
    this._updatePosition();

    gsap.set(this._menu, { display: 'flex' });
    gsap.fromTo(this._items,
      { opacity: 0, scale: 0.5, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.2, stagger: 0.04, ease: 'back.out(1.7)' }
    );
  }

  _collapse() {
    this._expanded = false;
    this._trigger.setAttribute('aria-expanded', 'false');

    gsap.to(this._items, {
      opacity: 0, scale: 0.5, y: 10,
      duration: 0.15,
      stagger: { each: 0.03, from: 'end' },
      ease: 'power2.in',
      onComplete: () => {
        gsap.set(this._menu, { display: 'none' });
        this._menu.setAttribute('aria-hidden', 'true');
      }
    });
  }

  _updatePosition() {
    computePosition(this._trigger, this._menu, {
      placement: 'top-end',
      middleware: [offset(8), flip(), shift({ padding: 8 })],
    }).then(({ x, y }) => {
      Object.assign(this._menu.style, { left: `${x}px`, top: `${y}px` });
    });
  }

}

customElements.define('ai-toolbar', AiToolbar);
