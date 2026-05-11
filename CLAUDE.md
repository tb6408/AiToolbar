# AiToolbar

A reusable AI text-action toolbar implemented as a native Web Component (`<ai-toolbar>`). No framework. Built with Vite + vanilla JS inside the `AiToolbar/` subdirectory.

## Project structure

```
AiToolbar/
  src/
    aitoolbar.js        # Web component — all behaviour lives here
    toolbar.config.js   # Single source of truth for toolbar items
    styles.js           # Shadow DOM CSS, returned as a string from getStyles()
    main.ts             # Vite dev harness only — not part of the component
  public/
    icons/
      ai-toolbar-main-icon.svg   # Trigger button icon
      spell-check.svg            # One file per toolbar item
      grammar-check.svg
      grammar-improve.svg
      summarize.svg
      review-text.svg
      miss-something.svg
```

## Adding or changing toolbar items

Edit `src/toolbar.config.js` only. Each entry has three fields:

```js
{ action: 'spellcheck', label: 'Spell Check', icon: '/icons/spell-check.svg' }
```

- `action` — identifier string emitted in the `widget-action` CustomEvent. Treat as a stable API; changing it is a breaking change for consumers.
- `label` — human-readable Pascal Case label shown in the hover tooltip and used as `aria-label`.
- `icon` — path to the SVG file served from `public/icons/`.

## Icon format

Icons are Lucide-style stroke SVGs wrapped in a branded circle. All icons must follow this template exactly:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF5500"/>
      <stop offset="50%" stop-color="#D9267A"/>
      <stop offset="100%" stop-color="#6D0FCC"/>
    </linearGradient>
  </defs>
  <circle cx="12" cy="12" r="11" fill="#F9F0F6"/>
  <circle cx="12" cy="12" r="11" fill="none" stroke="url(#g)" stroke-width="1.5"/>
  <g transform="translate(4.8,4.8) scale(0.6)" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">
    <!-- Lucide icon paths here -->
  </g>
</svg>
```

Key constraints:
- `viewBox="0 0 24 24"` always
- Gradient IDs **must** be `id="g"` — `cleanSvg()` in `aitoolbar.js` namespaces them per-icon at runtime to avoid collisions
- Icon paths go inside `translate(4.8,4.8) scale(0.6)` — this fits a 24×24 Lucide path inside the r=11 circle with no clipping
- `stroke="currentColor"` on the `<g>` — icons darken on hover automatically via CSS

## How icons are loaded

`_loadTriggerIcon()` fetches all SVGs in parallel, then `cleanSvg()` does four things to each:
1. Strips XML/DOCTYPE declarations
2. Replaces `width`/`height` attributes with `100%` (CSS then controls sizing)
3. Namespaces all `id=` values with a per-icon suffix to prevent gradient ID collisions
4. Updates all `url(#...)` and `href="#..."` references to match

Icons are then inlined as raw HTML into the shadow DOM.

## Event system

Clicking a menu item dispatches a `widget-action` CustomEvent from the host element:

```js
element.addEventListener('widget-action', (e) => {
  console.log(e.detail.action); // e.g. 'spellcheck'
});
```

The event bubbles and is composed (crosses shadow DOM boundary).

## Hover behaviour

- **Expand**: 120ms delay after `pointerenter` on the trigger
- **Collapse**: 200ms delay after `pointerleave` on the widget root — gives the cursor time to cross the 8px gap between trigger and menu without collapsing
- `pointerenter` on the menu cancels a pending collapse
- `Escape` collapses immediately

## Dependencies

- `@floating-ui/dom` — positions the menu at `top-end` of the trigger; `flip()` and `shift()` keep it in viewport
- `gsap` — staggered scale + opacity animation on expand/collapse

## CSS sizing note

The trigger icon sizes itself to 100% of the host element's height (`height: 100%` on `.trigger-icon`). Control the widget's size by setting a height on the `<ai-toolbar>` element in the host page.

Menu icons are `height: 28px; width: auto` — adjust in `styles.js` if a different size is needed.
