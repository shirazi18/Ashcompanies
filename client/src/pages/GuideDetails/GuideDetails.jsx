import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import { getGuideBySlug, getGuidePreviewUrl } from '../../api/guides';
import styles from './GuideDetails.module.css';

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
          <h1 className={styles.title}>{guide.title}</h1>
          <p className={styles.shortDescription}>{guide.shortDescription}</p>

          <div className={styles.metaRow}>
            <span>Sold on {guide.salesPlatform}</span>
          </div>

          <p className={styles.fullDescription}>{guide.fullDescription}</p>

          <div className={styles.priceRow}>
            <span className={styles.price}>${guide.price}</span>
            <Button href={guide.externalUrl} variant="accent" size="md">
              Buy Full Version
            </Button>
          </div>

          {guide.previewFile?.url && (
            <Button href={getGuidePreviewUrl(guide.slug)} variant="secondary" size="md" target="_self" className={styles.previewBtn}>
              Download Free Preview
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default GuideDetails;
