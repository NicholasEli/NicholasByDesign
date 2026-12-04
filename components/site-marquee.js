import { html } from '../scripts/helpers.js';

/**
 * Animated marquee configured through items and reverse attributes.
 */
class SiteMarquee extends HTMLElement {
  /**
   * Observe content and direction changes.
   * @returns {string[]} Observed attribute names.
   */
  static get observedAttributes() {
    return ['items', 'reverse'];
  }

  /**
   * Update a mounted marquee after an observed attribute changes.
   * @param {string} attribute Changed attribute name supplied by the browser.
   * @param {string|null} prev Previous attribute value.
   * @param {string|null} next New attribute value.
   * @returns No value, following the custom-element lifecycle contract.
   */
  attributeChangedCallback(attribute, prev, next) {
    if (prev === next || !this.isConnected) return;
    this.render();
    return;
  }

  /**
   * Render the marquee when connected to the document.
   * @returns No value, following the custom-element lifecycle contract.
   */
  connectedCallback() {
    this.render();
    return;
  }

  text(item) {
    const reverse = this.hasAttribute('reverse');
    let spacer = '<span>*</span>';
    if (reverse)
      spacer =
        '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" fill="currentColor"></rect></svg>';

    return html`<li>${item} ${spacer}</li>`;
  }

  /**
   * Render current attributes into the existing or newly created shadow root.
   * @returns {null} No result.
   */
  render() {
    const items = (this.getAttribute('items') || '').split(',').filter(Boolean);
    const reverse = this.hasAttribute('reverse');

    const shadow_root = this.shadowRoot || this.attachShadow({ mode: 'open' });

    shadow_root.innerHTML = `
      <link rel="stylesheet" href="./styles/site-marquee.css" />
      <section class="site-marquee${reverse ? ' site-marquee--reverse' : ''}">
        <ul class="site-marquee__list" role="list">
          ${items.map((item) => this.text(item)).join('')}
        </ul>
        <ul class="site-marquee__list" role="list" aria-hidden="true">
          ${items.map((item) => this.text(item)).join('')}
        </ul>
      </section>
    `;
    return null;
  }
}

customElements.define('site-marquee', SiteMarquee);
