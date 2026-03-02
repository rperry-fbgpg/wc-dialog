import { LitElement, html, PropertyValues } from 'lit';
import { styles } from './wc-dialog.styles.js';
import { customElement, property, query, state } from 'lit/decorators.js';

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  'details > summary',
  'audio[controls]',
  'video[controls]',
].join(',');

/**
 * An accessible modal dialog web component built with Lit.
 *
 * @slot         - Default slot for the dialog body content.
 * @slot label   - Slot for the dialog title / headline.
 * @slot footer  - Slot for footer actions (e.g. confirm / cancel buttons).
 *
 * @fires wc-dialog-open  - Fired after the dialog opens.
 * @fires wc-dialog-close - Fired after the dialog closes.
 *
 * @attr {boolean} open               - Reflects the open state.
 * @attr {string}  label              - Programmatic label text (used when the label slot is empty).
 * @attr {boolean} no-close-on-backdrop - Prevent closing when the backdrop is clicked.
 * @attr {boolean} no-close-button    - Hide the built-in close button.
 */
@customElement('wc-dialog')
export class WcDialog extends LitElement {
  // ─── Public properties ───────────────────────────────────────────────────

  /** Controls visibility. Also reflected as an HTML attribute. */
  @property({ type: Boolean, reflect: true }) open = false;

  /** Text label for the dialog title when the `label` slot is not used. */
  @property({ type: String }) label = '';

  /** When true, clicking the backdrop will NOT close the dialog. */
  @property({ type: Boolean, attribute: 'no-close-on-backdrop' })
  noCloseOnBackdrop = false;

  /** When true, the built-in ✕ close button is hidden. */
  @property({ type: Boolean, attribute: 'no-close-button' })
  noCloseButton = false;

  // ─── Internal refs ───────────────────────────────────────────────────────

  @query('.dialog') private _dialogEl!: HTMLDivElement;
  @state() private _labelSlotHasContent = false;

  /** The element that triggered `show()` — focus returns here on close. */
  private _triggerEl: Element | null = null;
  private _handleKeydownBound = this._handleKeydown.bind(this);

  // ─── Styles ──────────────────────────────────────────────────────────────

  static styles = styles;

  // ─── Lifecycle ───────────────────────────────────────────────────────────

  protected updated(changed: PropertyValues) {
    if (changed.has('open')) {
      if (this.open) {
        this._onOpen();
      } else {
        this._onClose();
      }
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._handleKeydownBound);
  }

  // ─── Public API ──────────────────────────────────────────────────────────

  /** Opens the dialog, optionally binding a trigger element for focus return. */
  show(trigger?: Element) {
    this._triggerEl = trigger ?? document.activeElement;
    this.open = true;
  }

  /** Closes the dialog. */
  hide() {
    this.open = false;
  }

  // ─── Template ────────────────────────────────────────────────────────────

  render() {
    return html`
      <div
        class="backdrop"
        @click="${this._handleBackdropClick}"
        aria-hidden="true"
      ></div>

      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        tabindex="-1"
      >
        <header class="dialog__header">
          <h2 id="dialog-title" class="dialog__title">
            <slot
              name="label"
              @slotchange="${this._handleLabelSlotChange}"
            >${this.label}</slot>
          </h2>

          ${this.noCloseButton
            ? ''
            : html`
              <button
                class="dialog__close"
                aria-label="Close dialog"
                @click="${this.hide}"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M2 2L14 14M14 2L2 14"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            `}
        </header>

        <div class="dialog__body" id="dialog-body">
          <slot></slot>
        </div>

        <footer class="dialog__footer">
          <slot name="footer"></slot>
        </footer>
      </div>
    `;
  }

  // ─── Event handlers ──────────────────────────────────────────────────────

  private _handleBackdropClick() {
    if (!this.noCloseOnBackdrop) {
      this.hide();
    }
  }

  private _handleKeydown(e: KeyboardEvent) {
    if (!this.open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      this.hide();
      return;
    }

    if (e.key === 'Tab') {
      this._trapFocus(e);
    }
  }

  private _handleLabelSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this._labelSlotHasContent = slot.assignedNodes({ flatten: true }).length > 0;
  }

  // ─── Focus management ────────────────────────────────────────────────────

  private _getFocusableElements(): HTMLElement[] {
    const shadowFocusable = Array.from(
      this._dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)
    );

    // Include focusable elements inside slotted light DOM children
    const slottedFocusable: HTMLElement[] = [];
    this.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS).forEach((el) => {
      slottedFocusable.push(el);
    });

    return [...shadowFocusable, ...slottedFocusable];
  }

  private _trapFocus(e: KeyboardEvent) {
    const focusable = this._getFocusableElements();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.shadowRoot?.activeElement ?? document.activeElement;

    if (e.shiftKey) {
      if (active === first || active === this._dialogEl) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // ─── Open / close side-effects ───────────────────────────────────────────

  private async _onOpen() {
    document.addEventListener('keydown', this._handleKeydownBound);
    document.body.style.overflow = 'hidden';

    // Wait for the rendering / transition frame before focusing
    await this.updateComplete;
    requestAnimationFrame(() => {
      // Prefer a focusable element in the body slot, otherwise focus the panel
      const focusable = this._getFocusableElements();
      const target = focusable.find((el) => !el.classList.contains('dialog__close'))
        ?? this._dialogEl;
      target.focus();
    });

    this.dispatchEvent(new CustomEvent('wc-dialog-open', { bubbles: true, composed: true }));
  }

  private _onClose() {
    document.removeEventListener('keydown', this._handleKeydownBound);
    document.body.style.overflow = '';

    // Return focus to the element that triggered the dialog
    if (this._triggerEl instanceof HTMLElement) {
      this._triggerEl.focus();
    }
    this._triggerEl = null;

    this.dispatchEvent(new CustomEvent('wc-dialog-close', { bubbles: true, composed: true }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'wc-dialog': WcDialog;
  }
}
