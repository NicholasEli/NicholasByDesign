import { html } from '../scripts/helpers.js';

const works = [
  { image: null, title: 'CAPiTA Snowboarding', subtitle: 'Shopify · 2015+', tag: 'E-commerce' },
  { image: null, title: 'Coal Headwear', subtitle: 'Drupal · 2015+', tag: 'E-commerce' },
  { image: null, title: 'Union Bindings', subtitle: 'Drupal · 2015+', tag: 'E-commerce' },
  { image: null, title: 'King Ranch', subtitle: 'Shopify · 2022', tag: 'E-commerce' },
  { image: null, title: 'Local Legends Live', subtitle: 'iOS · 2024', tag: 'Entertainment' }
];

/**
 * Animated selected-work configured through items and reverse attributes.
 */
class SiteSelectedWork extends HTMLElement {
  /**
   * Render the selected-work when connected to the document.
   * @returns No value, following the custom-element lifecycle contract.
   */
  connectedCallback() {
    this.render();
    return;
  }

  work(item) {
    return html`<div class="site-selected-work__work">
      <div class="site-selected-work__works-image">
        <span
          ><svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <rect x="6" y="6" width="12" height="12" fill="currentColor"></rect>
          </svg>
          ${item.tag}</span
        >
      </div>
      <div class="site-selected-work__works-content">
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
      </div>
    </div>`;
  }

  /**
   * Render current attributes into the existing or newly created shadow root.
   * @returns {null} No result.
   */
  render() {
    const markup = html`
      <section class="site-selected-work">
        <div class="container">
          <div class="site-selected-work__heading">
            <h2>Selected <span class="site-selected-work__emphasis">Work</span></h2>
            <p>
              I develop brands, websites, Shopify stores, and apps for business at any scale or
              vertical.
            </p>
          </div>

          <div class="site-selected-work__works">
            ${works.map((work) => this.work(work)).join('')}
          </div>
        </div>
      </section>
    `;

    this.innerHTML = markup;
  }
}

customElements.define('site-selected-work', SiteSelectedWork);
