/**
 * Playbook overview, website, and official Shopify App Store destination.
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { playbook_app } from '../../../data/apps';

import styles from '../apps.module.css';

export const metadata: Metadata = {
  title: 'Playbook',
  description: playbook_app.description,
  alternates: { canonical: playbook_app.href },
  openGraph: { images: [playbook_app.icon_src] }
};

/**
 * Render the Playbook overview, website, and verified installation link.
 * @returns The public Playbook page.
 */
export default function PlaybookPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <Link href="/apps">← All apps</Link>

        <header className={styles['apps-page__header']}>
          <div className={styles['apps-page__brand']}>
            <Image
              className={styles['apps-page__logo']}
              src={playbook_app.icon_src}
              alt={playbook_app.icon_alt}
              width={600}
              height={600}
              sizes="(min-width: 768px) 384px, 70vw"
            />
          </div>
          <div>
            <p className="section-shell__eyebrow">{playbook_app.platform}</p>
            <h1>{playbook_app.name}</h1>
            <p className="section-shell__description">{playbook_app.description}</p>
            <nav className={styles['apps-page__links']} aria-label="Playbook information">
              <a href={playbook_app.website_url}>Visit Playbook</a>
              <a href={playbook_app.app_store_url}>View on the Shopify App Store</a>
            </nav>
          </div>
        </header>

        <section className={styles['apps-page__section']} aria-labelledby="playbook-features">
          <div className="section-shell__heading">
            <h2 id="playbook-features">A shared guide for your store team</h2>
          </div>
          <ul className={styles['apps-page__features']}>
            <li className={styles['apps-page__feature']}>
              <h3>Organize team knowledge</h3>
              <p className="section-shell__description">
                Create internal wiki pages for store procedures and training with Shopify’s page
                editor.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Track checklists</h3>
              <p className="section-shell__description">
                Assign steps and see who completed each task and when.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Keep staff informed</h3>
              <p className="section-shell__description">
                Email pages to your team immediately or on a schedule.
              </p>
            </li>
            <li className={styles['apps-page__feature']}>
              <h3>Bring guidance to the register</h3>
              <p className="section-shell__description">
                Open Playbook pages in Shopify POS so staff can follow steps while working.
              </p>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
