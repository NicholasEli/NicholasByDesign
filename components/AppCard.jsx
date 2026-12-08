/**
 * Reusable linked card for apps maintained on the portfolio site.
 */
import Image from 'next/image';
import Link from 'next/link';

import styles from './AppCard.module.css';

/**
 * Render an app's identity and summary as one accessible navigation target.
 * @param {object} props - The public app identity and destination.
 * @param {string} props.name - The app name.
 * @param {string} props.description - A short app summary.
 * @param {string} props.href - The app detail route.
 * @param {string} props.icon_src - The local app logo path.
 * @param {string} props.icon_alt - Alternative text describing the logo.
 * @param {string} props.platform - The platform label.
 * @param {string|null} [props.status] - Optional availability label.
 * @returns {import('react').ReactElement} A card with one link and no nested controls.
 */
export default function AppCard({
  name,
  description,
  href,
  icon_src,
  icon_alt,
  platform,
  status = null
}) {
  return (
    <article className={styles['app-card']}>
      <Link className={styles['app-card__link']} href={href} aria-label={`Learn about ${name}`}>
        <div className={styles['app-card__artwork']}>
          <div className={styles['app-card__logo']}>
            <Image src={icon_src} alt={icon_alt} fill sizes="(min-width: 768px) 420px, 70vw" />
          </div>
        </div>
        <div className={styles['app-card__content']}>
          <p className="section-shell__eyebrow">{platform}</p>
          <h2>{name}</h2>
          {status ? <p className="section-shell__eyebrow">{status}</p> : <></>}
          <p className={`section-shell__description ${styles['app-card__description']}`}>
            {description}
          </p>
          <span className={styles['app-card__action']}>
            Explore {name} <span aria-hidden="true">↗</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
