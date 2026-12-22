/**
 * Locally maintained apps index, independent of Prismic content.
 */
import type { Metadata } from 'next';

import AppCard from '../../components/AppCard';

import {
  dots_app,
  grids_app,
  happy_hour_app,
  links_app,
  local_legends_app,
  playbook_app
} from '../../data/apps';

import styles from './apps.module.css';

/** Set a public image URL or /public-relative path to enable the shared-link preview. */
const preview_image: string | null = '/apps/preview-image.png';

export const metadata: Metadata = {
  title: 'Apps',
  description: 'Explore apps by NicholasByDesign.',
  alternates: { canonical: '/apps' },
  openGraph: preview_image ? { images: [preview_image] } : null
};

/**
 * Render the apps index with reusable cards linking to local detail pages.
 * @returns The local apps landing page.
 */
export default function AppsPage() {
  return (
    <main className={`section-shell ${styles['apps-page']}`}>
      <div className="section-shell__container">
        <h1>Apps</h1>
        <p className="section-shell__description">Explore apps by NicholasByDesign.</p>
        <div className={styles['apps-page__cards']}>
          <AppCard {...dots_app} />
          <AppCard {...links_app} />
          <AppCard {...playbook_app} />
          <AppCard {...grids_app} />
          <AppCard {...happy_hour_app} />
          <AppCard {...local_legends_app} />
        </div>
      </div>
    </main>
  );
}
