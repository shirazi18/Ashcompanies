import Button from '../common/Button';
import styles from './GuideCard.module.css';

function GuideCard({ guide }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={guide.coverImage.url} alt={guide.title} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{guide.title}</h3>
        <p className={styles.description}>{guide.shortDescription}</p>

        <div className={styles.infoRow}>
          <span className={styles.platform}>via {guide.salesPlatform}</span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.price}>${guide.price}</span>
        </div>

        <div className={styles.actions}>
          <Button to={`/guides/${guide.slug}`} variant="secondary" size="sm">
            View Details
          </Button>
          <Button href={guide.externalUrl} variant="accent" size="sm">
            Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}

export default GuideCard;
