import { html } from '../scripts/helpers.js';

/**
 * Display-only footer with contact details, social icons, and three navigation slots.
 */
class SiteFooter extends HTMLElement {
  /**
   * Mount the static footer once when the custom element enters the document.
   * @returns No value, following the custom-element lifecycle contract.
   */
  connectedCallback() {
    if (this.shadowRoot) return;

    const shadow_root = this.attachShadow({ mode: 'open' });
    shadow_root.innerHTML = html`
      <link rel="stylesheet" href="./styles/site-footer.css" />
      <footer class="site-footer">
        <div class="site-footer__container">
          <div class="site-footer__contacts">
            <div class="site-footer__contact">
              <span class="site-footer__label">Email</span>
              <span class="site-footer__email">nicholasbydesign@gmail.com</span>
            </div>
            <div class="site-footer__contact">
              <span class="site-footer__label">Social</span>
              <ul class="site-footer__socials" role="list" aria-label="Social profiles">
                <li>
                  <a
                    class="site-footer__social"
                    role="link"
                    aria-disabled="true"
                    aria-label="LinkedIn"
                    data-destination="https://www.linkedin.com/in/nicholasbydesign/"
                  >
                    <svg
                      class="site-footer__social-icon"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854ZM4.943 13.394V6.169H2.542v7.225ZM3.743 5.182c.837 0 1.358-.554 1.358-1.248-.016-.71-.521-1.248-1.342-1.248s-1.359.539-1.359 1.248c0 .694.521 1.248 1.327 1.248ZM8.65 13.394V9.359c0-.216.016-.432.08-.586.173-.432.568-.88 1.232-.88.869 0 1.216.664 1.216 1.637v3.864h2.401V9.252c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193V6.169H6.249c.032.678 0 7.225 0 7.225Z"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    class="site-footer__social"
                    role="link"
                    aria-disabled="true"
                    aria-label="GitHub"
                    data-destination="https://github.com/NicholasEli/"
                  >
                    <svg
                      class="site-footer__social-icon"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
                      />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
            <div class="site-footer__contact">
              <span class="site-footer__label">Based in</span>
              <span class="site-footer__location">Vancouver, Washington</span>
            </div>
          </div>
          <nav class="site-footer__nav" aria-label="Footer navigation">
            <slot name="work"></slot>
            <slot name="about"></slot>
            <slot name="contact"></slot>
          </nav>
        </div>
      </footer>
    `;
    return;
  }
}

customElements.define('site-footer', SiteFooter);
