# wc-dialog

An accessible modal dialog web component built with [Lit](https://lit.dev). Zero runtime dependencies beyond Lit itself.

## Features

- `role="dialog"` + `aria-modal` for correct screen-reader semantics
- Focus trap — keyboard navigation stays inside the open dialog
- `Escape` key closes the dialog
- Focus returns to the triggering element on close
- Backdrop-click to dismiss (optional)
- Built-in animated close button (optional)
- Body scroll lock while open
- Smooth CSS transition on open/close
- Fully typed TypeScript source

---

## Installation

```bash
npm install
npm run dev   # start Vite dev server with the demo page
npm run build # build distributable to dist/
```

---

## Usage

### Register the element

```html
<script type="module" src="/src/wc-dialog.ts"></script>
```

Or import it in JavaScript/TypeScript:

```ts
import '/path/to/wc-dialog.js';
```

### Basic markup

```html
<button id="open-btn">Open dialog</button>

<wc-dialog id="my-dialog">
  <span slot="label">Confirm deletion</span>

  <p>Are you sure you want to delete this item? This cannot be undone.</p>

  <div slot="footer">
    <button id="cancel-btn">Cancel</button>
    <button id="confirm-btn">Delete</button>
  </div>
</wc-dialog>

<script>
  const dialog = document.getElementById('my-dialog');
  const openBtn = document.getElementById('open-btn');

  openBtn.addEventListener('click', () => dialog.show(openBtn));
  document.getElementById('cancel-btn').addEventListener('click', () => dialog.hide());
  document.getElementById('confirm-btn').addEventListener('click', () => {
    // handle confirmation…
    dialog.hide();
  });
</script>
```

---

## API

### Properties / Attributes

| Property | Attribute | Type | Default | Description |
|---|---|---|---|---|
| `open` | `open` | `boolean` | `false` | Opens or closes the dialog. Reflected as an HTML attribute so CSS can target `wc-dialog[open]`. |
| `label` | `label` | `string` | `''` | Text used as the dialog title when the `label` slot is empty. |
| `noCloseOnBackdrop` | `no-close-on-backdrop` | `boolean` | `false` | When present, clicking the backdrop will **not** close the dialog. |
| `noCloseButton` | `no-close-button` | `boolean` | `false` | When present, the built-in ✕ close button is hidden. |

### Methods

#### `show(trigger?: Element): void`

Opens the dialog. Pass the element that triggered the open action so focus is returned to it when the dialog closes.

```js
openButton.addEventListener('click', () => dialog.show(openButton));
```

#### `hide(): void`

Closes the dialog.

```js
dialog.hide();
```

### Slots

| Slot | Description |
|---|---|
| *(default)* | Body content of the dialog. |
| `label` | Dialog title displayed in the header. Overrides the `label` property. |
| `footer` | Footer area, typically used for action buttons. Hidden when empty. |

### Events

| Event | Bubbles | Description |
|---|---|---|
| `wc-dialog-open` | Yes | Fired after the dialog finishes opening. |
| `wc-dialog-close` | Yes | Fired after the dialog closes. |

```js
dialog.addEventListener('wc-dialog-close', () => {
  console.log('dialog was closed');
});
```

---

## Examples

### Confirmation dialog

```html
<wc-dialog id="confirm-dialog">
  <span slot="label">Delete file?</span>
  <p>This action is permanent and cannot be reversed.</p>
  <div slot="footer">
    <button id="cancel">Cancel</button>
    <button id="delete">Delete</button>
  </div>
</wc-dialog>
```

### Non-dismissible dialog (requires explicit user action)

```html
<wc-dialog id="terms-dialog" no-close-on-backdrop no-close-button>
  <span slot="label">Terms of Service</span>
  <p>Please read and accept the terms before continuing.</p>
  <div slot="footer">
    <button id="accept">Accept</button>
  </div>
</wc-dialog>
```

### Programmatic label (no slot)

```html
<wc-dialog label="Settings">
  <p>Configure your preferences below.</p>
</wc-dialog>
```

### Listening to open/close events

```js
const dialog = document.querySelector('wc-dialog');

dialog.addEventListener('wc-dialog-open', () => {
  console.log('opened');
});

dialog.addEventListener('wc-dialog-close', () => {
  console.log('closed');
});
```

---

## Accessibility

| Concern | Implementation |
|---|---|
| Dialog role | `role="dialog"` on the panel element |
| Modal semantics | `aria-modal="true"` prevents virtual cursor from leaving the dialog |
| Labelling | `aria-labelledby` points to the `<h2>` title element |
| Close button | Carries `aria-label="Close dialog"` |
| Decorative icons | SVG icons use `aria-hidden="true"` and `focusable="false"` |
| Keyboard: Escape | Closes the dialog and returns focus to the trigger |
| Keyboard: Tab / Shift+Tab | Focus trapped inside the dialog; cycles through all focusable elements including slotted light DOM content |
| Focus management | On open: focus moves to the first interactive element in the body (or the panel itself). On close: focus returns to the element that triggered `show()`. |
| Scroll lock | `document.body` overflow is locked while the dialog is open |
| Backdrop | Marked `aria-hidden="true"` to be transparent to assistive technologies |

---

## Styling

The component uses Shadow DOM, so its internal styles are encapsulated. You can use [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) or target the host element from your own stylesheet:

```css
/* Size / position of the host */
wc-dialog {
  --dialog-max-width: 640px;
}

/* Target the host when open */
wc-dialog[open] {
  /* e.g. adjust z-index stack */
}
```

> **Note:** The component does not currently expose CSS custom properties. The source can be edited directly in [`src/wc-dialog.ts`](src/wc-dialog.ts) to adjust the built-in styles, or you can fork the `WcDialog` class and override `static styles`.

---

## Development

```bash
npm run dev    # Vite dev server → http://localhost:5173
npm run build  # TypeScript check + Vite library build → dist/
```

The demo page at [`index.html`](index.html) contains three interactive examples: a basic confirmation dialog, a non-dismissible notice, and a form dialog.
