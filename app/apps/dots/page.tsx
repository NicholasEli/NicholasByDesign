/**
 * Static Dots overview, support destination, and public app privacy policy.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { dots_app } from '../../../data/apps';

import styles from '../apps.module.css';

/** Set a public image URL or /public-relative path to enable the shared-link preview. */
const preview_image: string | null = '/apps/dots/preview-image.png';

export const metadata: Metadata = {
  title: 'Dots',
  description: dots_app.description,
  alternates: { canonical: dots_app.href },
  openGraph: preview_image ? { images: [preview_image] } : null
};

/**
 * Render verified Dots features and the app's privacy policy without a CMS query.
 * @returns The public app overview and privacy information.
 */
export default function DotsPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div className={styles['apps-page__brand']}>
            <Image
              className={styles['apps-page__logo']}
              src={dots_app.icon_src}
              alt={dots_app.icon_alt}
              width={801}
              height={283}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{dots_app.platform}</p>
            <h1>{dots_app.name}</h1>
            <p className="section-shell__description">{dots_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Dots information">
              <Link href="https://apps.shopify.com/dots" target="_blank">
                Install
              </Link>
              <Link href="/#contact">Contact support</Link>
              <a href="#privacy-policy">Privacy policy</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="dots-features">
          <div className="section-shell__heading">
            <h2 id="dots-features">A place for every dot.</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Organize in clusters</h3>
              <p className="section-shell__description">
                Group your dots into named clusters, each with four colored columns. Rename columns,
                reorder dots, and move them as your work progresses.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Keep the details together</h3>
              <p className="section-shell__description">
                Add descriptions and useful links to your dots. Turn on checklists to track what is
                complete without losing the context.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Connect to your catalog</h3>
              <p className="section-shell__description">
                Assign clusters to products and collections so your notes and tasks stay connected
                to the items they belong to.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Work inside Shopify</h3>
              <p className="section-shell__description">
                Add and pin the Dots admin blocks on product and collection pages to view assigned
                clusters and complete checklist items where you work.
              </p>
            </li>
          </ul>
        </section>

        <section
          className={styles['apps-page__section']}
          id="privacy-policy"
          aria-labelledby="dots-privacy-heading"
        >
          <div className="section-shell__heading">
            <h2 id="dots-privacy-heading">Privacy policy</h2>
          </div>
          <p className={styles['apps-page__date']}>
            Effective <time dateTime="2026-12-03">December 3, 2026</time>
          </p>

          <div className={`section-shell__description ${styles['apps-page__policy']}`}>
            <div>
              <h3>Who we are</h3>
              <p>
                Dots is a Shopify app operated by NicholasByDesign, based in the United States. This
                policy explains how information is handled when you use Dots and contact us for
                help.
              </p>
            </div>
            <div>
              <h3>Your content stays in Shopify</h3>
              <p>
                Dots does not collect app data into a developer-operated database. The clusters,
                columns, dots, descriptions, links, completion values, and resource assignments you
                choose to save are stored in app-installation metafields within Shopify. Unsaved
                changes remain temporarily in your browser memory.
              </p>
              <p>
                You control the text you enter. Avoid including sensitive personal information in
                your dots or cluster descriptions.
              </p>
            </div>
            <div>
              <h3>Information processed to run Dots</h3>
              <p>
                Dots temporarily reads product and collection IDs and titles to let you choose
                assignments. Assigned resource IDs are saved with your clusters; catalog titles and
                picker lists are not saved separately by Dots. Dots does not request customer or
                order data and does not track shoppers or install storefront tracking cookies.
              </p>
              <p>
                Shopify session information and temporary access tokens are processed to
                authenticate requests and read or update your saved content. Store and app
                identifiers and current subscription information are processed to verify your plan
                and open Shopify’s plan management page. Dots does not persist these tokens or
                subscription responses in a developer database or app metafields.
              </p>
            </div>
            <div>
              <h3>Service providers and hosting</h3>
              <p>
                Shopify provides the platform, saved app content, and subscription management.
                Netlify hosts the app and processes requests needed to provide it. Hosting
                infrastructure may generate technical logs, such as IP addresses, request details,
                and timestamps, under the provider’s logging and retention practices. Dots does not
                add analytics, advertising trackers, or marketing data collection.
              </p>
              <p>
                We use information to operate Dots and respond to requests, not to sell personal
                information or target advertising. Information may also be disclosed when required
                by law. Our providers may process information in the United States and other
                countries, which may have different data protection laws from your country.
              </p>
              <p>
                See the <a href="https://www.shopify.com/legal/privacy">Shopify privacy policy</a>{' '}
                and <a href="https://www.netlify.com/privacy/">Netlify privacy policy</a> for
                information about their practices.
              </p>
            </div>
            <div>
              <h3>Retention and deletion</h3>
              <p>
                Saved app content remains in Shopify under its platform lifecycle and retention
                practices. You can edit or delete your dots and clusters through Dots. Temporary
                request credentials are discarded after use, and unsaved browser state is cleared
                when the app is reloaded or closed. Uninstalling stops the app’s access; it does not
                establish an immediate deletion deadline for Shopify or hosting-provider records.
              </p>
              <p>
                Shopify’s required privacy requests are verified and acknowledged by the app. Dots
                has no separate developer database of customer or store records to return or erase.
                Provider-managed records follow the respective provider’s retention practices.
              </p>
            </div>
            <div>
              <h3>Support and your privacy choices</h3>
              <p>
                Our <Link href="/#contact">contact form</Link> opens a draft in your email
                application; it does not submit or store your message on this website. If you send
                that email, we receive the address, message, and any details you include.
                Correspondence is handled through email and retained as needed to respond to your
                request and meet applicable obligations. It is not added to a Dots app database.
              </p>
              <p>
                Depending on your location, you may have rights to access, correct, delete, or
                restrict processing of personal information. For questions or assistance exercising
                those rights, contact{' '}
                <a href="mailto:nicholasbydesign@gmail.com">nicholasbydesign@gmail.com</a>. Please
                identify your store and request without sending passwords or access tokens.
              </p>
            </div>
            <div>
              <h3>Changes to this policy</h3>
              <p>We will update this page and its effective date if Dots’ data practices change.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
