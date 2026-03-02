import { css } from 'lit';

export const styles = css`
  :host {
    display: contents;
  }

  /* Backdrop */
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgb(0 0 0 / 50%);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, visibility 0.2s ease;
    z-index: 999;
  }

  :host([open]) .backdrop {
    opacity: 1;
    visibility: visible;
  }

  /* Dialog panel */
  .dialog {
    position: fixed;
    inset: 0;
    margin: auto;
    width: min(90vw, 540px);
    height: fit-content;
    max-height: 85vh;
    overflow-y: auto;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 8px 32px rgb(0 0 0 / 25%);
    display: flex;
    flex-direction: column;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px) scale(0.98);
    transition: opacity 0.2s ease, visibility 0.2s ease, transform 0.2s ease;
    z-index: 1000;
  }

  :host([open]) .dialog {
    opacity: 1;
    visibility: visible;
    transform: translateY(0) scale(1);
  }

  /* Header */
  .dialog__header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1.25rem 1.5rem 0;
  }

  .dialog__title {
    flex: 1;
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.4;
    color: #111;
  }

  /* Body */
  .dialog__body {
    flex: 1;
    padding: 1rem 1.5rem;
    color: #333;
    line-height: 1.6;
  }

  /* Footer */
  .dialog__footer {
    padding: 0 1.5rem 1.25rem;
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }

  .dialog__footer:empty {
    display: none;
  }

  /* Close button */
  .dialog__close {
    flex-shrink: 0;
    appearance: none;
    background: transparent;
    border: none;
    border-radius: 4px;
    color: #666;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    line-height: 1;
    padding: 4px;
    transition: color 0.15s, background 0.15s;
  }

  .dialog__close:hover {
    background: #f1f1f1;
    color: #111;
  }

  .dialog__close:focus-visible {
    outline: 2px solid #0060df;
    outline-offset: 2px;
  }
`;
