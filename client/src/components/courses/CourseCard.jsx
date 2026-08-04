import Badge from '../common/Badge';
import Button from '../common/Button';
import styles from './CourseCard.module.css';

function CourseCard({ course }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={course.coverImage.url} alt={course.title} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <Badge>{course.category}</Badge>
          <Badge variant="accent">{course.level}</Badge>
          {course.language && course.language !== 'English' && <Badge>{course.language}</Badge>}
        </div>

        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.description}>{course.shortDescription}</p>

        <div className={styles.infoRow}>
          <span>{course.duration}</span>
          <span className={styles.platform}>via {course.salesPlatform}</span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.price}>${course.price}</span>
        </div>

        <div className={styles.actions}>
          <Button to={`/courses/${course.slug}`} variant="secondary" size="sm">
            View Details
          </Button>
          <Button href={course.externalUrl} variant="accent" size="sm">
            Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
