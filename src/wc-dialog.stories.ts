import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import './wc-dialog.js';

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta: Meta = {
  title: 'Components/WcDialog',
  tags: ['autodocs'],
  render: (args) => html`
    <div style="display:flex;align-items:center;justify-content:center;height:100%;">
      <button
        id="open-btn"
        style="
          appearance:none;background:#0060df;border:none;border-radius:6px;
          color:#fff;cursor:pointer;font-size:0.9rem;padding:0.6rem 1.2rem;
        "
        @click="${(e: Event) => {
          const btn = e.currentTarget as HTMLElement;
          const dialog = btn.nextElementSibling as any;
          dialog?.show(btn);
        }}"
      >
        Open dialog
      </button>

      <wc-dialog
        .label="${args.label}"
        ?open="${args.open}"
        ?no-close-on-backdrop="${args['no-close-on-backdrop']}"
        ?no-close-button="${args['no-close-button']}"
      >
        <span slot="label">${args.label}</span>
        ${args.content ?? html`<p>This is the dialog body content.</p>`}
        <div slot="footer">
          <button
            style="
              appearance:none;background:transparent;border:1px solid #ccc;
              border-radius:6px;color:#333;cursor:pointer;font-size:0.875rem;
              padding:0.5rem 1rem;margin-right:0.5rem;
            "
            @click="${(e: Event) => {
              (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.();
            }}"
          >Cancel</button>
          <button
            style="
              appearance:none;background:#0060df;border:none;border-radius:6px;
              color:#fff;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;
            "
            @click="${(e: Event) => {
              (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.();
            }}"
          >Confirm</button>
        </div>
      </wc-dialog>
    </div>
  `,
  argTypes: {
    label: {
      control: 'text',
      description: 'Title text shown in the dialog header.',
    },
    open: {
      control: 'boolean',
      description: 'Controls whether the dialog is visible.',
    },
    'no-close-on-backdrop': {
      control: 'boolean',
      description: 'When true, clicking the backdrop does not close the dialog.',
    },
    'no-close-button': {
      control: 'boolean',
      description: 'When true, the built-in ✕ close button is hidden.',
    },
  },
  args: {
    label: 'Dialog title',
    open: false,
    'no-close-on-backdrop': false,
    'no-close-button': false,
  },
};

export default meta;
type Story = StoryObj;

// ─── Stories ──────────────────────────────────────────────────────────────────

/** Default dialog — opens on button click, closes via backdrop, Escape, or buttons. */
export const Default: Story = {
  args: {
    label: 'Confirm action',
    open: false,
  },
  render: (args) => html`
    <div style="display:flex;align-items:center;justify-content:center;padding:2rem;">
      <button
        style="
          appearance:none;background:#0060df;border:none;border-radius:6px;
          color:#fff;cursor:pointer;font-size:0.9rem;padding:0.6rem 1.2rem;
        "
        @click="${(e: Event) => {
          const btn = e.currentTarget as HTMLElement;
          (btn.parentElement!.querySelector('wc-dialog') as any)?.show(btn);
        }}"
      >Open dialog</button>

      <wc-dialog label="${args.label}" ?no-close-on-backdrop="${args['no-close-on-backdrop']}" ?no-close-button="${args['no-close-button']}">
        <span slot="label">${args.label}</span>
        <p>Are you sure you want to perform this action? This cannot be undone.</p>
        <div slot="footer">
          <button
            style="appearance:none;background:transparent;border:1px solid #ccc;border-radius:6px;color:#333;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;margin-right:0.5rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >Cancel</button>
          <button
            style="appearance:none;background:#d70022;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >Delete</button>
        </div>
      </wc-dialog>
    </div>
  `,
};

/** The dialog starts open so you can preview its appearance directly in the canvas. */
export const OpenByDefault: Story = {
  name: 'Open by default',
  args: {
    label: 'Welcome back',
    open: true,
  },
  render: (args) => html`
    <div style="height:300px;position:relative;">
      <wc-dialog open label="${args.label}">
        <span slot="label">${args.label}</span>
        <p>This story renders the dialog already open so you can inspect its layout and styles without a click.</p>
        <div slot="footer">
          <button
            style="appearance:none;background:#0060df;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >Got it</button>
        </div>
      </wc-dialog>
    </div>
  `,
};

/**
 * Setting `no-close-on-backdrop` and `no-close-button` forces the user to
 * interact with an explicit action button before the dialog closes.
 */
export const NonDismissible: Story = {
  name: 'Non-dismissible',
  args: {
    label: 'Terms of service',
    'no-close-on-backdrop': true,
    'no-close-button': true,
  },
  render: (args) => html`
    <div style="display:flex;align-items:center;justify-content:center;padding:2rem;">
      <button
        style="appearance:none;background:#0060df;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.9rem;padding:0.6rem 1.2rem;"
        @click="${(e: Event) => {
          const btn = e.currentTarget as HTMLElement;
          (btn.parentElement!.querySelector('wc-dialog') as any)?.show(btn);
        }}"
      >Open</button>

      <wc-dialog no-close-on-backdrop no-close-button>
        <span slot="label">${args.label}</span>
        <p>You must accept the terms before continuing. Clicking outside or pressing Escape will not close this dialog.</p>
        <div slot="footer">
          <button
            style="appearance:none;background:#0060df;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >I accept</button>
        </div>
      </wc-dialog>
    </div>
  `,
};

/** A dialog containing a form — demonstrates focus management across interactive elements. */
export const WithForm: Story = {
  name: 'With form',
  args: {
    label: 'Edit profile',
  },
  render: (args) => html`
    <div style="display:flex;align-items:center;justify-content:center;padding:2rem;">
      <button
        style="appearance:none;background:#0060df;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.9rem;padding:0.6rem 1.2rem;"
        @click="${(e: Event) => {
          const btn = e.currentTarget as HTMLElement;
          (btn.parentElement!.querySelector('wc-dialog') as any)?.show(btn);
        }}"
      >Edit profile</button>

      <wc-dialog>
        <span slot="label">${args.label}</span>

        <form
          id="profile-form"
          style="display:flex;flex-direction:column;gap:0.75rem;"
          @submit="${(e: Event) => e.preventDefault()}"
        >
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.875rem;font-weight:600;">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              style="border:1px solid #ccc;border-radius:4px;font-size:1rem;padding:0.4rem 0.6rem;"
            />
          </label>
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.875rem;font-weight:600;">
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              style="border:1px solid #ccc;border-radius:4px;font-size:1rem;padding:0.4rem 0.6rem;"
            />
          </label>
        </form>

        <div slot="footer">
          <button
            style="appearance:none;background:transparent;border:1px solid #ccc;border-radius:6px;color:#333;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;margin-right:0.5rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >Cancel</button>
          <button
            style="appearance:none;background:#0060df;border:none;border-radius:6px;color:#fff;cursor:pointer;font-size:0.875rem;padding:0.5rem 1rem;"
            @click="${(e: Event) => { (e.target as HTMLElement).closest('wc-dialog')?.['hide']?.(); }}"
          >Save</button>
        </div>
      </wc-dialog>
    </div>
  `,
};
