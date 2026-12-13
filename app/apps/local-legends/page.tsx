/**
 * Local Legends overview, Apple App Store download, and official privacy destination.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { local_legends_app } from '../../../data/apps';

import styles from '../apps.module.css';

/** Public artwork used for the shared-link preview. */

export const metadata: Metadata = {
  title: 'Local Legends',
  description: local_legends_app.description,
  alternates: { canonical: local_legends_app.href },
  openGraph: local_legends_app.banner_src ? { images: [local_legends_app.banner_src] } : null
};

/**
 * Render the Local Legends app overview and its download and privacy destinations.
 * @returns The public app page with an Apple App Store link.
 */
export default function LocalLegendsPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div
            className={`${styles['apps-page__brand']} ${styles['apps-page__brand--local-legends']}`}
          >
            <Image
              className={styles['apps-page__logo']}
              src={local_legends_app.banner_src}
              alt={local_legends_app.banner_alt}
              width={1200}
              height={145}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{local_legends_app.platform}</p>
            <h1>{local_legends_app.name}</h1>
            <p className="section-shell__description">{local_legends_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Local Legends information">
              <a href={local_legends_app.app_store_url}>Download on the App Store</a>
              <a href={local_legends_app.website_url}>Visit Local Legends</a>
              <a href={`mailto:${local_legends_app.support_email}`}>Contact support</a>
              <a href="#privacy-policy">Privacy policy</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="local-legends-features">
          <div className="section-shell__heading">
            <h2 id="local-legends-features">Your city. Your crew. Your next trick.</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Play S.K.A.T.E. live</h3>
              <p className="section-shell__description">
                Challenge another skater to a live game on camera. Take turns setting tricks, follow
                the letters and score, or watch a matchup as a spectator.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Represent your region</h3>
              <p className="section-shell__description">
                Upload runs to Region Royale, discover skate spots on the map, and rate other
                athletes’ clips while building your place in the local rankings.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Find your squad</h3>
              <p className="section-shell__description">
                Build a squad with your friends, recruit athletes, and take on other crews. Follow
                your team’s roster and record as you compete together.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Connect with the community</h3>
              <p className="section-shell__description">
                Discover events, athletes, and participating organizations. Explore local activity
                and products from the skateboarding community, all in one place.
              </p>
            </li>
          </ul>
        </section>

        <section
          className={styles['apps-page__section']}
          id="privacy-policy"
          aria-labelledby="local-legends-privacy-heading"
        >
          <div className="section-shell__heading">
            <h2 id="local-legends-privacy-heading">Privacy policy</h2>
          </div>
          <div className={`section-shell__description ${styles['apps-page__policy']}`}>
            <div>
              <h3>Your information and privacy choices</h3>
              <p>
                Local Legends maintains its privacy policy on its own website. Read the{' '}
                <a href={local_legends_app.privacy_policy_url}>Local Legends privacy policy</a> for
                details about information collected, how it is used and shared, retention, and your
                account and privacy choices.
              </p>
            </div>
            <div>
              <h3>Support and privacy requests</h3>
              <p>
                For help with Local Legends or questions about your information, contact{' '}
                <a href={`mailto:${local_legends_app.support_email}`}>
                  {local_legends_app.support_email}
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
