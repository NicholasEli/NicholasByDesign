/**
 * Coming soon Happy Hour overview, support destination, and current privacy policy.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { happy_hour_app } from '../../../data/apps';

import styles from '../apps.module.css';

/** Public artwork used for the shared-link preview. */
const preview_image: string | null = '/apps/happy-hour/preview-image.png';

export const metadata: Metadata = {
  title: 'Happy Hour',
  description: happy_hour_app.description,
  alternates: { canonical: happy_hour_app.href },
  openGraph: preview_image ? { images: [preview_image] } : null
};

/**
 * Render the Happy Hour development overview and current data practices.
 * @returns The coming soon app page and privacy information.
 */
export default function HappyHourPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div className={styles['apps-page__brand']}>
            <Image
              className={styles['apps-page__logo']}
              src={happy_hour_app.icon_src}
              alt={happy_hour_app.icon_alt}
              width={1200}
              height={630}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{happy_hour_app.platform} - Coming Soon</p>
            <h1>{happy_hour_app.name}</h1>
            <p className="section-shell__eyebrow">{happy_hour_app.status}</p>
            <p className="section-shell__description">{happy_hour_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Happy Hour information">
              <Link href="/#contact">Contact support</Link>
              <a href="#privacy-policy">Privacy policy</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="happy-hour-features">
          <div className="section-shell__heading">
            <h2 id="happy-hour-features">A little room for your team to unwind.</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Make yourself at home</h3>
              <p className="section-shell__description">
                Choose from twenty pixel characters and click or tap to walk around a furnished
                lounge shared with visitors from the same shop.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Chat in the moment</h3>
              <p className="section-shell__description">
                Send short messages that appear above your avatar and disappear after a few seconds.
                Share published products, collections, or pages as clickable links.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Kick a ball around</h3>
              <p className="section-shell__description">
                Walk into the shared soccer ball to give it a kick. Its movement stays synchronized
                for teammates in the room.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Drop in and reconnect</h3>
              <p className="section-shell__description">
                Join your shop’s lounge while the app is open. Inactive avatars leave the room
                automatically, and interacting brings your character back. Happy Hour is coming
                soon; voice chat is not currently available.
              </p>
            </li>
          </ul>
        </section>

        <section
          className={styles['apps-page__section']}
          id="privacy-policy"
          aria-labelledby="happy-hour-privacy-heading"
        >
          <div className="section-shell__heading">
            <h2 id="happy-hour-privacy-heading">Privacy policy</h2>
          </div>
          <p className={styles['apps-page__date']}>
            Effective <time dateTime="2026-12-07">December 7, 2026</time>
          </p>
          <div className={`section-shell__description ${styles['apps-page__policy']}`}>
            <div>
              <h3>Who we are</h3>
              <p>
                Happy Hour is a Shopify app in development, operated by NicholasByDesign in the
                United States. This policy describes the current development version; we will update
                it as the app’s features and data practices change.
              </p>
            </div>
            <div>
              <h3>Information processed to run Happy Hour</h3>
              <p>
                Shopify session information and temporary access tokens authenticate requests and
                identify the shop’s room. Shop and staff identifiers, together with a per-tab
                identifier, authorize room access. Short-lived Ably credentials are restricted to
                that room. Shopify access tokens are not returned to the browser or saved in a
                developer database.
              </p>
            </div>
            <div>
              <h3>Shared room activity and chat</h3>
              <p>
                Ably processes room presence, selected characters, movement, shared ball state, and
                chat messages to synchronize the lounge. Other visitors from the same shop can see
                your avatar, movements, and messages; avatars have no staff-name labels. Chat
                bubbles disappear after eight seconds. The app does not keep a chat transcript or
                replay messages to later arrivals. Do not share confidential or sensitive
                information in chat.
              </p>
            </div>
            <div>
              <h3>Sharing shop resources</h3>
              <p>
                When you choose to share a resource, Happy Hour reads the published product,
                collection, or page information needed to resolve its title and storefront link.
                This uses product and online-store-page read permissions. The title and link are
                shared with people in the room. The app does not request customer or order data.
              </p>
            </div>
            <div>
              <h3>Service providers and hosting</h3>
              <p>
                Shopify provides the app platform, authentication, and selected shop resources.
                Netlify hosts the app. Ably provides real-time room connections and messaging. These
                providers process the information needed to run their services and may generate
                technical logs under their own retention practices. Provider processing may take
                place in countries other than your own.
              </p>
            </div>
            <div>
              <h3>Retention and deletion</h3>
              <p>
                Character choices and unsaved local state live in browser memory. Inactive
                participants leave after two minutes, and room presence is also cleaned up after
                disconnection. Ball state can remain while other visitors are present; an empty room
                starts fresh. Messages are not stored in an app transcript. Provider-managed records
                follow each provider’s retention practices. Shopify privacy requests are verified
                and acknowledged; there is no separate developer database of customer or shop
                records to return or erase.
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
                We will update this page and its effective date as Happy Hour’s data practices
                change.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
