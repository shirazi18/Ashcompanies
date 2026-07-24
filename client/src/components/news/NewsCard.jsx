import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';
import styles from './NewsCard.module.css';

function NewsCard({ post }) {
  return (
    <Link to={`/news/${post.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={post.coverImage.url} alt={post.title} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.body}>
        <span className={styles.date}>{formatDate(post.publishedAt)}</span>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <span className={styles.link}>Read More →</span>
      </div>
    </Link>
  );
}

export default NewsCard;
