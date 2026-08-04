import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import { getGuideBySlug, getGuidePreviewUrl } from '../../api/guides';
import styles from './GuideDetails.module.css';

function VersionCard({ label, version }) {
  if (!version || typeof version.price !== 'number') return null;

  return (
    <div className={styles.versionCard}>
      <div className={styles.versionHeader}>
        <span className={styles.versionLabel}>{label}</span>
        <span className={styles.price}>${version.price}</span>
      </div>
      <div className={styles.versionLinks}>
        {(version.purchaseLinks || []).map((link) => (
          <Button key={link.url} href={link.url} variant="accent" size="sm">
            Buy on {link.platform}
          </Button>
        ))}
      </div>
    </div>
  );
}

function GuideDetails() {
  const { slug } = useParams();
  const fetcher = useCallback(() => getGuideBySlug(slug), [slug]);
  const { data: guide, loading, error } = useFetch(fetcher, [slug]);

  if (loading) {
    return (
      <section className="section container">
        <Loader />
      </section>
    );
  }

  if (error || !guide) {
    return (
      <section className="section container">
        <EmptyState title="Guide not found" description="This guide may have been removed or renamed." />
        <div className={styles.backLinkWrap}>
          <Link to="/guides" className={styles.backLink}>
            ← Back to Guides
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className={`container ${styles.top}`}>
        <div className={styles.media}>
          <img src={guide.coverImage.url} alt={guide.title} className={styles.coverImage} />
        </div>

        <div className={styles.summary}>
          {(guide.category || (guide.language && guide.language !== 'English')) && (
            <div className={styles.badges}>
              {guide.category && <span className={styles.category}>{guide.category}</span>}
              {guide.language && guide.language !== 'English' && <Badge>{guide.language}</Badge>}
            </div>
          )}
          <h1 className={styles.title}>{guide.title}</h1>

          <p className={styles.fullDescription}>{guide.fullDescription}</p>

          {guide.previewFile?.url && (
            <Button href={getGuidePreviewUrl(guide.slug)} variant="secondary" size="md" target="_self" className={styles.previewBtn}>
              Download Free Preview
            </Button>
          )}

          <div className={styles.versions}>
            <VersionCard label="Short Version" version={guide.shortVersion} />
            <VersionCard label="Long Version" version={guide.longVersion} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default GuideDetails;
