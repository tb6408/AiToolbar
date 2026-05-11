// src/styles.js
export function getStyles() {
  return `
    .widget-root {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    :host {
        display: inline-flex;
        align-items: stretch;
    }
    
    .trigger-icon {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      transition: color 0.15s ease;
    aspect-ratio: 1;
    height: 100%;
    max-height: 32px;
    padding: 2px;
    }

    .trigger-icon svg {
        width: 100%;
        height: 100%;        /* svg fills the button */
        }

    .trigger-icon:hover {
      color: #111;
    }

    .menu {
      display: none;
      position: fixed;        /* fixed — positions relative to viewport, not parent */
      flex-direction: row;
      gap: 6px;
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 6px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.12);
      z-index: 9999;
      top: 0;                 /* overwritten at runtime by Floating UI */
      left: 0;
    }

    .menu-item {
      position: relative;
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #444;
      transition: background 0.1s ease, color 0.1s ease;
    }

    .menu-item:hover {
      background: #f0f0f0;
      color: #111;
    }

    .menu-item::after {
      content: attr(data-label);
      position: absolute;
      top: calc(100% + 6px);
      left: 50%;
      transform: translateX(-50%);
      background: #222;
      color: #fff;
      font-size: 11px;
      font-family: system-ui, sans-serif;
      padding: 3px 7px;
      border-radius: 4px;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.12s ease;
    }

    .menu-item:hover::after {
      opacity: 1;
      transition-delay: 0.6s;
    }

    .menu-item svg {
      height: 28px;
      width: auto;
      pointer-events: none;
    }
  `;
}