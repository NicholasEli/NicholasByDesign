/**
 * Static e-commerce introduction with local imagery and a CAPiTA brand block.
 */
class SiteHero extends HTMLElement {
  /**
   * Mount the hero once when the custom element enters the document.
   * @returns No value, following the custom-element lifecycle contract.
   */
  connectedCallback() {
    if (this.shadowRoot) return;

    const shadow_root = this.attachShadow({ mode: 'open' });
    shadow_root.innerHTML = `
      <link rel="stylesheet" href="./styles/site-hero.css" />
      <section class="site-hero" aria-labelledby="hero-title">
        <div class="site-hero__container">
          <div class="site-hero__introduction">
            <h1 class="site-hero__title" id="hero-title">Development <br/>that <br/>delivers <span class="site-hero__emphasis">E-Commerce.</span></h1>
            <p class="site-hero__identity">Nicholas Eli — E-commerce development &amp; marketing, Vancouver, Washington.</p>
          </div>
          <div class="site-hero__side">
            <div class="site-hero__media-copy">
              <div class="site-hero__copy">
                <p class="site-hero__description">Brand cohesion, scheduled marketing, product release planning. Web designer to email marketing with 14+ years in the industry. Today I help e-commerce brands plan for increase sales and targeted marketing strategies</p>
                <button class="site-hero__cta" type="button" disabled>
                  <span class="site-hero__cta-circle" aria-hidden="true">
                    <svg class="site-hero__cta-arrow" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12h15M13 6l6 6-6 6" />
                    </svg>
                  </span>
                  Let’s talk
                </button>
            </div>
          <figure class="site-hero__portrait">
            <img class="site-hero__portrait-image" src="./public/nicholasbydesign.jpeg" width="640" height="800" alt="Neutral portrait placeholder" fetchpriority="high" />
          </figure>
            </div>
          <div class="site-hero__brand" role="group" aria-label="CAPiTA Snowboards brand">
            <div class="site-hero__brand-logo-frame">
              <img class="site-hero__brand-logo" src="./public/capita-skull-logo.jpg" width="250" height="300" alt="CAPiTA Snowboards skull logo" />
            </div>
            <div class="site-hero__brand-copy">
              <p class="site-hero__brand-tagline">“Stay Bad Ass”</p>
              <p class="site-hero__brand-name">CAPiTA Snowboards</p>
            </div>
          </div>
          </div>
        </div>
      </section>
    `;
    return;
  }
}

customElements.define('site-hero', SiteHero);
