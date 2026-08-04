import Badge from '../common/Badge';
import Button from '../common/Button';
import { getLowestPrice, getAllPlatforms } from '../../utils/guideVersions';
import { truncate } from '../../utils/truncate';
import styles from './GuideCard.module.css';

function GuideCard({ guide }) {
  const lowestPrice = getLowestPrice(guide);
  const platforms = getAllPlatforms(guide);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={guide.coverImage.url} alt={guide.title} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.body}>
        {(guide.category || (guide.language && guide.language !== 'English')) && (
          <div className={styles.meta}>
            {guide.category && <Badge>{guide.category}</Badge>}
            {guide.language && guide.language !== 'English' && <Badge>{guide.language}</Badge>}
          </div>
        )}

        <h3 className={styles.title}>{guide.title}</h3>
        <p className={styles.description}>{truncate(guide.fullDescription, 110)}</p>

        {platforms.length > 0 && (
          <div className={styles.infoRow}>
            <span className={styles.platform}>via {platforms.join(', ')}</span>
          </div>
        )}

        <div className={styles.infoRow}>
          <span className={styles.price}>{lowestPrice !== null ? `From $${lowestPrice}` : 'See details'}</span>
        </div>

        <div className={styles.actions}>
          <Button to={`/guides/${guide.slug}`} variant="accent" size="sm">
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

export default GuideCard;
