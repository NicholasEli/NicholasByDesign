/**
 * Display-only site header with three navigation slots and isolated BEM styles.
 */
class SiteHeader extends HTMLElement {
  /**
   * Mount the static header once when the custom element enters the document.
   * @returns No value, following the custom-element lifecycle contract.
   */
  connectedCallback() {
    if (this.shadowRoot) return;

    const shadow_root = this.attachShadow({ mode: 'open' });
    shadow_root.innerHTML = `
      <link rel="stylesheet" href="./styles/reset.css" />
      <link rel="stylesheet" href="./styles/site-header.css" />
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
            <span class="site-header__availability-dot" aria-hidden="true"></span>
            AVAILABLE FOR WORK
          </span>
          <button class="site-header__menu" type="button" disabled>
            Menu
            <span class="site-header__menu-bars" aria-hidden="true"></span>
          </button>
          <button class="site-header__theme" type="button" aria-label="Light and dark mode (unavailable)" disabled>
            <span class="site-header__theme-knob" aria-hidden="true"></span>
            <svg class="site-header__theme-icon site-header__theme-icon--sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" />
            </svg>
            <svg class="site-header__theme-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" />
            </svg>
          </button>
        </div>
        </div>
      </header>
    `;
    return;
  }
}

customElements.define('site-header', SiteHeader);
