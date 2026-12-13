/**
 * Static Links overview, support destination, and public app privacy policy.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { links_app } from '../../../data/apps';

import styles from '../apps.module.css';

/** Set a public image URL or /public-relative path to enable the shared-link preview. */
const preview_image: string | null = '/apps/links/preview-image.png';

export const metadata: Metadata = {
  title: 'Links',
  description: links_app.description,
  alternates: { canonical: links_app.href },
  openGraph: preview_image ? { images: [preview_image] } : null
};

/**
 * Render verified Links features and the app's privacy policy without a CMS query.
 * @returns The public app overview and privacy information.
 */
export default function LinksPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div className={styles['apps-page__brand']}>
            <Image
              className={styles['apps-page__logo']}
              src={links_app.icon_src}
              alt={links_app.icon_alt}
              width={1796}
              height={876}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{links_app.platform} - Coming Soon</p>
            <h1>{links_app.name}</h1>
            <p className="section-shell__description">{links_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Links information">
              <Link href="/#contact">Contact support</Link>
              <a href="#privacy-policy">Privacy policy</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="links-features">
          <div className="section-shell__heading">
            <h2 id="links-features">Your team, within reach.</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Build your team directory</h3>
              <p className="section-shell__description">
                Create your link with your name, role, email, phone number, and a short bio. Add an
                optional Google profile photo so teammates can recognize you.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Find the right person</h3>
              <p className="section-shell__description">
                Browse link cards, search names and profile details, and open a profile for more
                information. Link Up adds colored tags to help organize your directory.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Manage team access</h3>
              <p className="section-shell__description">
                Shop owners and Links admins can maintain profiles and add links manually. Link Up
                lets them assign admin access to team members with a Shopify-linked profile.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Look up details in POS</h3>
              <p className="section-shell__description">
                Open Links from the POS tile to browse saved profiles, filter by text or tag color,
                and view contact details. The POS directory is read-only.
              </p>
            </li>
          </ul>
        </section>

        <section
          className={styles['apps-page__section']}
          id="privacy-policy"
          aria-labelledby="links-privacy-heading"
        >
          <div className="section-shell__heading">
            <h2 id="links-privacy-heading">Privacy policy</h2>
          </div>
          <p className={styles['apps-page__date']}>
            Effective <time dateTime="2026-12-05">December 5, 2026</time>
          </p>

          <div className={`section-shell__description ${styles['apps-page__policy']}`}>
            <div>
              <h3>Who we are</h3>
              <p>
                Links is a Shopify app operated by NicholasByDesign, based in the United States.
                This policy explains how information is handled when you use Links and contact us
                for help.
              </p>
            </div>
            <div>
              <h3>Your content stays in Shopify</h3>
              <p>
                Links does not collect app data into a developer-operated database. Names, email
                addresses, phone numbers, job roles, bios, optional avatar URLs, tags, and access
                permissions are stored in app-installation metafields within Shopify. Profiles
                connected to a Shopify user also include that user’s ID and shop-owner status.
                Unsaved changes remain temporarily in your browser memory.
              </p>
              <p>
                You control the profile details you share. Saved profiles are visible to eligible
                users of your shop’s directory, including authorized POS sessions. Owners and Links
                admins can also add manual profiles. Only add information you are authorized to
                share, and avoid including sensitive information in bios or tags.
              </p>
            </div>
            <div>
              <h3>Information processed to run Links</h3>
              <p>
                Links uses your Shopify session’s user ID, name, email address, and account flags to
                identify you, prefill your profile, and check access. You can edit the prefilled
                details before saving. Links does not request customer or order data and does not
                install storefront tracking cookies. Authorized POS sessions read the saved
                directory without identifying the staff member currently using a POS PIN.
              </p>
              <p>
                Shopify session information and temporary access tokens are processed to
                authenticate requests and read or update your saved profiles. Store and app
                identifiers and current subscription information are processed to verify your plan
                and open Shopify’s plan management page. Links does not persist these tokens or
                subscription responses in a developer database or app metafields.
              </p>
            </div>
            <div>
              <h3>Service providers and hosting</h3>
              <p>
                Shopify provides the platform, saved app content, and subscription management.
                Netlify hosts the app and processes requests needed to provide it. If you choose to
                import a Google profile photo, Google handles sign-in and provides the profile
                information needed for that feature. Links verifies the temporary Google credential
                and saves the selected photo URL; it does not save the Google credential. Loading
                the photo makes a request to Google’s image hosting service. Hosting infrastructure
                may generate technical logs, such as IP addresses, request details, and timestamps,
                under the provider’s logging and retention practices. Links does not add analytics,
                advertising trackers, or marketing data collection.
              </p>
              <p>
                We use information to operate Links and respond to requests, not to sell personal
                information or target advertising. Information may also be disclosed when required
                by law. Our providers may process information in the United States and other
                countries, which may have different data protection laws from your country.
              </p>
              <p>
                See the <a href="https://www.shopify.com/legal/privacy">Shopify privacy policy</a>{' '}
                and <a href="https://www.netlify.com/privacy/">Netlify privacy policy</a> for
                information about their practices. Optional Google sign-in and image hosting are
                covered by the{' '}
                <a href="https://policies.google.com/privacy">Google privacy policy</a>.
              </p>
            </div>
            <div>
              <h3>Retention and deletion</h3>
              <p>
                Saved app content remains in Shopify under its platform lifecycle and retention
                practices. You can edit or delete your own profile through Links; owners and Links
                admins can maintain other saved profiles. Temporary request credentials are
                discarded after use, and unsaved browser state is cleared when the app is reloaded
                or closed. POS directory snapshots and filters remain in memory only for that modal
                session. Uninstalling stops the app’s access; it does not establish an immediate
                deletion deadline for Shopify or hosting-provider records.
              </p>
              <p>
                Shopify’s required privacy requests are verified and acknowledged by the app. Links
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
                request and meet applicable obligations. It is not added to a Links app database.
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
              <p>
                We will update this page and its effective date if Links’ data practices change.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
