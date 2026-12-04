import { html } from '../scripts/helpers.js';

/**
 * Display-only site header with three navigation slots and isolated BEM styles.
 */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.render();
    return;
  }

  render() {
    const markup = html`
      <header class="site-header">
        <div class="site-header__container">
          <span class="site-header__brand">NICHOLASBYDESIGN</span>
          <nav class="site-header__nav" aria-label="Main navigation">
            <slot name="work"></slot>
            <slot name="about"></slot>
            <slot name="contact"></slot>
          </nav>
          <div class="site-header__tools">
            <span class="site-header__availability">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="6" width="12" height="12" fill="currentColor"></rect>
              </svg>
              AVAILABLE FOR WORK
            </span>
          </div>
        </div>
      </header>
    `;

    this.innerHTML = markup;
  }
}

customElements.define('site-header', SiteHeader);
