/**
 * Coming soon Grids overview, support destination, and current privacy policy.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { grids_app } from '../../../data/apps';

import styles from '../apps.module.css';

/** Public artwork used for the shared-link preview. */
const preview_image: string | null = '/apps/grids/preview-image.png';

export const metadata: Metadata = {
  title: 'Grids',
  description: grids_app.description,
  alternates: { canonical: grids_app.href },
  openGraph: preview_image ? { images: [preview_image] } : null
};

/**
 * Render the Grids development overview and current data practices.
 * @returns The coming soon app page and privacy information.
 */
export default function GridsPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div className={styles['apps-page__brand']}>
            <Image
              className={styles['apps-page__logo']}
              src={grids_app.icon_src}
              alt={grids_app.icon_alt}
              width={1200}
              height={630}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{grids_app.platform}</p>
            <h1>{grids_app.name}</h1>
            <p className="section-shell__eyebrow">{grids_app.status}</p>
            <p className="section-shell__description">{grids_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Grids information">
              <Link href="/#contact">Contact support</Link>
              <a href="#privacy-policy">Privacy policy</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="grids-features">
          <div className="section-shell__heading">
            <h2 id="grids-features">Build your next layout, one block at a time.</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Start with flexible columns</h3>
              <p className="section-shell__description">
                Choose one to four columns or an asymmetric two-column layout. Nest layouts inside
                columns to build up your page structure.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Arrange your content visually</h3>
              <p className="section-shell__description">
                Add sections, text, images, buttons, and links. Edit text directly on the canvas and
                organize elements with the layers panel.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Preview as you build</h3>
              <p className="section-shell__description">
                Use the editor’s preview and code views to inspect your work while adjusting styles
                and content.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Explore a fresh canvas</h3>
              <p className="section-shell__description">
                Grids is in development. Drafts currently stay in memory and reset on reload;
                saving, Liquid exports, and theme publishing are not available yet.
              </p>
            </li>
          </ul>
        </section>

        <section
          className={styles['apps-page__section']}
          id="privacy-policy"
          aria-labelledby="grids-privacy-heading"
        >
          <div className="section-shell__heading">
            <h2 id="grids-privacy-heading">Privacy policy</h2>
          </div>
          <p className={styles['apps-page__date']}>
            Effective <time dateTime="2026-12-07">December 7, 2026</time>
          </p>
          <div className={`section-shell__description ${styles['apps-page__policy']}`}>
            <div>
              <h3>Who we are</h3>
              <p>
                Grids is a Shopify app in development, operated by NicholasByDesign in the United
                States. This policy describes the current development version; we will update it as
                the app’s features and data practices change.
              </p>
            </div>
            <div>
              <h3>Your editor content</h3>
              <p>
                Page layouts, text, styles, and image URLs remain in browser memory. The current
                editor does not save designs to a developer database or Shopify, upload files to a
                backend, or publish changes to your theme. Reloading or closing the editor discards
                the draft. Images loaded from URLs make requests to their respective hosts.
              </p>
            </div>
            <div>
              <h3>Information processed to run Grids</h3>
              <p>
                Shopify session information and temporary access tokens are processed to
                authenticate requests. Tokens are used for the current request and are not kept in a
                developer session store or returned to the browser. The current app requests no
                merchant-data scopes and does not read customer or order records.
              </p>
            </div>
            <div>
              <h3>Service providers and hosting</h3>
              <p>
                Shopify provides the app platform and authentication. Netlify hosts the app and
                processes requests needed to provide it. Infrastructure providers may generate
                technical logs, such as IP addresses, request details, and timestamps, under their
                own retention practices. The editor’s built-in telemetry is disabled.
              </p>
            </div>
            <div>
              <h3>Retention and deletion</h3>
              <p>
                Editor drafts are discarded on reload or close, and temporary request credentials
                are not persisted by the app. Shopify privacy requests are verified and
                acknowledged; the current app has no separate developer database of customer or shop
                records to return or erase. Provider-managed records follow each provider’s
                retention practices.
              </p>
            </div>
            <div>
              <h3>Support and your privacy choices</h3>
              <p>
                Our <Link href="/#contact">contact form</Link> opens a draft in your email
                application; it does not submit or store your message on this website. If you send
                the email, we receive your address, message, and any details you include.
                Correspondence is retained as needed to respond and meet applicable obligations. For
                privacy questions or requests, contact{' '}
                <a href="mailto:nicholasbydesign@gmail.com">nicholasbydesign@gmail.com</a>. Please
                identify your store and request without sending passwords or access tokens.
              </p>
            </div>
            <div>
              <h3>Changes to this policy</h3>
              <p>
                We will update this page and its effective date as Grids’s data practices change.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
